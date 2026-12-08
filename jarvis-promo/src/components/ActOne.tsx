import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ACT_COPY } from "../sceneTimeline";
import { THEME } from "../theme";
import {
  ActStage,
  Eyebrow,
  ProgressTrack,
  Reveal,
  SceneBackdrop,
  StatusDot,
  Surface,
} from "./PromoPrimitives";

export const ActOne: React.FC<{ readonly durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  return (
    <ActStage durationInFrames={durationInFrames}>
      <SceneBackdrop />
      <div
        style={{
          position: "absolute",
          top: 150,
          left: 72,
          right: 72,
          textAlign: "center",
        }}
      >
        <Reveal fromFrame={0} distance={20}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "12px 23px",
              border: "1px solid rgba(255, 194, 71, 0.34)",
              borderRadius: 999,
              background: THEME.goldDim,
              color: THEME.gold,
              boxShadow: "0 12px 38px rgba(255, 194, 71, 0.08)",
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: 0.2,
            }}
          >
            {ACT_COPY.opening.badge}
          </div>
        </Reveal>
        <Reveal fromFrame={8} distance={30}>
          <h1
            style={{
              whiteSpace: "pre-line",
              margin: "34px 0 0",
              color: THEME.foreground,
              fontSize: 77,
              fontWeight: 740,
              letterSpacing: -3.4,
              lineHeight: 1.06,
            }}
          >
            {ACT_COPY.opening.headline}
          </h1>
        </Reveal>
        <Reveal fromFrame={24} distance={18}>
          <p
            style={{
              margin: "23px 0 0",
              color: THEME.muted,
              fontFamily: THEME.mono,
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: 2.1,
            }}
          >
            {ACT_COPY.opening.subheading}
          </p>
        </Reveal>
      </div>

      <Reveal
        fromFrame={82}
        style={{
          position: "absolute",
          top: 645,
          left: 78,
          right: 78,
        }}
      >
        <Surface
          style={{
            padding: 30,
            borderColor: "rgba(255, 194, 71, 0.24)",
            background:
              "linear-gradient(135deg, rgba(255, 194, 71, 0.10), rgba(22, 25, 35, 0.94) 56%)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 27,
            }}
          >
            <Eyebrow>VOICE NOTE</Eyebrow>
            <span
              style={{
                color: THEME.muted,
                fontFamily: THEME.mono,
                fontSize: 15,
                letterSpacing: 1.2,
              }}
            >
              PRIVATE ON DEVICE
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                display: "grid",
                placeItems: "center",
                width: 58,
                height: 58,
                flex: "0 0 58px",
                borderRadius: "50%",
                background: THEME.gold,
                color: "#1a1206",
                fontSize: 21,
              }}
            >
              ▶
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 6,
                width: "100%",
                height: 56,
              }}
            >
              {Array.from({ length: 28 }, (_, index) => {
                const heights = [
                  15, 28, 20, 42, 30, 48, 21, 36, 16, 46, 26, 40, 18, 50,
                  24, 39, 18, 46, 28, 42, 19, 34, 15, 44, 27, 38, 17, 30,
                ];
                const beat = interpolate(
                  frame,
                  [96, 116, 136, 156, 176, 196, 216, 236, 256, 276],
                  [0.35, 1, 0.42, 0.9, 0.32, 1, 0.38, 0.92, 0.34, 0.8],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                );
                const barHeight = interpolate(
                  beat,
                  [0, 1],
                  [heights[index] * 0.55, heights[index]],
                );

                return (
                  <span
                    key={index}
                    style={{
                      width: 7,
                      height: barHeight,
                      borderRadius: 999,
                      background: THEME.gold,
                      opacity: interpolate(
                        frame,
                        [105 + index * 5, 116 + index * 5],
                        [0.35, 1],
                        {
                          extrapolateLeft: "clamp",
                          extrapolateRight: "clamp",
                        },
                      ),
                    }}
                  />
                );
              })}
            </div>
            <span
              style={{
                color: THEME.muted,
                fontFamily: THEME.mono,
                fontSize: 18,
              }}
            >
              0:04
            </span>
          </div>
          <div
            style={{
              marginTop: 26,
              paddingTop: 22,
              borderTop: `1px solid ${THEME.panelBorder}`,
              opacity: interpolate(frame, [170, 192], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                marginBottom: 10,
                color: THEME.muted,
                fontFamily: THEME.mono,
                fontSize: 15,
                letterSpacing: 1.3,
                textTransform: "uppercase",
              }}
            >
              You said
            </div>
            <div
              style={{
                color: THEME.foreground,
                fontSize: 27,
                lineHeight: 1.38,
              }}
            >
              {ACT_COPY.opening.voiceNote}
            </div>
          </div>
          <div style={{ marginTop: 23 }}>
            <ProgressTrack frame={frame} start={96} end={276} />
          </div>
        </Surface>
      </Reveal>

      <Reveal
        fromFrame={325}
        style={{
          position: "absolute",
          top: 1086,
          left: 82,
        }}
        distance={15}
      >
        <Surface
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "17px 22px",
            borderRadius: 25,
          }}
        >
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: THEME.gold,
                boxShadow: `0 0 16px ${THEME.gold}88`,
                translate: `0px ${interpolate(
                  frame,
                  [340, 349, 358, 367, 376, 385, 394],
                  index === 1
                    ? [1, -6, 1, 1, -5, 1, 1]
                    : index === 0
                      ? [1, -4, 1, 1, -3, 1, 1]
                      : [1, -3, 1, 1, -6, 1, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                )}px`,
              }}
            />
          ))}
        </Surface>
      </Reveal>

      <Reveal
        fromFrame={420}
        style={{
          position: "absolute",
          top: 1215,
          left: 78,
          right: 78,
        }}
      >
        <Surface
          style={{
            padding: 34,
            borderColor: "rgba(45, 212, 168, 0.24)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 17,
              paddingBottom: 25,
              borderBottom: `1px solid ${THEME.panelBorder}`,
            }}
          >
            <div
              style={{
                display: "grid",
                placeItems: "center",
                width: 48,
                height: 48,
                borderRadius: 16,
                background:
                  "radial-gradient(circle at 35% 30%, #fff0bd, #ffc247 55%, #8b4e21)",
                color: "#1a1206",
                fontSize: 23,
                fontWeight: 800,
                boxShadow: "0 0 24px rgba(255, 194, 71, 0.24)",
              }}
            >
              J
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 23, fontWeight: 700 }}>Jarvis</div>
              <div
                style={{
                  marginTop: 4,
                  color: THEME.muted,
                  fontFamily: THEME.mono,
                  fontSize: 14,
                  letterSpacing: 1.1,
                  textTransform: "uppercase",
                }}
              >
                {ACT_COPY.opening.summaryTitle}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                color: THEME.teal,
                fontFamily: THEME.mono,
                fontSize: 14,
                letterSpacing: 0.7,
              }}
            >
              <StatusDot />
              READY
            </div>
          </div>
          <p
            style={{
              margin: "25px 0 0",
              color: THEME.foreground,
              fontSize: 25,
              lineHeight: 1.45,
            }}
          >
            {ACT_COPY.opening.summaryLine}
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 23,
            }}
          >
            {["Website", "YouTube", "Alerts"].map((item, index) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 13px",
                  borderRadius: 999,
                  background:
                    index === 2 ? THEME.tealDim : "rgba(255, 255, 255, 0.05)",
                  color: index === 2 ? THEME.teal : THEME.muted,
                  fontFamily: THEME.mono,
                  fontSize: 13,
                  letterSpacing: 0.2,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </Surface>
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
        01 / 05
      </div>
    </ActStage>
  );
};
