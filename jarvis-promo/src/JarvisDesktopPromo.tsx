import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { DesktopActFive } from "./components/DesktopActFive";
import { DesktopActFour } from "./components/DesktopActFour";
import { DesktopActOne } from "./components/DesktopActOne";
import { DesktopActThree } from "./components/DesktopActThree";
import { DesktopActTwo } from "./components/DesktopActTwo";
import { DesktopPromoAudio } from "./components/DesktopPromoAudio";
import { DESKTOP_ACTS } from "./desktopPromoTimeline";
import { THEME } from "./theme";

export const JarvisDesktopPromo: React.FC = () => (
  <AbsoluteFill
    style={{
      overflow: "hidden",
      backgroundColor: THEME.background,
      color: THEME.foreground,
      fontFamily: THEME.sans,
    }}
  >
    <Sequence
      name="01 — Hook & live voice interaction"
      from={DESKTOP_ACTS.hook.from}
      durationInFrames={DESKTOP_ACTS.hook.durationInFrames}
    >
      <DesktopActOne />
    </Sequence>
    <Sequence
      name="02 — Website health & monitoring"
      from={DESKTOP_ACTS.website.from}
      durationInFrames={DESKTOP_ACTS.website.durationInFrames}
    >
      <DesktopActTwo />
    </Sequence>
    <Sequence
      name="03 — YouTube uploads & channel insights"
      from={DESKTOP_ACTS.youtube.from}
      durationInFrames={DESKTOP_ACTS.youtube.durationInFrames}
    >
      <DesktopActThree />
    </Sequence>
    <Sequence
      name="04 — Priority background alerts"
      from={DESKTOP_ACTS.alerts.from}
      durationInFrames={DESKTOP_ACTS.alerts.durationInFrames}
    >
      <DesktopActFour />
    </Sequence>
    <Sequence
      name="05 — Four-pillar recap & end card"
      from={DESKTOP_ACTS.recap.from}
      durationInFrames={DESKTOP_ACTS.recap.durationInFrames}
    >
      <DesktopActFive />
    </Sequence>
    <DesktopPromoAudio />
  </AbsoluteFill>
);
