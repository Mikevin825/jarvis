const opening = { from: 0, durationInFrames: 1350 } as const;
const website = {
  from: opening.from + opening.durationInFrames,
  durationInFrames: 1950,
} as const;
const youtube = {
  from: website.from + website.durationInFrames,
  durationInFrames: 1950,
} as const;
const alerts = {
  from: youtube.from + youtube.durationInFrames,
  durationInFrames: 1950,
} as const;
const recap = {
  from: alerts.from + alerts.durationInFrames,
  durationInFrames: 1800,
} as const;

export const ACT_TIMELINE = {
  opening,
  website,
  youtube,
  alerts,
  recap,
} as const;

export const ACT_COPY = {
  opening: {
    badge: "• Jarvis AI",
    headline: "A voice-first\npersonal assistant.",
    subheading: "VOICE · TEXT · BUSINESS INSIGHTS",
    voiceNote: "Can you check my website and latest YouTube uploads?",
    summaryTitle: "Business status report",
    summaryLine: "One request. A clear read on what needs attention.",
  },
  website: {
    eyebrow: "02 / WEBSITE HEALTH",
    headline: "Know what’s healthy.\nCatch what isn’t.",
    subheading:
      "A practical check of reachability, linked pages and useful site signals.",
    target: "minuro.vercel.app",
    checks: [
      { label: "Homepage responds", detail: "Reachability + HTTP status" },
      { label: "Linked pages checked", detail: "Find broken destinations" },
      { label: "Performance recorded", detail: "Response time + page size" },
      { label: "History kept", detail: "Uptime trends from saved checks" },
    ],
  },
  youtube: {
    eyebrow: "03 / CHANNEL INSIGHTS",
    headline: "Every upload tells\na bigger story.",
    subheading:
      "Recent videos, publishing cadence and public view trends in one place.",
    channel: "@MINUROStudio",
    recentUpload: "A better way to build your brand",
    publicViews: "2.8k",
    cadence: "About every 8 days",
  },
  alerts: {
    eyebrow: "04 / QUIETLY IN THE BACKGROUND",
    headline: "Only the changes\nworth your attention.",
    subheading:
      "Configured checks watch each target, then surface meaningful changes.",
    channels: ["VOICE", "TEXT", "WORKDAY"],
    alertTitle: "New issue detected · sample",
    alertBody: "A monitored page stopped responding.",
    quietTitle: "Everything else can wait.",
  },
  recap: {
    eyebrow: "05 / ONE SHARED ASSISTANT",
    headline: "Useful by voice.\nClear in text.",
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

export const TOTAL_DURATION_IN_FRAMES =
  ACT_TIMELINE.recap.from + ACT_TIMELINE.recap.durationInFrames;
