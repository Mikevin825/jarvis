import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import {
  DESKTOP_AUDIO_BEATS,
  DESKTOP_DURATION_IN_FRAMES,
} from "../desktopPromoTimeline";

export const DesktopPromoAudio: React.FC = () => (
  <>
    <Sequence
      name="Ambient music bed"
      durationInFrames={DESKTOP_DURATION_IN_FRAMES}
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/music/ambient-bed.mp3")}
        volume={0.14}
      />
    </Sequence>

    <Sequence
      name="VO — Hook"
      from={DESKTOP_AUDIO_BEATS.voiceover.hook.from}
      durationInFrames={DESKTOP_AUDIO_BEATS.voiceover.hook.durationInFrames}
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-1.1.mp3")}
        volume={1}
      />
    </Sequence>
    <Sequence
      name="VO — User voice note"
      from={DESKTOP_AUDIO_BEATS.voiceover.voiceNote.from}
      durationInFrames={DESKTOP_AUDIO_BEATS.voiceover.voiceNote.durationInFrames}
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-1.2.mp3")}
        volume={1}
      />
    </Sequence>
    <Sequence
      name="VO — Status report"
      from={DESKTOP_AUDIO_BEATS.voiceover.report.from}
      durationInFrames={DESKTOP_AUDIO_BEATS.voiceover.report.durationInFrames}
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-1.4.mp3")}
        volume={1}
      />
    </Sequence>

    <Sequence
      name="VO — Website presence"
      from={DESKTOP_AUDIO_BEATS.voiceover.websitePresence.from}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.voiceover.websitePresence.durationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-2.1.mp3")}
        volume={1}
      />
    </Sequence>
    <Sequence
      name="VO — Website checks"
      from={DESKTOP_AUDIO_BEATS.voiceover.websiteChecks.from}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.voiceover.websiteChecks.durationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-2.2.mp3")}
        volume={1}
      />
    </Sequence>
    <Sequence
      name="VO — Website signals and link scope"
      from={DESKTOP_AUDIO_BEATS.voiceover.websiteSignals.from}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.voiceover.websiteSignals.durationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-2.3.mp3")}
        volume={1}
      />
    </Sequence>

    <Sequence
      name="VO — YouTube connection"
      from={DESKTOP_AUDIO_BEATS.voiceover.youtubeConnection.from}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.voiceover.youtubeConnection.durationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-3.1.mp3")}
        volume={1}
      />
    </Sequence>
    <Sequence
      name="VO — Upload snapshot and cadence"
      from={DESKTOP_AUDIO_BEATS.voiceover.youtubeSnapshot.from}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.voiceover.youtubeSnapshot.durationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-3.2.mp3")}
        volume={1}
      />
    </Sequence>
    <Sequence
      name="VO — Views and follow-up"
      from={DESKTOP_AUDIO_BEATS.voiceover.youtubeTrends.from}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.voiceover.youtubeTrends.durationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-3.3.mp3")}
        volume={1}
      />
    </Sequence>

    <Sequence
      name="VO — Background monitoring"
      from={DESKTOP_AUDIO_BEATS.voiceover.backgroundMonitoring.from}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.voiceover.backgroundMonitoring.durationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-4.1.mp3")}
        volume={1}
      />
    </Sequence>
    <Sequence
      name="VO — Priority alert"
      from={DESKTOP_AUDIO_BEATS.voiceover.priorityAlert.from}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.voiceover.priorityAlert.durationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-4.2.mp3")}
        volume={1}
      />
    </Sequence>
    <Sequence
      name="VO — Quiet resolution"
      from={DESKTOP_AUDIO_BEATS.voiceover.resolution.from}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.voiceover.resolution.durationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-4.3.mp3")}
        volume={1}
      />
    </Sequence>

    <Sequence
      name="VO — Four-pillar recap"
      from={DESKTOP_AUDIO_BEATS.voiceover.recap.from}
      durationInFrames={DESKTOP_AUDIO_BEATS.voiceover.recap.durationInFrames}
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-5.1.mp3")}
        volume={1}
      />
    </Sequence>
    <Sequence
      name="VO — End-card CTA"
      from={DESKTOP_AUDIO_BEATS.voiceover.endCard.from}
      durationInFrames={DESKTOP_AUDIO_BEATS.voiceover.endCard.durationInFrames}
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/voiceover/act-5.2.mp3")}
        volume={1}
      />
    </Sequence>

    <Sequence
      name="SFX — Hook pop"
      from={DESKTOP_AUDIO_BEATS.sfx.hook}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.12} />
    </Sequence>
    <Sequence
      name="SFX — Voice-note card"
      from={DESKTOP_AUDIO_BEATS.sfx.voiceCard}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.12} />
    </Sequence>
    <Sequence
      name="SFX — Waveform play tick"
      from={DESKTOP_AUDIO_BEATS.sfx.waveform}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Live caption"
      from={DESKTOP_AUDIO_BEATS.sfx.caption}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Typing dot 1"
      from={DESKTOP_AUDIO_BEATS.sfx.typingOne}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Typing dot 2"
      from={DESKTOP_AUDIO_BEATS.sfx.typingTwo}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Typing dot 3"
      from={DESKTOP_AUDIO_BEATS.sfx.typingThree}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Status report"
      from={DESKTOP_AUDIO_BEATS.sfx.report}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.12} />
    </Sequence>
    <Sequence
      name="SFX — Website focus"
      from={DESKTOP_AUDIO_BEATS.sfx.focusWebsite}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — YouTube focus"
      from={DESKTOP_AUDIO_BEATS.sfx.focusYouTube}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Alerts focus"
      from={DESKTOP_AUDIO_BEATS.sfx.focusAlerts}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>

    <Sequence
      name="SFX — Website scene"
      from={DESKTOP_AUDIO_BEATS.sfx.websiteScene}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.12} />
    </Sequence>
    <Sequence
      name="SFX — Reachable"
      from={DESKTOP_AUDIO_BEATS.sfx.websiteReachable}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.sfx.notificationDurationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/sfx/soft-notification.mp3")}
        volume={0.16}
      />
    </Sequence>
    <Sequence
      name="SFX — Homepage checked"
      from={DESKTOP_AUDIO_BEATS.sfx.checkHomepage}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Linked pages checked"
      from={DESKTOP_AUDIO_BEATS.sfx.checkLinks}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Performance recorded"
      from={DESKTOP_AUDIO_BEATS.sfx.checkPerformance}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — History kept"
      from={DESKTOP_AUDIO_BEATS.sfx.checkHistory}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Inspection scope"
      from={DESKTOP_AUDIO_BEATS.sfx.inspectionScope}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Signal tick 1"
      from={DESKTOP_AUDIO_BEATS.sfx.signalOne}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.08} />
    </Sequence>
    <Sequence
      name="SFX — Signal tick 2"
      from={DESKTOP_AUDIO_BEATS.sfx.signalTwo}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.08} />
    </Sequence>
    <Sequence
      name="SFX — Signal tick 3"
      from={DESKTOP_AUDIO_BEATS.sfx.signalThree}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.08} />
    </Sequence>
    <Sequence
      name="SFX — Link scope"
      from={DESKTOP_AUDIO_BEATS.sfx.linkScope}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>

    <Sequence
      name="SFX — YouTube scene"
      from={DESKTOP_AUDIO_BEATS.sfx.youtubeScene}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.12} />
    </Sequence>
    <Sequence
      name="SFX — Channel connected"
      from={DESKTOP_AUDIO_BEATS.sfx.youtubeConnected}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.sfx.notificationDurationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/sfx/soft-notification.mp3")}
        volume={0.13}
      />
    </Sequence>
    <Sequence
      name="SFX — Recent upload"
      from={DESKTOP_AUDIO_BEATS.sfx.upload}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.12} />
    </Sequence>
    <Sequence
      name="SFX — Cadence milestone 1"
      from={DESKTOP_AUDIO_BEATS.sfx.cadenceOne}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.08} />
    </Sequence>
    <Sequence
      name="SFX — Cadence milestone 2"
      from={DESKTOP_AUDIO_BEATS.sfx.cadenceTwo}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.08} />
    </Sequence>
    <Sequence
      name="SFX — Cadence milestone 3"
      from={DESKTOP_AUDIO_BEATS.sfx.cadenceThree}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.08} />
    </Sequence>
    <Sequence
      name="SFX — Cadence milestone 4"
      from={DESKTOP_AUDIO_BEATS.sfx.cadenceFour}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.08} />
    </Sequence>
    <Sequence
      name="SFX — Cadence milestone 5"
      from={DESKTOP_AUDIO_BEATS.sfx.cadenceFive}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.08} />
    </Sequence>
    <Sequence
      name="SFX — Cadence milestone 6"
      from={DESKTOP_AUDIO_BEATS.sfx.cadenceSix}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.08} />
    </Sequence>
    <Sequence
      name="SFX — Cadence milestone 7"
      from={DESKTOP_AUDIO_BEATS.sfx.cadenceSeven}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.08} />
    </Sequence>
    <Sequence
      name="SFX — Views trend"
      from={DESKTOP_AUDIO_BEATS.sfx.viewsTrend}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Follow-up prompt"
      from={DESKTOP_AUDIO_BEATS.sfx.followup}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>

    <Sequence
      name="SFX — Background monitoring"
      from={DESKTOP_AUDIO_BEATS.sfx.monitoringScene}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.12} />
    </Sequence>
    <Sequence
      name="SFX — Voice channel"
      from={DESKTOP_AUDIO_BEATS.sfx.voiceChannel}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Text channel"
      from={DESKTOP_AUDIO_BEATS.sfx.textChannel}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Workday channel"
      from={DESKTOP_AUDIO_BEATS.sfx.workdayChannel}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Priority alert"
      from={DESKTOP_AUDIO_BEATS.sfx.priorityAlert}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.sfx.notificationDurationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/sfx/soft-notification.mp3")}
        volume={0.18}
      />
    </Sequence>
    <Sequence
      name="SFX — Acknowledgment"
      from={DESKTOP_AUDIO_BEATS.sfx.resolution}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.12} />
    </Sequence>

    <Sequence
      name="SFX — Recap scene"
      from={DESKTOP_AUDIO_BEATS.sfx.recapScene}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.12} />
    </Sequence>
    <Sequence
      name="SFX — Recap pillar 1"
      from={DESKTOP_AUDIO_BEATS.sfx.recapOne}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Recap pillar 2"
      from={DESKTOP_AUDIO_BEATS.sfx.recapTwo}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Recap pillar 3"
      from={DESKTOP_AUDIO_BEATS.sfx.recapThree}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Recap pillar 4"
      from={DESKTOP_AUDIO_BEATS.sfx.recapFour}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.uiDurationInFrames}
      layout="none"
    >
      <Audio src={staticFile("audio/desktop/sfx/ui-pop.mp3")} volume={0.1} />
    </Sequence>
    <Sequence
      name="SFX — Orbital J reveal"
      from={DESKTOP_AUDIO_BEATS.sfx.endCard}
      durationInFrames={DESKTOP_AUDIO_BEATS.sfx.logoRevealDurationInFrames}
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/sfx/logo-reveal.mp3")}
        volume={0.2}
      />
    </Sequence>
    <Sequence
      name="SFX — Closing CTA"
      from={DESKTOP_AUDIO_BEATS.sfx.cta}
      durationInFrames={
        DESKTOP_AUDIO_BEATS.sfx.notificationDurationInFrames
      }
      layout="none"
    >
      <Audio
        src={staticFile("audio/desktop/sfx/soft-notification.mp3")}
        volume={0.14}
      />
    </Sequence>
  </>
);
