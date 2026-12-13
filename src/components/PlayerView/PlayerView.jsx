import { Fragment, useCallback, useEffect, useEffectEvent, useMemo, useRef, useState } from 'react'
import { CHAPTERS, CONTACT, ORGS } from './chapters'
import Scene from './Scenes'
import Icon from './Icon'
import './PlayerView.css'

// ---------- timeline model ----------
// Chapter length comes from its 1x transcript, read at about 4 words a second
// (a brisk reading pace, so the whole reel stays short).
const WORDS_PER_SEC = 4
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const splitWords = (s) => s.trim().split(/\s+/)

const TIMELINE = (() => {
  let acc = 0
  return CHAPTERS.map((c) => {
    const dur = Math.max(5, Math.round((splitWords(c.transcript).length / WORDS_PER_SEC) * 10) / 10)
    const item = { ...c, start: acc, dur }
    acc += dur
    return item
  })
})()
const TOTAL = TIMELINE[TIMELINE.length - 1].start + TIMELINE[TIMELINE.length - 1].dur

// Speed doubles as a reading mode: more speed, less text.
const SPEEDS = [
  { rate: 1, mode: 'Full story' },
  { rate: 2, mode: 'Summary' },
  { rate: 4, mode: 'Skim' },
]

const SHORTCUTS = [
  ['Space / K', 'Play or pause'],
  ['J / L', 'Previous / next chapter'],
  ['← / →', 'Back / forward 5 seconds'],
  ['0 to 9', 'Jump to a chapter'],
  ['S, < or >', 'Speed: 1x full story, 2x summary, 4x skim'],
  ['C', 'Captions'],
  ['I', 'Stats for nerds'],
  ['F', 'Fullscreen'],
  ['Esc', 'Back to the page'],
]

function locate(t) {
  let i = TIMELINE.findIndex((c) => t < c.start + c.dur)
  if (i === -1) i = TIMELINE.length - 1
  const c = TIMELINE[i]
  return { i, c, p: clamp((t - c.start) / c.dur) }
}

