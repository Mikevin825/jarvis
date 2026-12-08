import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ActFive } from "./components/ActFive";
import { ActFour } from "./components/ActFour";
import { ActOne } from "./components/ActOne";
import { ActThree } from "./components/ActThree";
import { ActTwo } from "./components/ActTwo";
import { ACT_TIMELINE } from "./sceneTimeline";
import { THEME } from "./theme";

export const JarvisFiveMinPromo: React.FC = () => (
  <AbsoluteFill
    style={{
      overflow: "hidden",
      backgroundColor: THEME.background,
      color: THEME.foreground,
      fontFamily: THEME.sans,
    }}
  >
    {/* VO slot: add <Audio src={staticFile("audio/act-01-voiceover.wav")} /> at frame 0. */}
    {/* UI SFX cue: a soft record-start tone at frame 82, then a quiet message tick at frame 420. */}
    <Sequence
      name="01 — Cold open & voice-first hook"
      from={ACT_TIMELINE.opening.from}
      durationInFrames={ACT_TIMELINE.opening.durationInFrames}
    >
      <ActOne durationInFrames={ACT_TIMELINE.opening.durationInFrames} />
    </Sequence>

    {/* VO slot: audio/act-02-website.wav, with a subtle scan tick at each check reveal. */}
    <Sequence
      name="02 — Website health & monitoring"
      from={ACT_TIMELINE.website.from}
      durationInFrames={ACT_TIMELINE.website.durationInFrames}
    >
      <ActTwo durationInFrames={ACT_TIMELINE.website.durationInFrames} />
    </Sequence>

    {/* VO slot: audio/act-03-youtube.wav; use a restrained upload-confirmation chime at frame 320. */}
    <Sequence
      name="03 — YouTube uploads & channel insights"
      from={ACT_TIMELINE.youtube.from}
      durationInFrames={ACT_TIMELINE.youtube.durationInFrames}
    >
      <ActThree durationInFrames={ACT_TIMELINE.youtube.durationInFrames} />
    </Sequence>

    {/* VO slot: audio/act-04-alerts.wav; align a soft alert tone with frame 420, never an alarm. */}
    <Sequence
      name="04 — Background alerts & multi-channel workflow"
      from={ACT_TIMELINE.alerts.from}
      durationInFrames={ACT_TIMELINE.alerts.durationInFrames}
    >
      <ActFour durationInFrames={ACT_TIMELINE.alerts.durationInFrames} />
    </Sequence>

    {/* VO slot: audio/act-05-recap.wav; let the music resolve under the orbital J, then hold the CTA. */}
    <Sequence
      name="05 — Recap, architecture & end card"
      from={ACT_TIMELINE.recap.from}
      durationInFrames={ACT_TIMELINE.recap.durationInFrames}
    >
      <ActFive durationInFrames={ACT_TIMELINE.recap.durationInFrames} />
    </Sequence>
  </AbsoluteFill>
);
