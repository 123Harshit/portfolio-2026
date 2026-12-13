// Each scene is a pure function of `p` (0 to 1, progress through its chapter).
// No CSS timers: scrubbing the timeline scrubs the animation, and the hover
// thumbnail can render any frame by passing a different `p`.
import { CONTACT } from './chapters'

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const seg = (p, a, b) => clamp((p - a) / (b - a))
const ease = (x) => 1 - Math.pow(1 - x, 3)
const typed = (text, x) => text.slice(0, Math.floor(clamp(x) * text.length))

function Ring({ value, label, caption }) {
  const r = 15.9
  const c = 2 * Math.PI * r
  return (
    <div className="sc-ring">
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r={r} className="sc-ring__track" />
        <circle
          cx="18"
          cy="18"
          r={r}
          className="sc-ring__value"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - clamp(value))}
        />
      </svg>
      <div className="sc-ring__label">{label}</div>
      {caption && <div className="sc-ring__caption">{caption}</div>}
    </div>
  )
}

function Intro({ p }) {
  const a = ease(seg(p, 0, 0.3))
  const b = ease(seg(p, 0.2, 0.5))
  const line = ease(seg(p, 0.4, 1))
  const years = ['2026', '2025', '2024', '2023', '2022', '2021'] // newest first, like the chapters
  return (
    <>
      <div className="sc-glow" style={{ opacity: 0.35 + 0.65 * a }} />
      <div className="sc-intro">
        <div className="sc-kicker" style={{ opacity: a }}>Now playing</div>
        <h2 className="sc-h1">
          {typed("Hi, I'm ", seg(p, 0, 0.12))}
          <em>{typed('Harshit', seg(p, 0.1, 0.25))}</em>
        </h2>
        <p className="sc-sub" style={{ opacity: b, transform: `translateY(${(1 - b) * 2}cqw)` }}>
          Software engineer · React and TypeScript · video and AI tools
        </p>
        <div className="sc-reel">
          <div className="sc-reel__track">
            <div className="sc-reel__fill" style={{ width: `${line * 100}%` }} />
          </div>
          <div className="sc-reel__years">
            {years.map((y, i) => (
              <span key={y} className={line >= i / (years.length - 1) - 0.001 ? 'is-on' : ''}>{y}</span>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

function Portal({ p }) {
  const bars = [0.42, 0.66, 0.55, 0.88, 0.74]
  const ring = ease(seg(p, 0.25, 0.9))
  return (
    <div className="sc-split">
      <div className="sc-card">
        <div className="sc-tag">HashedIn University · onboarding</div>
        <div className="sc-bars">
          {bars.map((h, i) => (
            <div key={i} className="sc-bar" style={{ height: `${h * ease(seg(p, i * 0.08, 0.45 + i * 0.08)) * 100}%` }} />
          ))}
        </div>
        <div className="sc-axis">
          {['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5'].map((w) => <span key={w}>{w}</span>)}
        </div>
      </div>
      <div className="sc-card sc-card--center">
        <Ring value={ring * 0.86} label={`${Math.round(ring * 86)}%`} caption="modules done" />
      </div>
    </div>
  )
}

function Schema({ p }) {
  const nodes = [
    { id: 'User', x: 6, y: 10 },
    { id: 'Post', x: 41, y: 10 },
    { id: 'Comment', x: 76, y: 10 },
    { id: 'Like', x: 41, y: 33 },
  ]
  const edges = [
    [0, 1],
    [1, 2],
    [1, 3],
  ]
  const W = 18
  const H = 10
  const cov = Math.round(ease(seg(p, 0.55, 0.95)) * 82)
  return (
    <div className="sc-schema">
      <div className="sc-tag">Schema editor · React Flow + Recoil</div>
      <svg viewBox="0 0 100 44" className="sc-schema__svg" aria-hidden="true">
        {edges.map(([a, b], j) => {
          const A = nodes[a]
          const B = nodes[b]
          const x1 = A.x + W
          const y1 = A.y + H / 2
          const sameRow = A.y === B.y
          const x2 = sameRow ? B.x : B.x + W / 2
          const y2 = sameRow ? B.y + H / 2 : B.y
          const d = sameRow ? `M${x1} ${y1} L${x2} ${y2}` : `M${A.x + W / 2 + 6} ${A.y + H} C ${A.x + W / 2 + 6} ${y2 - 6}, ${x2} ${A.y + H + 6}, ${x2} ${y2}`
          const s = seg(p, 0.15 + j * 0.14, 0.32 + j * 0.14)
          return (
            <path key={j} d={d} pathLength="1" className="sc-edge" strokeDasharray="1" strokeDashoffset={1 - s} />
          )
        })}
        {nodes.map((n, i) => {
          const s = ease(seg(p, i * 0.14, i * 0.14 + 0.12))
          return (
            <g key={n.id} style={{ opacity: s }} transform={`translate(0 ${(1 - s) * 3})`}>
              <rect x={n.x} y={n.y} width={W} height={H} rx="1.6" className={`sc-node ${i === 0 ? 'is-root' : ''}`} />
              <text x={n.x + W / 2} y={n.y + H / 2 + 1.3} className="sc-node__label">{n.id}</text>
            </g>
          )
        })}
      </svg>
      <div className="sc-badge" style={{ opacity: seg(p, 0.5, 0.6) }}>Jest coverage {cov}%</div>
    </div>
  )
}

function GenAI({ p }) {
  const lines = ['Q3 plan at a glance', 'Three bets for next quarter', 'What we are dropping, and why']
  const formula = '=XLOOKUP(B2, Plans[Region], Plans[Target], "n/a")'
  return (
    <div className="sc-split">
      <div className="sc-card sc-slide">
        <div className="sc-tag">PowerPoint add-in · GPT-4</div>
        {lines.map((l, i) => (
          <div key={i} className={i === 0 ? 'sc-slide__h' : 'sc-slide__li'}>
            {typed(l, seg(p, i * 0.13, 0.15 + i * 0.13))}
          </div>
        ))}
      </div>
      <div className="sc-card">
        <div className="sc-tag">Excel add-in</div>
        <div className="sc-cell">
          <span className="sc-cell__ref">C2</span>
          <code>
            {typed(formula, seg(p, 0.42, 0.92))}
            <i className="sc-caret" />
          </code>
        </div>
        <div className="sc-grid">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className={p > 0.92 && i % 3 === 2 ? 'is-filled' : ''} />
          ))}
        </div>
      </div>
    </div>
  )
}

function Auth({ p }) {
  const move = seg(p, 0.12, 0.7)
  const checks = ['SAML apps reconfigured', 'OIDC flows', 'Tenant secrets', 'Federated and non-federated users']
  return (
    <div className="sc-auth">
      <div className="sc-tag">Broadcom · identity migration</div>
      <div className="sc-auth__row">
        <div className={`sc-pill ${move >= 1 ? 'is-dim' : ''}`}>Okta</div>
        <div className="sc-auth__track">
          <div className="sc-auth__fill" style={{ width: `${ease(move) * 100}%` }} />
          <div className="sc-auth__dot" style={{ left: `${ease(move) * 100}%` }} />
        </div>
        <div className={`sc-pill sc-pill--accent ${move >= 1 ? 'is-on' : ''}`}>AuthHub</div>
      </div>
      <ul className="sc-checks">
        {checks.map((c, i) => (
          <li key={c} className={p > 0.3 + i * 0.14 ? 'is-done' : ''}>{c}</li>
        ))}
      </ul>
    </div>
  )
}

const PODS = ['stream-downloader', 'indexation-engine', 'recognition-engine', 'metadata-relay', 'thumbnail-gen', 'sr-ingester']

function Pipeline({ p }) {
  const day = Math.min(6, Math.floor(p * 7))
  return (
    <div className="sc-pipe">
      <div className="sc-pipe__cal">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => (
          <div key={d} className={`sc-pipe__day ${i === day ? 'is-now' : ''} ${i < day ? 'is-past' : ''}`}>
            <span>{d}</span>
            <i />
            {i % 2 === 0 && <i />}
          </div>
        ))}
      </div>
      <div className="sc-pipe__pods">
        {PODS.map((name, i) => {
          const local = p * 1.35 - i * 0.12
          const status = local < 0.15 ? 'Queued' : local < 0.6 ? 'Running' : 'Succeeded'
          return (
            <div key={name} className={`sc-pod is-${status.toLowerCase()}`}>
              <div className="sc-pod__name">{name}</div>
              <div className="sc-pod__status">{status}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Clip({ p }) {
  const ext = ease(seg(p, 0.25, 0.5))
  const start = 28 - ext * 12
  const end = 62 + ext * 12
  const head = start + (end - start) * seg(p, 0.05, 0.98)
  const speed = ['1x', '2x', '4x'][Math.min(2, Math.floor(seg(p, 0.55, 1) * 3))]
  return (
    <div className="sc-clip">
      <div className="sc-clip__frame">
        <div className="sc-clip__court" />
        <span className="sc-clip__dot" style={{ left: `${15 + p * 60}%`, top: `${60 - Math.sin(p * 9) * 18}%` }} />
        <span className="sc-clip__dot sc-clip__dot--b" style={{ left: `${70 - p * 35}%`, top: `${40 + Math.cos(p * 7) * 14}%` }} />
        <span className="sc-clip__ball" style={{ left: `${20 + p * 55}%`, top: `${30 + Math.abs(Math.sin(p * 14)) * 30}%` }} />
        <div className="sc-clip__bug">HLS · 3h 12m source · clip {Math.round(end - start)}s</div>
        <div className="sc-clip__speed">{speed}</div>
      </div>
      <div className="sc-clip__strip">
        <div className="sc-clip__window" style={{ left: `${start}%`, width: `${end - start}%` }}>
          <i className="sc-clip__handle" />
          <i className="sc-clip__handle sc-clip__handle--end" />
        </div>
        <div className="sc-clip__head" style={{ left: `${head}%` }} />
      </div>
      <div className="sc-clip__labels">
        <span style={{ opacity: ext }}>-10s</span>
        <span>Trim window</span>
        <span style={{ opacity: ext }}>+10s</span>
      </div>
    </div>
  )
}

function Perf({ p }) {
  const e = ease(seg(p, 0.1, 0.65))
  const kb = Math.round(598 - (598 - 155) * e)
  const chunks = Math.round(1 + 65 * ease(seg(p, 0.3, 0.8)))
  const lh = Math.round(68 + 17 * ease(seg(p, 0.4, 0.92)))
  return (
    <div className="sc-perf">
      <div className="sc-card">
        <div className="sc-tag">Initial JS, gzipped</div>
        <div className="sc-big">{kb} KB</div>
        <div className="sc-meter">
          <div className="sc-meter__ghost" />
          <div className="sc-meter__fill" style={{ width: `${(kb / 598) * 100}%` }} />
        </div>
        <div className="sc-note">was 598 KB</div>
      </div>
      <div className="sc-card">
        <div className="sc-tag">{chunks} chunk{chunks === 1 ? '' : 's'}</div>
        <div className="sc-chunks">
          {Array.from({ length: 66 }, (_, i) => (
            <span key={i} className={i < chunks ? 'is-on' : ''} />
          ))}
        </div>
      </div>
      <div className="sc-card sc-card--center">
        <Ring value={lh / 100} label={lh} caption="Lighthouse" />
      </div>
      <div className="sc-card sc-card--center">
        <div className="sc-tag">INP</div>
        <div className={`sc-big ${p > 0.75 ? 'is-good' : ''}`}>{p > 0.75 ? '< 200 ms' : '...'}</div>
      </div>
    </div>
  )
}

function Gcp({ p }) {
  const envs = ['dev', 'qa', 'stage', 'prod']
  const checks = ['CI pipelines', 'Helm / K8s', 'DNS + LB', 'CORS', 'SSO / IAP']
  const line = ease(seg(p, 0.05, 0.75))
  return (
    <div className="sc-gcp">
      <div className="sc-tag">New GCP projects</div>
      <div className="sc-gcp__row">
        <div className="sc-gcp__line">
          <div className="sc-gcp__fill" style={{ width: `${line * 100}%` }} />
        </div>
        {envs.map((env, i) => (
          <div key={env} className={`sc-env ${line >= i / 3 - 0.001 ? 'is-up' : ''}`}>
            <span className="sc-env__dot" />
            {env}
          </div>
        ))}
      </div>
      <div className="sc-gcp__checks">
        {checks.map((c, i) => (
          <span key={c} className={p > 0.3 + i * 0.12 ? 'is-done' : ''}>{c}</span>
        ))}
      </div>
    </div>
  )
}

function Health({ p }) {
  const cycle = Math.min(3, Math.floor(p * 4))
  const sweep = (p * 4) % 1
  const status = (i) => {
    const v = (i * 7 + cycle * 13 + 3) % 10
    return v < 7 ? 'ok' : v < 9 ? 'warn' : 'missing'
  }
  return (
    <div className="sc-health">
      <div className="sc-health__side">
        <div className="sc-cron" style={{ '--sweep': `${sweep * 360}deg` }} />
        <div className="sc-note">CronJob · every 15 min</div>
        <div className="sc-flow">
          {['Go collector', 'Elasticsearch', 'Read API', 'React UI'].map((s, i) => (
            <span key={s} className={p > 0.08 + i * 0.12 ? 'is-on' : ''}>{s}</span>
          ))}
        </div>
      </div>
      <div className="sc-health__grid">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className={`sc-game is-${status(i)}`}>
            <span className="sc-game__dot" />
            Game {String(i + 1).padStart(2, '0')}
          </div>
        ))}
        <div className="sc-health__backfill" style={{ opacity: seg(p, 0.7, 0.8) }}>
          Backfill: 145 games in under 3 min
        </div>
      </div>
    </div>
  )
}

function Knoqq({ p }) {
  const slots = ['30 min', '1 hr', '1.5 hr', '2 hr']
  const pick = Math.min(slots.length - 1, Math.floor(seg(p, 0.05, 0.3) * slots.length))
  const steps = ['Booked', 'Partner assigned', 'On the way', 'Done']
  const step = Math.floor(seg(p, 0.3, 0.75) * steps.length)
  const clients = ['Customer app', 'Partner app', 'Admin']
  const services = ['Razorpay', 'Phone OTP', 'Push alerts']
  const lit = (i) => p > 0.3 + i * 0.1
  return (
    <div className="sc-kq">
      <div className="sc-kq__phone">
        <div className="sc-kq__brand">knoqq</div>
        <div className="sc-kq__q">How long do you need help?</div>
        <div className="sc-kq__slots">
          {slots.map((s, i) => (
            <span key={s} className={i === pick ? 'is-on' : ''}>{s}</span>
          ))}
        </div>
        <ol className="sc-kq__steps">
          {steps.map((s, i) => (
            <li key={s} className={i < step ? 'is-done' : i === step ? 'is-now' : ''}>{s}</li>
          ))}
        </ol>
      </div>
      <div className="sc-kq__arch">
        <div className="sc-kq__row">
          {clients.map((c, i) => (
            <span key={c} className={`sc-kq__box ${lit(0) ? 'is-on' : ''} ${i === 1 ? 'is-mine' : ''}`}>{c}</span>
          ))}
        </div>
        <div className={`sc-kq__wire ${lit(1) ? 'is-on' : ''}`} />
        <div className={`sc-kq__box sc-kq__box--wide ${lit(1) ? 'is-on' : ''}`}>Fastify API</div>
        <div className={`sc-kq__wire ${lit(2) ? 'is-on' : ''}`} />
        <div className={`sc-kq__box sc-kq__box--wide ${lit(2) ? 'is-on' : ''}`}>Supabase · Postgres, Auth, Realtime</div>
        <div className="sc-kq__row sc-kq__row--small">
          {services.map((s, i) => (
            <span key={s} className={`sc-kq__chip ${p > 0.6 + i * 0.08 ? 'is-on' : ''}`}>{s}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function Subtitles({ p }) {
  const clickAt = 0.32
  const clicked = p >= clickAt
  const t = Math.min(p, clickAt) // the picture freezes once the word is clicked
  const arrive = ease(seg(p, 0.08, clickAt))
  const card = ease(seg(p, clickAt + 0.02, clickAt + 0.12))
  const meaning = 'did it perfectly'
  const context = 'Here: the team did the job really well.'
  const sites = ['YouTube', 'Netflix', 'Prime Video', 'JioHotstar', 'SonyLIV']
  return (
    <div className="sc-subs">
      <div className="sc-subs__sites">
        {sites.map((s, i) => (
          <span key={s} className={p > 0.72 + i * 0.05 ? 'is-on' : ''}>{s}</span>
        ))}
      </div>
      <div className="sc-subs__frame">
        <div className="sc-clip__court" />
        <span className="sc-clip__dot" style={{ left: `${20 + t * 90}%`, top: `${55 - Math.sin(t * 14) * 12}%` }} />
        <span className="sc-clip__dot sc-clip__dot--b" style={{ left: `${72 - t * 60}%`, top: `${42 + Math.cos(t * 11) * 10}%` }} />
        <div className={`sc-subs__state ${clicked ? 'is-paused' : ''}`}>{clicked ? 'Paused' : 'Playing'}</div>
        <div className="sc-subs__line">
          We totally{' '}
          <span className={`sc-subs__word ${clicked ? 'is-hit' : ''}`}>
            nailed
            <span className="sc-subs__card" style={{ opacity: card, transform: `translate(-50%, ${(1 - card) * 1.5}cqw)` }}>
              <span className="sc-subs__card-head">
                <b>nailed</b> <i>slang</i>
              </span>
              <span className="sc-subs__card-mean">{typed(meaning, seg(p, 0.42, 0.55))}</span>
              <span className="sc-subs__card-ctx">{typed(context, seg(p, 0.55, 0.72))}</span>
            </span>
            {!clicked || p < clickAt + 0.04 ? (
              <span className="sc-subs__cursor" style={{ transform: `translate(${(1 - arrive) * 14}cqw, ${(1 - arrive) * -9}cqw)` }} />
            ) : null}
          </span>{' '}
          it.
        </div>
      </div>
    </div>
  )
}

// Four Deloitte projects in one chapter: each tile plays its own scene, newest first.
function Deloitte({ p }) {
  const tiles = [
    { label: 'Okta to AuthHub', when: '2024', S: Auth },
    { label: 'GPT-4 Office add-ins', when: '2023', S: GenAI },
    { label: 'GraphQL schema editor', when: '2022', S: Schema },
    { label: 'Onboarding portal', when: '2021', S: Portal },
  ]
  const now = Math.min(tiles.length - 1, Math.floor(p * tiles.length))
  const ladder = ['SE II', 'SE I', 'Intern']
  return (
    <div className="sc-dl">
      <div className="sc-dl__tiles">
        {tiles.map((tile, i) => {
          const { label, when } = tile
          const TileScene = tile.S
          const start = i * 0.18
          return (
            <div
              key={label}
              className={`sc-dl__tile ${i === now ? 'is-now' : ''}`}
              style={{ opacity: 0.3 + 0.7 * seg(p, start, start + 0.06) }}
            >
              <div className="sc-dl__shot">
                <div className="sc">
                  <TileScene p={seg(p, start, start + 0.4)} />
                </div>
              </div>
              <div className="sc-dl__label">
                <span>{label}</span>
                <em>{when}</em>
              </div>
            </div>
          )
        })}
      </div>
      <div className="sc-dl__side">
        <div className="sc-tag">Deloitte (HashedIn)</div>
        <div className="sc-dl__years">2021 to 2024</div>
        <ol className="sc-dl__ladder">
          {ladder.map((r, i) => (
            <li key={r} className={p > 0.05 + i * 0.3 ? 'is-on' : ''}>{r}</li>
          ))}
        </ol>
        <div className="sc-note">Gurgaon · promoted twice</div>
      </div>
    </div>
  )
}

function Outro({ p }) {
  const a = ease(seg(p, 0, 0.3))
  return (
    <>
      <div className="sc-glow" style={{ opacity: 0.6 }} />
      <div className="sc-intro" style={{ opacity: a }}>
        <div className="sc-kicker">Up next</div>
        <h2 className="sc-h1">
          Your <em>team?</em>
        </h2>
        <p className="sc-sub">Open to frontend and full-stack roles.</p>
        <div className="sc-outro__actions">
          <a href={`mailto:${CONTACT.email}`} className="sc-cta">Email me</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="sc-cta sc-cta--ghost">LinkedIn</a>
          <a href={CONTACT.resume} download className="sc-cta sc-cta--ghost">Resume</a>
        </div>
      </div>
    </>
  )
}

const SCENES = {
  intro: Intro,
  portal: Portal,
  schema: Schema,
  genai: GenAI,
  auth: Auth,
  pipeline: Pipeline,
  clip: Clip,
  perf: Perf,
  gcp: Gcp,
  health: Health,
  knoqq: Knoqq,
  subtitles: Subtitles,
  deloitte: Deloitte,
  outro: Outro,
}

export default function Scene({ chapter, p }) {
  const S = SCENES[chapter.scene] || Intro
  return (
    <div className="sc" data-scene={chapter.scene}>
      <S p={clamp(p)} />
    </div>
  )
}
