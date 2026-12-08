k# Jarvis Five-Minute Promo

`JarvisFiveMinPromo` is a self-contained, 5-minute Remotion composition at
1080 × 1920 and 30 fps (9,000 frames). The previous `WhatsAppPromo` remains
available as a separate composition.

## Brand direction

- Charcoal/deep-slate backgrounds (`#0a0a12`, `#05070d`) with warm gold
  (`#ffc247`) accents, a restrained teal status color, and soft ambient glows.
- System sans-serif typography for conversation and headings; monospaced
  telemetry labels.
- Rounded, floating 28px UI cards. No full-phone bezel.
- The end card uses Jarvis's glowing orbital `J` mark.

## Timeline and editing

Act boundaries, frame durations, and editable promo copy live in
`src/sceneTimeline.ts`. Shared palette tokens are in `src/theme.ts`; each act
has its own component under `src/components/Act*.tsx`.

| Act | Time | Frames | Focus |
|---|---:|---:|---|
| 1 | 0:00–0:45 | 0–1,349 | Voice-first introduction and status-report response |
| 2 | 0:45–1:50 | 1,350–3,299 | Website reachability, linked-page checks, and metrics |
| 3 | 1:50–2:55 | 3,300–5,249 | Recent YouTube uploads, cadence, and view trends |
| 4 | 2:55–4:05 | 5,250–7,199 | Voice, text, and change-led background alerts |
| 5 | 4:05–5:00 | 7,200–8,999 | Recap, shared architecture, and end-card CTA |

Motion is deterministic and frame-driven with Remotion `spring()` and
`interpolate()` calls. The voice waveform, typing dots, progressive checklists,
and transitions do not use CSS animations or timers.

## Product accuracy

The website and channel examples are illustrative UI, not live service data.
Jarvis can check configured websites for reachability and linked broken pages,
record response/performance details, read recent YouTube uploads from public
RSS feeds, and build trends from saved snapshots. Its configured presence
heartbeat surfaces changes such as a site going down, a newly broken page, a
new video, or a channel going quiet; it stays quiet when nothing changes.
Trends depend on accumulated history. Phone speech recognition stays on the
device; other voice transcription providers are configurable.

## Audio cues

The desktop composition includes the supplied voiceover clips, a restrained
ambient bed, and quiet UI/alert cues. Audio assets are served from
`public/audio/desktop/`; their frame starts and clip lengths are configured in
`src/desktopPromoTimeline.ts` and sequenced in
`src/components/DesktopPromoAudio.tsx`. Voice clips are kept at full level,
while music and effects stay low beneath narration. The vertical promo remains
silent until its own audio is added.

## Run and validate

```bash
npm run dev
npm run lint
```

## Desktop YouTube version

`JarvisDesktopPromo` is the horizontal 1920 × 1080 edit at 30 fps and 4,500
frames (2:30). Its act boundaries and beat timings are configured in
`src/desktopPromoTimeline.ts`; the act components are in
`src/components/DesktopAct*.tsx`. It uses a native widescreen two-column
layout, continuous frame-driven background drift and status/focus pulses, and
the same charcoal, amber, teal, and orbital-J brand system.
