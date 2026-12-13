// Everything the Player view shows lives here, so editing copy never means touching the player.
//
// Fields
//   id        used in deep links: #player=clip-master
//   org       'deloitte' | 'fubo' | null (colours the scrubber segment)
//   when      shown in the scrubber preview and the chapter list (check these years)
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
    when: '2021 to now',
    scene: 'intro',
    headline: 'Software engineer, 5+ years, video and AI tools',
    summary:
      'Software engineer since 2021, at Deloitte (HashedIn) and now FuboTV. React and TypeScript, mostly on tools people use all day.',
    transcript:
      "Hi, I'm Harshit. I've been building for the web since 2021, first at Deloitte (HashedIn) and now at FuboTV. Most of my work is React and TypeScript, on tools people use all day. Press play and I'll walk you through it, one chapter at a time.",
    metrics: [
      { value: '5+ yrs', label: 'experience' },
      { value: 'React + TS', label: 'main stack' },
    ],
    stats: { Role: 'Software Engineer (Web), FuboTV', Base: 'Bengaluru, India' },
  },
  {
    id: 'onboarding-portal',
    title: 'Onboarding portal',
    org: 'deloitte',
    when: '2021',
    scene: 'portal',
    headline: 'Intern: onboarding dashboards in React',
    summary: 'Intern project: a React onboarding portal with progress dashboards for new hires.',
    transcript:
      'I started as an intern at HashedIn. My first real project was the onboarding portal for HashedIn University, built in React with charting libraries. New hires got dashboards that showed where they stood, so nobody had to ask a manager what was left.',
    metrics: [{ value: 'Intern to SE II', label: 'promoted twice' }],
    stats: { Stack: 'React, charting libraries' },
  },
  {
    id: 'schema-editor',
    title: 'GraphQL schema editor',
    org: 'deloitte',
    when: '2022',
    scene: 'schema',
    headline: 'Visual GraphQL schema editor',
    summary: 'A drag-and-connect GraphQL schema editor in React Flow and Recoil, with 80%+ Jest coverage.',
    transcript:
      'Next was a visual GraphQL schema editor. You drag types onto a canvas and connect them, and the editor keeps the schema in sync. I built it with React Flow, kept the editor state in Recoil, and covered it with Jest tests at over 80 percent.',
    metrics: [
      { value: '80%+', label: 'Jest coverage' },
      { value: 'React Flow', label: 'canvas' },
    ],
    stats: { State: 'Recoil', Tests: 'Jest, 80%+ coverage' },
  },
  {
    id: 'genai-plugins',
    title: 'GenAI add-ins',
    org: 'deloitte',
    when: '2023',
    scene: 'genai',
    headline: 'GPT-4 inside Excel and PowerPoint',
    summary: 'Frontend for an AI FAQ tool, plus Excel and PowerPoint add-ins powered by GPT-4.',
    transcript:
      'When GPT-4 showed up, I built the frontend for an AI-powered FAQ tool in React and TypeScript. I also made Excel and PowerPoint add-ins that used GPT-4 with a 32k context to draft slide content and work out tricky formulas.',
    metrics: [
      { value: 'GPT-4 32k', label: 'model' },
      { value: '2', label: 'Office add-ins' },
    ],
    stats: { Model: 'GPT-4 (32k)' },
  },
  {
    id: 'auth-migration',
    title: 'Okta to AuthHub',
    org: 'deloitte',
    when: '2024',
    scene: 'auth',
    headline: "Auth migration across Broadcom's apps",
    summary: "Owned the final phase of Broadcom's Okta to AuthHub migration: SAML, OIDC and tenant secrets.",
    transcript:
      "Before leaving Deloitte I owned the last phase of moving Broadcom's apps from Okta to AuthHub. That meant reconfiguring SAML and OIDC flows and tenant secrets for federated and non-federated users, across several apps, without locking anyone out.",
    metrics: [
      { value: 'SAML + OIDC', label: 'flows' },
      { value: 'Okta to AuthHub', label: 'migration' },
    ],
    stats: { Protocols: 'SAML, OIDC' },
  },
  {
    id: 'vidai-platform',
    title: 'VidAI Platform',
    org: 'fubo',
    when: 'Aug 2024',
    scene: 'pipeline',
    headline: 'AI video pipeline UI, from scratch',
    summary: 'Built the VidAI pipeline UI from scratch: versioned templates, two schedulers and a jobs dashboard.',
    transcript:
      'In August 2024 I joined FuboTV and built the VidAI Platform frontend from scratch. It runs the AI video pipeline: pod and job templates with versions, an auto scheduler with cron rules, a manual scheduler for past events, and a jobs dashboard where you can drill into every pod.',
    metrics: [
      { value: '0 to 1', label: 'built from scratch' },
      { value: '2', label: 'schedulers' },
    ],
    stats: { Stack: 'React, Vite, ShadCN UI' },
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
    id: 'performance',
    title: 'Web performance',
    org: 'fubo',
    when: '2025',
    scene: 'perf',
    headline: '74% smaller initial bundle',
    summary: 'Cut the initial JS by about 74% (598 to 155 KB gzipped). Lighthouse 68 to 85, INP under 200 ms.',
    transcript:
      'Then I went after speed. I measured first, then split the app into lazy chunks and fixed what slowed interactions down. The initial JavaScript dropped from 598 to 155 kilobytes gzipped, about 74 percent. Lighthouse went from 68 to 85, and INP stayed under 200 milliseconds.',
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
    id: 'game-health',
    title: 'VidAI Game Health',
    org: 'fubo',
    when: '2026',
    scene: 'health',
    headline: 'End to end: collector to UI',
    summary: 'End to end: a Go collector on a 15-minute CronJob, Elasticsearch, a read API and a React UI.',
    transcript:
      'Most recently I built VidAI Game Health end to end. A Go collector runs as a Kubernetes CronJob every 15 minutes, pulls data from internal services and Amplitude, and writes summaries to Elasticsearch. A read API feeds the React UI, and a 145-game backfill ran in under three minutes.',
    metrics: [
      { value: '15 min', label: 'refresh' },
      { value: '145 games', label: 'backfilled in under 3 min' },
    ],
    stats: { Collector: 'Go, Kubernetes CronJob', Store: 'Elasticsearch', UI: 'React' },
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
