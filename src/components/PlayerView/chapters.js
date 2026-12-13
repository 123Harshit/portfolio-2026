// Everything the Player view shows lives here, so editing copy never means touching the player.
// Chapters run newest first, like a resume. Each one should make sense on its own,
// because people jump around with the scrubber and the number keys.
//
// Fields
//   id        used in deep links: #player=clip-master
//   org       'fubo' | 'deloitte' | 'knoqq' | 'side' | null (colours the scrubber segment)
//   when      shown in the scrubber preview and the chapter list
//   scene     which animation in Scenes.jsx plays on the stage
//   headline  4x "Skim" mode
//   summary   2x "Summary" mode
//   transcript 1x "Full story" mode (also sets the chapter length)
//   metrics   chips under the transcript
//   stats     extra rows in "Stats for nerds"

export const CONTACT = {
  name: 'Harshit Singhal',
  email: 'singhalharshit70@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harshit-singhal-56944a182/',
  resume: `${import.meta.env.BASE_URL}HARSHIT_SINGHAL_Resume.pdf`,
}

export const ORGS = {
  deloitte: 'Deloitte (HashedIn)',
  fubo: 'FuboTV',
  knoqq: 'knoqq (startup)',
  side: 'Side project',
}

export const CHAPTERS = [
  {
    id: 'intro',
    title: 'Intro',
    org: null,
    when: 'Now, back to 2021',
    scene: 'intro',
    headline: 'Software engineer, 5+ years, latest work first',
    summary:
      'Software engineer since 2021, now at FuboTV and before that at Deloitte (HashedIn). Latest work first.',
    transcript:
      "Hi, I'm Harshit, a software engineer in Bengaluru. I've spent five years on React and TypeScript, now at FuboTV and before that at Deloitte (HashedIn). This reel starts with my latest work and goes back from there. Press play, or jump to any chapter.",
    metrics: [
      { value: '5+ yrs', label: 'experience' },
      { value: 'React + TS', label: 'main stack' },
    ],
    stats: { Role: 'Software Engineer (Web), FuboTV', Base: 'Bengaluru, India' },
  },
  {
    id: 'game-health',
    title: 'VidAI Game Health',
    org: 'fubo',
    when: '2026',
    scene: 'health',
    headline: 'End to end: collector to UI',
    summary: 'End to end: a Go collector on a 15-minute CronJob, Elasticsearch, a read API and a React UI.',
    transcript:
      'My latest work at FuboTV is VidAI Game Health, built end to end. A Go collector runs as a Kubernetes CronJob every 15 minutes, pulls data from internal services and Amplitude, and writes summaries to Elasticsearch. A read API feeds the React UI, and a 145-game backfill ran in under three minutes.',
    metrics: [
      { value: '15 min', label: 'refresh' },
      { value: '145 games', label: 'backfilled in under 3 min' },
    ],
    stats: { Collector: 'Go, Kubernetes CronJob', Store: 'Elasticsearch', UI: 'React' },
  },
  {
    id: 'subtitle-lookup',
    title: 'Subtitle Word Lookup',
    org: 'side',
    when: 'Sep to Nov 2026',
    scene: 'subtitles',
    headline: 'Click a subtitle word, get its meaning',
    summary:
      'A Chrome extension: click a word in Netflix, Prime Video or YouTube subtitles to see what it means in that line.',
    transcript:
      'On my own time I built Subtitle Word Lookup, a Chrome extension. Click any word in Netflix, Prime Video, YouTube, JioHotstar or SonyLIV subtitles. The video pauses and a card explains what that word means in that line, slang and idioms included. Each site has its own adapter, and lookups go to Gemini with a cache in front.',
    metrics: [
      { value: '5', label: 'streaming sites built in' },
      { value: '24', label: 'explanation languages' },
      { value: 'v1.0', label: 'on the Chrome Web Store' },
    ],
    stats: {
      Platform: 'Chrome extension, Manifest V3',
      Captions: 'MutationObserver, one adapter per site',
      Popup: 'Shadow DOM, click guard via composedPath()',
      AI: 'Gemini, model fallback, lookup cache',
    },
  },
  {
    id: 'knoqq',
    title: 'knoqq',
    org: 'knoqq',
    when: 'Apr to Jun 2026',
    scene: 'knoqq',
    headline: 'Co-founded a home-help startup',
    summary:
      'Co-founded knoqq, hourly home help in Bengaluru. Built the partner app and landing site, and worked on the backend and admin dashboard.',
    transcript:
      'Alongside my job, I co-founded knoqq with a friend: home help in Bengaluru that you book by the hour, not by the task. My co-founder built the customer app. I built the partner app in React Native and the landing site, and worked across the Fastify and Supabase backend and the admin dashboard, with Razorpay payments, phone OTP and push alerts.',
    metrics: [
      { value: '130+', label: 'sign-ups before launch' },
      { value: '4', label: 'apps and sites shipped' },
    ],
    stats: {
      Backend: 'Fastify + Supabase (Postgres, Auth, Realtime)',
      Apps: 'React Native partner app, KMP customer app',
      Admin: 'Next.js',
      Site: 'Astro',
      Payments: 'Razorpay',
    },
  },
  {
    id: 'gcp-migration',
    title: 'GCP migration',
    org: 'fubo',
    when: '2025',
    scene: 'gcp',
    headline: 'Four environments, one migration',
    summary: 'Frontend lead for the GCP move: 4 environments, Helm and CI, and the root cause of a prod outage.',
    transcript:
      'When VidAI moved to new GCP projects, I was the frontend owner. I set up four environments with CI pipelines, Helm charts, routing and SSO allowlists, worked with SRE on DNS, load balancers and CORS, and tracked down the routing and IAP issues behind a prod outage.',
    metrics: [
      { value: '4', label: 'environments' },
      { value: 'Helm + K8s', label: 'deploys' },
    ],
    stats: { Platform: 'GCP, GKE, Helm', Access: 'SSO / IAP allowlists' },
  },
  {
    id: 'performance',
    title: 'Web performance',
    org: 'fubo',
    when: '2025',
    scene: 'perf',
    headline: '74% smaller initial bundle',
    summary: 'Cut the initial JS by about 74% (598 to 155 KB gzipped). Lighthouse 68 to 85, INP under 200 ms.',
    transcript:
      'On VidAI I also went after speed. I measured first, then split the app into lazy chunks and fixed what slowed interactions down. The initial JavaScript dropped from 598 to 155 kilobytes gzipped, about 74 percent. Lighthouse went from 68 to 85, and INP stayed under 200 milliseconds.',
    metrics: [
      { value: '-74%', label: 'initial JS' },
      { value: '68 to 85', label: 'Lighthouse' },
      { value: '<200 ms', label: 'INP' },
    ],
    stats: {
      'Initial JS (gz)': '598 KB to 155 KB',
      Chunks: '1 to 66',
      Lighthouse: '68 to 85',
      INP: 'under 200 ms',
    },
  },
  {
    id: 'clip-master',
    title: 'VidAI Clip Master',
    org: 'fubo',
    when: '2025',
    scene: 'clip',
    headline: 'Clip review on multi-hour HLS streams',
    summary: 'Video.js plugins that stream clips out of multi-hour HLS sources, with trims, 4x playback and a synced transcript.',
    transcript:
      'Clip Master is where annotators review AI-made sports clips. I wrote custom Video.js plugins that stream just the clip from a multi-hour HLS source. You can stretch a clip by ten seconds either way, play at up to 4x, and follow a word-level transcript, like this one.',
    metrics: [
      { value: '±10s', label: 'trim' },
      { value: '1x to 4x', label: 'playback' },
    ],
    stats: { Player: 'Video.js + custom offset and trimmer plugins', Source: 'Multi-hour HLS' },
  },
  {
    id: 'vidai-platform',
    title: 'VidAI Platform',
    org: 'fubo',
    when: 'Aug 2024',
    scene: 'pipeline',
    headline: 'AI video pipeline UI, from scratch',
    summary: 'Where FuboTV started: the VidAI pipeline UI from scratch, with versioned templates, two schedulers and a jobs dashboard.',
    transcript:
      'This is where FuboTV started for me. I joined in August 2024 and built the VidAI Platform frontend from scratch. It runs the AI video pipeline: pod and job templates with versions, an auto scheduler with cron rules, a manual scheduler for past events, and a jobs dashboard where you can drill into every pod.',
    metrics: [
      { value: '0 to 1', label: 'built from scratch' },
      { value: '2', label: 'schedulers' },
    ],
    stats: { Stack: 'React, Vite, ShadCN UI' },
  },
  {
    id: 'deloitte',
    title: 'Before FuboTV',
    org: 'deloitte',
    when: 'Feb 2021 to Aug 2024',
    scene: 'deloitte',
    headline: 'Intern to SE II at Deloitte (HashedIn)',
    summary:
      'Intern to SE II in three and a half years: an Okta to AuthHub migration, GPT-4 Office add-ins and a GraphQL schema editor.',
    transcript:
      "Before FuboTV, I spent three and a half years at Deloitte (HashedIn) and went from intern to SE II. I owned the last phase of Broadcom's Okta to AuthHub migration, built GPT-4 add-ins for Excel and PowerPoint, and made a GraphQL schema editor in React Flow and Recoil with over 80 percent test coverage. It all started with an onboarding portal I built as an intern.",
    metrics: [
      { value: 'Intern to SE II', label: 'promoted twice' },
      { value: '80%+', label: 'Jest coverage' },
      { value: 'SAML + OIDC', label: 'auth migration' },
    ],
    stats: {
      Auth: 'SAML, OIDC, Okta to AuthHub',
      AI: 'GPT-4 (32k) Office add-ins',
      Editor: 'React Flow, Recoil, Jest',
      Base: 'Gurgaon',
    },
  },
  {
    id: 'whats-next',
    title: "What's next",
    org: null,
    when: 'Now',
    scene: 'outro',
    headline: 'Up next: your team?',
    summary: 'Open to frontend and full-stack roles. My email and LinkedIn are right here.',
    transcript:
      "That's the reel so far. I'm open to frontend and full-stack roles where I can own a product from the data to the UI. If that sounds like your team, my email and LinkedIn are right here.",
    metrics: [],
    stats: { Status: 'Open to opportunities' },
  },
]
