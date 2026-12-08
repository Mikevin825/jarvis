import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ACT_COPY } from "../sceneTimeline";
import { THEME } from "../theme";
import {
  ActStage,
  Eyebrow,
  Reveal,
  SceneBackdrop,
  SceneHeading,
  StatusDot,
  Surface,
} from "./PromoPrimitives";

const CHANNEL_ICONS = ["◖", "⌕", "◷"];

export const ActFour: React.FC<{ readonly durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  return (
    <ActStage durationInFrames={durationInFrames}>
      <SceneBackdrop />
      <SceneHeading
        eyebrow={ACT_COPY.alerts.eyebrow}
        headline={ACT_COPY.alerts.headline}
        subheading={ACT_COPY.alerts.subheading}
      />

      <div
        style={{
          position: "absolute",
          top: 690,
          left: 78,
          right: 78,
          display: "flex",
          gap: 15,
        }}
      >
        {ACT_COPY.alerts.channels.map((channel, index) => (
          <Reveal
            key={channel}
            fromFrame={70 + index * 100}
            style={{ flex: 1 }}
            distance={24}
          >
            <Surface
              style={{
                minHeight: 163,
                padding: "22px 16px",
                textAlign: "center",
                borderColor:
                  index === 2 ? "rgba(255, 194, 71, 0.24)" : THEME.panelBorder,
              }}
            >
              <div
                style={{
                  color: index === 2 ? THEME.gold : THEME.teal,
                  fontSize: 30,
                  lineHeight: 1,
                }}
              >
                {CHANNEL_ICONS[index]}
              </div>
              <div
                style={{
                  marginTop: 17,
                  color: THEME.foreground,
                  fontFamily: THEME.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: 0.6,
                }}
              >
                {channel}
              </div>
            </Surface>
          </Reveal>
        ))}
      </div>

      <Reveal
        fromFrame={420}
        style={{
          position: "absolute",
          top: 930,
          left: 78,
          right: 78,
        }}
      >
        <Surface strong style={{ padding: 33 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                display: "grid",
                placeItems: "center",
                width: 48,
                height: 48,
                borderRadius: 16,
                background: THEME.redDim,
                color: THEME.red,
                fontSize: 22,
              }}
            >
              !
            </div>
            <div style={{ flex: 1 }}>
              <Eyebrow>PRIORITY ALERT</Eyebrow>
              <div
                style={{
                  marginTop: 8,
                  color: THEME.foreground,
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                {ACT_COPY.alerts.alertTitle}
              </div>
            </div>
            <span
              style={{
                padding: "9px 13px",
                borderRadius: 999,
                background: THEME.redDim,
                color: THEME.red,
                fontFamily: THEME.mono,
                fontSize: 13,
              }}
            >
              WEBSITE
            </span>
          </div>
          <div
            style={{
              marginTop: 24,
              padding: 23,
              border: `1px solid ${THEME.panelBorder}`,
              borderRadius: 22,
              background: "rgba(255, 255, 255, 0.035)",
            }}
          >
            <div
              style={{
                color: THEME.foreground,
                fontSize: 21,
                lineHeight: 1.4,
              }}
            >
              {ACT_COPY.alerts.alertBody}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginTop: 19,
                color: THEME.muted,
                fontFamily: THEME.mono,
                fontSize: 13,
                letterSpacing: 0.4,
              }}
            >
              <StatusDot color={THEME.red} />
              CHANGE SINCE THE LAST CHECK
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 22,
              color: THEME.gold,
              fontSize: 17,
              fontWeight: 650,
            }}
          >
            Review status
            <span style={{ fontSize: 24 }}>↗</span>
          </div>
        </Surface>
      </Reveal>

      <Reveal
        fromFrame={880}
        style={{
          position: "absolute",
          top: 1455,
          left: 78,
          right: 78,
        }}
      >
        <Surface
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            padding: "24px 28px",
            borderColor: "rgba(45, 212, 168, 0.2)",
          }}
        >
          <div
            style={{
              display: "grid",
              placeItems: "center",
              width: 44,
              height: 44,
              borderRadius: 15,
              background: THEME.tealDim,
              color: THEME.teal,
              fontSize: 21,
            }}
          >
            ✓
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: THEME.foreground, fontSize: 20, fontWeight: 650 }}>
              {ACT_COPY.alerts.quietTitle}
            </div>
            <div style={{ marginTop: 6, color: THEME.muted, fontSize: 16 }}>
              Healthy checks stay quiet; noteworthy changes are held for you.
            </div>
          </div>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: THEME.teal,
              opacity: interpolate(frame, [920, 955, 990], [0.35, 1, 0.4], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          />
        </Surface>
      </Reveal>

      <Reveal
        fromFrame={1260}
        style={{
          position: "absolute",
          left: 82,
          right: 82,
          bottom: 175,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 13,
            color: THEME.muted,
            fontFamily: THEME.mono,
            fontSize: 14,
            letterSpacing: 0.4,
          }}
        >
          <span style={{ color: THEME.gold }}>CONFIGURED TARGETS</span>
          <span>·</span>
          <span>SEPARATELY TRACKED</span>
          <span>·</span>
          <span>CHANGE-LED</span>
        </div>
      </Reveal>

      <div
        style={{
          position: "absolute",
          right: 82,
          bottom: 93,
          color: THEME.dim,
          fontFamily: THEME.mono,
          fontSize: 14,
          letterSpacing: 1.5,
        }}
      >
        04 / 05
      </div>
    </ActStage>
  );
};
