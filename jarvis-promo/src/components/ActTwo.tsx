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

export const ActTwo: React.FC<{ readonly durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const offsets = [110, 340, 570, 800];

  return (
    <ActStage durationInFrames={durationInFrames}>
      <SceneBackdrop />
      <SceneHeading
        eyebrow={ACT_COPY.website.eyebrow}
        headline={ACT_COPY.website.headline}
        subheading={ACT_COPY.website.subheading}
      />

      <Reveal
        fromFrame={65}
        style={{
          position: "absolute",
          top: 685,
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
              paddingBottom: 25,
              borderBottom: `1px solid ${THEME.panelBorder}`,
            }}
          >
            <div
              style={{
                display: "grid",
                placeItems: "center",
                width: 50,
                height: 50,
                borderRadius: 16,
                background: THEME.goldDim,
                color: THEME.gold,
                fontSize: 24,
              }}
            >
              ◉
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: THEME.foreground, fontSize: 24, fontWeight: 700 }}>
                {ACT_COPY.website.target}
              </div>
              <div
                style={{
                  marginTop: 5,
                  color: THEME.muted,
                  fontFamily: THEME.mono,
                  fontSize: 14,
                  letterSpacing: 0.5,
                }}
              >
                WEBSITE HEALTH · SAMPLE REPORT
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "10px 14px",
                borderRadius: 999,
                background: THEME.tealDim,
                color: THEME.teal,
                fontFamily: THEME.mono,
                fontSize: 14,
                letterSpacing: 0.5,
              }}
            >
              <StatusDot />
              REACHABLE
            </div>
          </div>

          <div style={{ paddingTop: 14 }}>
            {ACT_COPY.website.checks.map((check, index) => (
              <Reveal
                key={check.label}
                fromFrame={offsets[index]}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  minHeight: 88,
                  borderBottom:
                    index === ACT_COPY.website.checks.length - 1
                      ? "none"
                      : `1px solid ${THEME.panelBorder}`,
                }}
              >
                <div
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: 38,
                    height: 38,
                    flex: "0 0 38px",
                    borderRadius: "50%",
                    background: THEME.tealDim,
                    color: THEME.teal,
                    fontSize: 17,
                    fontWeight: 700,
                  }}
                >
                  ✓
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      color: THEME.foreground,
                      fontSize: 21,
                      fontWeight: 650,
                    }}
                  >
                    {check.label}
                  </div>
                  <div
                    style={{
                      marginTop: 5,
                      color: THEME.muted,
                      fontSize: 16,
                    }}
                  >
                    {check.detail}
                  </div>
                </div>
                <div
                  style={{
                    color: THEME.teal,
                    fontFamily: THEME.mono,
                    fontSize: 13,
                    letterSpacing: 0.5,
                  }}
                >
                  DONE
                </div>
              </Reveal>
            ))}
          </div>
        </Surface>
      </Reveal>

      <Reveal
        fromFrame={1010}
        style={{
          position: "absolute",
          top: 1275,
          left: 78,
          right: 78,
        }}
      >
        <Surface
          style={{
            display: "flex",
            alignItems: "center",
            gap: 27,
            padding: 30,
          }}
        >
          <div style={{ flex: 1 }}>
            <Eyebrow>ACTUAL SIGNALS</Eyebrow>
            <div
              style={{
                marginTop: 14,
                color: THEME.foreground,
                fontSize: 24,
                fontWeight: 650,
                lineHeight: 1.3,
              }}
            >
              More than “site is up.”
            </div>
            <div
              style={{
                marginTop: 9,
                color: THEME.muted,
                fontSize: 17,
                lineHeight: 1.45,
              }}
            >
              Track response time, page size and SSL expiry across saved checks.
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 9,
              width: 235,
              height: 112,
              padding: 16,
              borderRadius: 20,
              background: "rgba(255, 255, 255, 0.035)",
            }}
          >
            {[46, 70, 56, 89, 64, 99, 78, 105].map((height, index) => (
              <div
                key={index}
                style={{
                  width: 16,
                  height: `${interpolate(
                    frame,
                    [1080 + index * 14, 1110 + index * 14],
                    [height * 0.18, height],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    },
                  )}px`,
                  minHeight: 8,
                  borderRadius: 999,
                  background:
                    index === 5
                      ? THEME.gold
                      : "linear-gradient(180deg, rgba(45, 212, 168, 0.82), rgba(45, 212, 168, 0.22))",
                }}
              />
            ))}
          </div>
        </Surface>
      </Reveal>

      <Reveal
        fromFrame={1450}
        style={{
          position: "absolute",
          top: 1575,
          left: 82,
          right: 82,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 13,
            color: THEME.muted,
            fontSize: 17,
            lineHeight: 1.4,
          }}
        >
          <StatusDot color={THEME.gold} />
          Only linked pages are probed — no blind crawl of arbitrary URLs.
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
        02 / 05
      </div>
    </ActStage>
  );
};
