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

export const DESKTOP_DURATION_IN_FRAMES =
  DESKTOP_ACTS.recap.from + DESKTOP_ACTS.recap.durationInFrames;

export const DESKTOP_BEATS = {
  hook: {
    voiceCard: 55,
    caption: 165,
    typing: 250,
    report: 340,
    focusPeriod: 165,
  },
  website: {
    target: 35,
    checks: [95, 250, 405, 560],
    chart: 485,
    links: 790,
  },
  youtube: {
    upload: 45,
    cadence: 250,
    trend: 535,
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
