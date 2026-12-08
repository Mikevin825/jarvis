const hook = { from: 0, durationInFrames: 750 } as const;
const website = {
  from: hook.from + hook.durationInFrames,
  durationInFrames: 1050,
} as const;
const youtube = {
  from: website.from + website.durationInFrames,
  durationInFrames: 1050,
} as const;
const alerts = {
  from: youtube.from + youtube.durationInFrames,
  durationInFrames: 900,
} as const;
const recap = {
  from: alerts.from + alerts.durationInFrames,
  durationInFrames: 750,
} as const;

export const DESKTOP_ACTS = {
  hook,
  website,
  youtube,
  alerts,
  recap,
} as const;

export const DESKTOP_AUDIO_BEATS = {
  voiceover: {
    hook: { from: 0, durationInFrames: 149 },
    voiceNote: { from: 149, durationInFrames: 94 },
    report: { from: 360, durationInFrames: 288 },
    websitePresence: { from: 750, durationInFrames: 197 },
    websiteChecks: { from: 960, durationInFrames: 245 },
    websiteSignals: { from: 1320, durationInFrames: 233 },
    youtubeConnection: { from: 1800, durationInFrames: 159 },
    youtubeSnapshot: { from: 2040, durationInFrames: 216 },
    youtubeTrends: { from: 2400, durationInFrames: 197 },
    backgroundMonitoring: { from: 2850, durationInFrames: 226 },
    priorityAlert: { from: 3120, durationInFrames: 212 },
    resolution: { from: 3455, durationInFrames: 77 },
    recap: { from: 3750, durationInFrames: 288 },
    endCard: { from: 4200, durationInFrames: 185 },
  },
  sfx: {
    hook: 0,
    voiceCard: 135,
    waveform: 150,
    caption: 165,
    typingOne: 285,
    typingTwo: 308,
    typingThree: 331,
    report: 360,
    focusWebsite: 410,
    focusYouTube: 465,
    focusAlerts: 520,
    websiteScene: 750,
    websiteReachable: 785,
    checkHomepage: 960,
    checkLinks: 1050,
    checkPerformance: 1140,
    checkHistory: 1230,
    inspectionScope: 1270,
    signalOne: 1350,
    signalTwo: 1395,
    signalThree: 1440,
    linkScope: 1540,
    youtubeScene: 1800,
    youtubeConnected: 1830,
    upload: 2040,
    cadenceOne: 2220,
    cadenceTwo: 2295,
    cadenceThree: 2370,
    cadenceFour: 2445,
    cadenceFive: 2520,
    cadenceSix: 2595,
    cadenceSeven: 2670,
    viewsTrend: 2400,
    followup: 2580,
    monitoringScene: 2850,
    voiceChannel: 2886,
    textChannel: 2961,
    workdayChannel: 3036,
    priorityAlert: 3120,
    resolution: 3455,
    recapScene: 3750,
    recapOne: 3774,
    recapTwo: 3876,
    recapThree: 3984,
    recapFour: 4092,
    endCard: 4200,
    cta: 4254,
    uiDurationInFrames: 15,
    notificationDurationInFrames: 30,
    logoRevealDurationInFrames: 95,
  },
} as const;

export const DESKTOP_DURATION_IN_FRAMES =
  DESKTOP_ACTS.recap.from + DESKTOP_ACTS.recap.durationInFrames;

export const DESKTOP_BEATS = {
  hook: {
    voiceCard: 135,
    caption: 165,
    typing: 285,
    report: 360,
    focusPeriod: 165,
  },
  website: {
    target: 35,
    checks: [210, 300, 390, 480],
    chart: 600,
    links: 790,
  },
  youtube: {
    upload: 240,
    cadence: 420,
    trend: 600,
    followup: 780,
  },
  alerts: {
    scan: 0,
    alert: 270,
    acknowledge: 605,
    capabilities: 740,
  },
  recap: {
    cards: [24, 126, 234, 342],
    endCard: 450,
  },
} as const;

export const DESKTOP_COPY = {
  hook: {
    act: "LIVE VOICE INTERACTION",
    headline: "A voice-first\npersonal assistant.",
    subheading: "VOICE · TEXT · BUSINESS INSIGHTS",
    prompt: "Can you check my website and latest YouTube uploads?",
  },
  website: {
    act: "WEBSITE HEALTH & MONITORING",
    headline: "Know what's healthy.\nCatch what isn't.",
    subheading:
      "Uptime, linked pages and useful signals. A clear picture of site health.",
    target: "minuro.vercel.app",
    checks: [
      { label: "Homepage responds", detail: "Reachability + HTTP status" },
      { label: "Linked pages checked", detail: "Broken destinations, not a blind crawl" },
      { label: "Performance recorded", detail: "Response time + page size" },
      { label: "History kept", detail: "Uptime trends from saved checks" },
    ],
  },
  youtube: {
    act: "YOUTUBE UPLOADS & CHANNEL INSIGHTS",
    headline: "Every upload tells\na bigger story.",
    subheading:
      "Recent videos, publishing cadence and public view trends in one place.",
    channel: "@MINUROStudio",
    upload: "A better way to build your brand",
    views: "2.8K",
    cadence: "About every 8 days",
    followup: "How has the latest upload performed?",
  },
  alerts: {
    act: "PRIORITY BACKGROUND ALERTS",
    headline: "Only the changes\nworth your attention.",
    subheading:
      "Configured checks watch quietly, then surface meaningful changes.",
    channels: ["VOICE", "TEXT", "WORKDAY"],
    alert: "A monitored page stopped responding.",
    acknowledged: "Everything else can wait.",
  },
  recap: {
    headline: "Useful by voice. Clear in text.",
    cards: [
      { title: "Talk naturally", detail: "Voice and text share one assistant." },
      { title: "Check what matters", detail: "Websites + YouTube channels." },
      { title: "See the trend", detail: "History turns snapshots into context." },
      { title: "Hear when it changes", detail: "Quiet alerts, only when needed." },
    ],
    brand: "Jarvis",
    tagline: "One assistant. Your voice, text, and workday.",
    cta: "Start a conversation →",
  },
} as const;