function fmt(seconds) {
  const s = Math.max(0, Math.round(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

const textFor = (c, rate) => (rate === 1 ? c.transcript : rate === 2 ? c.summary : c.headline)
const orgLine = (c) => (c.org ? `${ORGS[c.org]} · ${c.when}` : c.when)

function captionFor(text, wordIndex) {
  const sentences = text.split(/(?<=[.!?])\s+/)
  let n = 0
  for (const s of sentences) {
    const len = splitWords(s).length
    if (wordIndex < n + len) return s
    n += len
  }
  return sentences[sentences.length - 1]
}

function startFromHash() {
  const m = window.location.hash.match(/^#player=([\w-]+)/)
  const c = m && TIMELINE.find((x) => x.id === m[1])
  return c ? c.start : 0
}

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const isPortrait = () => window.matchMedia?.('(orientation: portrait)').matches
const isSmall = () => window.matchMedia?.('(max-width: 640px)').matches

// ---------- player ----------
export default function PlayerView({ onExit }) {
  const rootRef = useRef(null)
  const playerRef = useRef(null)
  const idleTimer = useRef(null)

  const [t, setT] = useState(startFromHash)
  const tRef = useRef(t)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [speedIdx, setSpeedIdx] = useState(0)
  const [captions, setCaptions] = useState(true)
  const [stats, setStats] = useState(false)
  const [help, setHelp] = useState(false)
  const [chaptersOpen, setChaptersOpen] = useState(false)
  const [pip, setPip] = useState(false)
  const [small, setSmall] = useState(isSmall)
  const [fullscreen, setFullscreen] = useState(false)
  // iPhone Safari can't put an element in fullscreen, so there we fill the screen
  // ourselves and turn the player sideways while the phone is held upright.
  const [pseudoFs, setPseudoFs] = useState(false)
  const [portrait, setPortrait] = useState(isPortrait)
  const [idle, setIdle] = useState(false)

  const { rate, mode } = SPEEDS[speedIdx]
  const { i, c, p } = locate(t)
  const ended = t >= TOTAL - 0.001

  const seek = useCallback((nt) => {
    const v = clamp(nt, 0, TOTAL)
    tRef.current = v
    setT(v)
  }, [])

  // The clock. rAF only runs while playing and stops on its own in background tabs.
  useEffect(() => {
    if (!playing) return undefined
    let raf
    let last = performance.now()
    const tick = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const nt = Math.min(TOTAL, tRef.current + dt * rate)
      tRef.current = nt
      setT(nt)
      if (nt >= TOTAL) {
        setPlaying(false)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, rate])

  const togglePlay = useCallback(() => {
    if (!playing && tRef.current >= TOTAL - 0.001) seek(0)
    setPlaying(!playing)
  }, [playing, seek])

  const goChapter = useCallback((n) => seek(TIMELINE[clamp(n, 0, TIMELINE.length - 1)].start), [seek])
  const prev = useCallback(() => {
    const here = locate(tRef.current)
    // Like YouTube: first press goes to the start of this chapter.
    if (tRef.current - here.c.start > 2) seek(here.c.start)
    else goChapter(here.i - 1)
  }, [goChapter, seek])
  const next = useCallback(() => {
    const here = locate(tRef.current)
    if (here.i === TIMELINE.length - 1) seek(TOTAL)
    else goChapter(here.i + 1)
  }, [goChapter, seek])
  const cycleSpeed = useCallback((d) => setSpeedIdx((v) => (v + d + SPEEDS.length) % SPEEDS.length), [])

  const toggleFullscreen = useCallback(() => {
    if (pseudoFs) {
      setPseudoFs(false)
      return
    }
    if (document.fullscreenElement) {
      document.exitFullscreen?.()
      return
    }
    const el = playerRef.current
    if (document.fullscreenEnabled && el?.requestFullscreen) {
      el.requestFullscreen()
        .then(() => window.screen.orientation?.lock?.('landscape').catch(() => {}))
        .catch(() => setPseudoFs(true))
    } else {
      setPseudoFs(true)
    }
  }, [pseudoFs])
  const isFull = fullscreen || pseudoFs

  const poke = useCallback(() => {
    setIdle(false)
    clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(() => setIdle(true), 2500)
  }, [])

  // Lock page scroll, move focus in, give it back on close.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    const prevFocus = document.activeElement
    document.body.style.overflow = 'hidden'
    rootRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      clearTimeout(idleTimer.current)
      prevFocus?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onFs = () => setFullscreen(document.fullscreenElement === playerRef.current)
    const onHidden = () => document.hidden && setPlaying(false)
    const mq = window.matchMedia?.('(orientation: portrait)')
    const onTurn = () => setPortrait(isPortrait())
    const mqSmall = window.matchMedia?.('(max-width: 640px)')
    const onSize = () => setSmall(isSmall())
    document.addEventListener('fullscreenchange', onFs)
    document.addEventListener('visibilitychange', onHidden)
    mq?.addEventListener?.('change', onTurn)
    mqSmall?.addEventListener?.('change', onSize)
    return () => {
      document.removeEventListener('fullscreenchange', onFs)
      document.removeEventListener('visibilitychange', onHidden)
      mq?.removeEventListener?.('change', onTurn)
      mqSmall?.removeEventListener?.('change', onSize)
    }
  }, [])

  // Shareable deep link to the chapter on screen.
  useEffect(() => {
    window.history.replaceState(null, '', i === 0 ? '#player' : `#player=${c.id}`)
  }, [i, c.id])

  const onKey = useEffectEvent((e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const tag = e.target.tagName
    if (tag === 'INPUT' || tag === 'TEXTAREA') return
    const k = e.key
    if ((k === ' ' || k === 'Enter') && (tag === 'BUTTON' || tag === 'A')) return
    let handled = true
    switch (k) {
      case ' ':
      case 'k':
      case 'K':
        togglePlay()
        break
      case 'j':
      case 'J':
        prev()
        break
      case 'l':
      case 'L':
        next()
        break
      case 'ArrowLeft':
        seek(tRef.current - 5)
        break
      case 'ArrowRight':
        seek(tRef.current + 5)
        break
      case 'Home':
        seek(0)
        break
      case 'End':
        seek(TOTAL)
        break
      case 'c':
      case 'C':
        setCaptions((v) => !v)
        break
      case 'i':
      case 'I':
        setStats((v) => !v)
        break
      case 'f':
      case 'F':
        toggleFullscreen()
        break
      case 's':
      case 'S':
      case '>':
        cycleSpeed(1)
        break
      case '<':
        cycleSpeed(-1)
        break
      case '?':
        setHelp((v) => !v)
        break
      case 'Escape':
        if (help) setHelp(false)
        else if (chaptersOpen) setChaptersOpen(false)
        else if (stats) setStats(false)
        else if (pseudoFs) setPseudoFs(false)
        else if (!document.fullscreenElement) onExit?.()
        break
      default:
        if (/^[0-9]$/.test(k)) goChapter(Number(k))
        else handled = false
    }
    if (handled) {
      e.preventDefault()
      poke()
    }
  })

  useEffect(() => {
    const h = (e) => onKey(e)
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  // Transcript and captions follow the same clock as the stage.
  const text = textFor(c, rate)
  const words = useMemo(() => splitWords(text), [text])
  const spoken = Math.min(words.length, Math.floor(p * words.length * 1.06))
  const caption = useMemo(() => captionFor(text, spoken), [text, spoken])
  const upNext = TIMELINE[i + 1]
  // The narration lives on the screen: story chapters become a slide with the
  // words on the left and the animation on the right. Phones are too narrow for
  // that, so there the words sit right under the picture (until fullscreen).
  const isStory = i > 0 && i < TIMELINE.length - 1
  const split = isStory && (!small || isFull)
  const below = small && !isFull
  const narration = (
    <Narration c={c} i={i} words={words} spoken={spoken} rate={rate} upNext={p > 0.8 ? upNext : null} />
  )

  const statRows = [
    ['Chapter', `${c.id} (${i + 1}/${TIMELINE.length})`],
    ['Clock', `${t.toFixed(1)}s / ${TOTAL.toFixed(1)}s`],
    ['Speed', `${rate}x · ${mode}`],
    ['Frame', `p = ${p.toFixed(3)}`],
    ['Viewport', `${window.innerWidth}×${window.innerHeight} @${window.devicePixelRatio}x`],
    ...Object.entries(c.stats || {}),
    ['Decoder', 'none, every frame is DOM'],
  ]

  const onStageClick = (e) => {
    if (e.target.closest('a, button')) return
    togglePlay()
    poke()
  }

  return (
    <div
      ref={rootRef}
      className={`pv ${pip ? 'pv--pip' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Player view: Harshit's work, chapter by chapter"
      tabIndex={-1}
      onPointerMove={poke}
    >
      <header className="pv__top">
        <div className="pv__brand">
          HARSHIT <span className="pv__mode">Player view</span>
        </div>
        <div className="pv__top-actions">
          {!pip && (
            <button className="pv-textbtn" onClick={() => setPip(true)}>
              <Icon name="person" size={18} /> <span>Contact</span>
            </button>
          )}
          <button className="pv-textbtn pv-hide-sm" onClick={() => setHelp((v) => !v)}>
            <Icon name="keyboard" size={18} /> <span>Shortcuts</span>
          </button>
          <button className="pv-textbtn pv-textbtn--exit" onClick={onExit}>
            <Icon name="close" size={18} /> <span>Back to page</span>
          </button>
        </div>
      </header>

      <div className="pv__body">
        <div className="pv__main">
          <div
            ref={playerRef}
            className={`pv__player ${playing && idle && !isFull ? 'is-idle' : ''} ${fullscreen ? 'is-fs' : ''} ${
              pseudoFs ? 'is-pseudo-fs' : ''
            } ${pseudoFs && portrait ? 'is-rotated' : ''}`}
          >
            <div className="pv__stage" onClick={onStageClick}>
              <div className="pv__frame">
                {split ? (
                  <div className="pv-slide" data-org={c.org}>
                    {narration}
                    <div className="pv-slide__visual">
                      <Scene chapter={c} p={p} />
                    </div>
                  </div>
                ) : (
                  <Scene chapter={c} p={p} />
                )}
              </div>
            </div>
            <div className="pv-sr" aria-live="polite">
              Chapter {i}: {c.title}. {c.headline}
            </div>

            {stats ? (
              <div className="pv-stats">
                <button className="pv-stats__x" onClick={() => setStats(false)} aria-label="Close stats">
                  [x]
                </button>
                {statRows.map(([k, v]) => (
                  <Fragment key={k}>
                    <span>{k}</span>
                    <span>{v}</span>
                  </Fragment>
                ))}
              </div>
            ) : null}

            {!playing && !ended && (
              <button className="pv__bigplay" onClick={togglePlay} aria-label="Play">
                <Icon name="play" size={40} />
              </button>
            )}

            {captions && rate !== 4 && !split && !below && (
              <div className="pv__cc" aria-hidden="true">
                {caption}
              </div>
            )}

            <div className="pv__chrome">
              <Scrubber t={t} rate={rate} onSeek={seek} />
              <div className="pv-ctrls">
                <button className="pv-btn" onClick={prev} aria-label="Previous chapter (J)" title="Previous chapter (J)">
                  <Icon name="prev" />
                </button>
                <button
                  className="pv-btn pv-btn--play"
                  onClick={togglePlay}
                  aria-label={ended ? 'Replay' : playing ? 'Pause (K)' : 'Play (K)'}
                  title={ended ? 'Replay' : playing ? 'Pause (K)' : 'Play (K)'}
                >
                  <Icon name={ended ? 'replay' : playing ? 'pause' : 'play'} />
                </button>
                <button className="pv-btn" onClick={next} aria-label="Next chapter (L)" title="Next chapter (L)">
                  <Icon name="next" />
                </button>
                <span className="pv-time">
                  {fmt(t / rate)} / {fmt(TOTAL / rate)}
                </span>
                <span className="pv-chap">· {c.title}</span>
                <span className="pv-spacer" />
                <button
                  className={`pv-btn ${chaptersOpen ? 'is-on' : ''}`}
                  onClick={() => setChaptersOpen((v) => !v)}
                  aria-pressed={chaptersOpen}
                  aria-label="Chapters"
                  title="Chapters"
                >
                  <Icon name="chapters" />
                </button>
                <button
                  className="pv-speed"
                  onClick={() => cycleSpeed(1)}
                  aria-label={`Speed ${rate}x, ${mode}. Change speed (S)`}
                  title="Speed and reading mode (S)"
                >
                  {rate}x <span>{mode}</span>
                </button>
                <button
                  className={`pv-btn pv-btn--cc ${captions ? 'is-on' : ''}`}
                  onClick={() => setCaptions((v) => !v)}
                  aria-pressed={captions}
                  aria-label="Captions (C)"
                  title="Captions (C)"
                >
                  <Icon name="cc" />
                </button>
                <button
                  className={`pv-btn pv-btn--stats ${stats ? 'is-on' : ''}`}
                  onClick={() => setStats((v) => !v)}
                  aria-pressed={stats}
                  aria-label="Stats for nerds (I)"
                  title="Stats for nerds (I)"
                >
                  <Icon name="stats" />
                </button>
                <button
                  className="pv-btn"
                  onClick={toggleFullscreen}
                  aria-label={isFull ? 'Exit fullscreen (F)' : 'Fullscreen (F)'}
                  title="Fullscreen (F)"
                >
                  <Icon name={isFull ? 'fullscreenExit' : 'fullscreen'} />
                </button>
              </div>
            </div>

            {chaptersOpen && (
              <div className="pv-chlist" role="dialog" aria-label="Chapters">
                <div className="pv-chlist__head">
                  <strong>Chapters</strong>
                  <button className="pv-btn" onClick={() => setChaptersOpen(false)} aria-label="Close chapters">
                    <Icon name="close" size={20} />
                  </button>
                </div>
                <ol className="pv-chapters">
                {TIMELINE.map((ch, n) => (
                  <li key={ch.id}>
                    <button
                      className={`pv-chapter ${n === i ? 'is-active' : ''}`}
                      onClick={() => {
                        goChapter(n)
                        setChaptersOpen(false)
                      }}
                      aria-current={n === i ? 'true' : undefined}
                    >
                      <span className="pv-chapter__thumb" inert>
                        <Scene chapter={ch} p={0.85} />
                      </span>
                      <span className="pv-chapter__text">
                        <strong>{ch.title}</strong>
                        <span>{orgLine(ch)}</span>
                      </span>
                      <span className="pv-chapter__time">{fmt(ch.start / rate)}</span>
                    </button>
                  </li>
                ))}
              </ol>
              </div>
            )}

            {below && <div className="pv-below">{narration}</div>}

            {help && (
              <div className="pv-help" onClick={(e) => e.target === e.currentTarget && setHelp(false)}>
                <div className="pv-help__card" role="dialog" aria-label="Keyboard shortcuts">
                  <div className="pv-help__head">
                    <strong>Keyboard shortcuts</strong>
                    <button className="pv-btn" onClick={() => setHelp(false)} aria-label="Close shortcuts">
                      <Icon name="close" size={20} />
                    </button>
                  </div>
                  <dl>
                    {SHORTCUTS.map(([k, v]) => (
                      <div key={k}>
                        <dt>
                          <kbd>{k}</kbd>
                        </dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            )}
          </div>
          <p className="pv__hint">
            Hover the timeline for previews. Press <kbd>?</kbd> for shortcuts. In a hurry? 4x plays the whole thing in{' '}
            {Math.round(TOTAL / 4)} seconds.
          </p>
        </div>

      </div>

      {pip && <ContactPip onClose={() => setPip(false)} />}
    </div>
  )
}

// ---------- narration: the words for this chapter, on screen ----------
function Narration({ c, i, words, spoken, rate, upNext }) {
  const isStory = i > 0 && i < TIMELINE.length - 1
  return (
    <div className="pv-nar" data-org={c.org}>
      <div className="pv-nar__k">
        {isStory ? `Chapter ${i} of ${TIMELINE.length - 2} · ` : ''}
        {orgLine(c)}
      </div>
      <h3 className="pv-nar__t">{c.title}</h3>
      <p className={`pv-nar__text pv-nar__text--${rate}`}>
        {words.map((w, k) => (
          <Fragment key={k}>
            <span className={`pv-w ${k < spoken ? 'is-said' : ''} ${k === spoken ? 'is-now' : ''}`}>{w}</span>{' '}
          </Fragment>
        ))}
      </p>
      {c.metrics.length > 0 && (
        <div className="pv-nar__metrics">
          {c.metrics.map((m) => (
            <div className="pv-metric" key={m.value}>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      )}
      <div className="pv-nar__next" style={{ opacity: upNext ? 1 : 0 }}>
        {upNext ? `Up next · ${upNext.title}` : ' '}
      </div>
    </div>
  )
}

// ---------- scrubber: chapters as segments, hover shows a live frame ----------
function Scrubber({ t, rate, onSeek }) {
  const ref = useRef(null)
  const [hover, setHover] = useState(null)
  const [drag, setDrag] = useState(false)

  const at = (e) => {
    const r = ref.current.getBoundingClientRect()
    // When the player is turned sideways (phone fullscreen), the bar runs top to bottom.
    const sideways = !!ref.current.closest('.is-rotated')
    const len = sideways ? r.height : r.width
    const x = clamp(sideways ? e.clientY - r.top : e.clientX - r.left, 0, len)
    return { x, w: len, t: (x / len) * TOTAL }
  }

  return (
    <div
      ref={ref}
      className={`pv-scrub ${drag ? 'is-drag' : ''}`}
      role="slider"
      tabIndex={0}
      aria-label="Timeline"
      aria-valuemin={0}
      aria-valuemax={Math.round(TOTAL)}
      aria-valuenow={Math.round(t)}
      aria-valuetext={`${locate(t).c.title}, ${fmt(t / rate)}`}
      onPointerDown={(e) => {
        if (e.button !== 0) return
        e.currentTarget.setPointerCapture(e.pointerId)
        setDrag(true)
        onSeek(at(e).t)
      }}
      onPointerMove={(e) => {
        const h = at(e)
        setHover(h)
        if (drag) onSeek(h.t)
      }}
      onPointerUp={(e) => {
        setDrag(false)
        e.currentTarget.releasePointerCapture?.(e.pointerId)
        if (e.pointerType !== 'mouse') setHover(null)
      }}
      onPointerCancel={() => {
        setDrag(false)
        setHover(null)
      }}
      onPointerLeave={() => !drag && setHover(null)}
    >
      <div className="pv-scrub__segs">
        {TIMELINE.map((ch) => (
          <div key={ch.id} className="pv-scrub__seg" style={{ flexGrow: ch.dur }} data-org={ch.org || 'none'}>
            <div className="pv-scrub__bar">
              {hover && (
                <div className="pv-scrub__hover" style={{ transform: `scaleX(${clamp((hover.t - ch.start) / ch.dur)})` }} />
              )}
              <div className="pv-scrub__fill" style={{ transform: `scaleX(${clamp((t - ch.start) / ch.dur)})` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="pv-scrub__knob" style={{ left: `${(t / TOTAL) * 100}%` }} />
      {hover && <ScrubPreview hover={hover} rate={rate} />}
    </div>
  )
}

function ScrubPreview({ hover, rate }) {
  const { c, p } = locate(hover.t)
  const left = clamp(hover.x, 100, hover.w - 100)
  return (
    <div className="pv-scrub__tip" style={{ left }} aria-hidden="true">
      <div className="pv-scrub__thumb" inert>
        <Scene chapter={c} p={p} />
      </div>
      <div className="pv-scrub__tip-title">{c.title}</div>
      <div className="pv-scrub__tip-meta">
        {orgLine(c)} · {fmt(hover.t / rate)}
      </div>
    </div>
  )
}

// ---------- contact card, picture-in-picture style (drag it anywhere) ----------
function ContactPip({ onClose }) {
  const [pos, setPos] = useState(null)
  const drag = useRef(null)

  const onDown = (e) => {
    if (e.target.closest('a, button')) return
    const r = e.currentTarget.getBoundingClientRect()
    drag.current = { dx: e.clientX - r.left, dy: e.clientY - r.top }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    if (!drag.current) return
    const el = e.currentTarget
    setPos({
      x: clamp(e.clientX - drag.current.dx, 8, window.innerWidth - el.offsetWidth - 8),
      y: clamp(e.clientY - drag.current.dy, 8, window.innerHeight - el.offsetHeight - 8),
    })
  }
  const onUp = () => {
    drag.current = null
  }

  return (
    <div
      className="pv-pip"
      style={pos ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto' } : undefined}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      role="complementary"
      aria-label="Contact"
    >
      <div className="pv-pip__avatar" aria-hidden="true">H</div>
      <div className="pv-pip__body">
        <strong>{CONTACT.name}</strong>
        <span className="pv-pip__status">Open to new roles</span>
        <div className="pv-pip__actions">
          <a href={`mailto:${CONTACT.email}`}>
            <Icon name="mail" size={14} /> Email
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={CONTACT.resume} download>
            Resume
          </a>
        </div>
      </div>
      <button className="pv-pip__close" onClick={onClose} aria-label="Hide contact card">
        <Icon name="close" size={16} />
      </button>
    </div>
  )
}
