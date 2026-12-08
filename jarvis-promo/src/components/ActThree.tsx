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

export const ActThree: React.FC<{ readonly durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  return (
    <ActStage durationInFrames={durationInFrames}>
      <SceneBackdrop />
      <SceneHeading
        eyebrow={ACT_COPY.youtube.eyebrow}
        headline={ACT_COPY.youtube.headline}
        subheading={ACT_COPY.youtube.subheading}
      />

      <Reveal
        fromFrame={70}
        style={{
          position: "absolute",
          top: 680,
          left: 78,
          right: 78,
        }}
      >
        <Surface
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: 27,
          }}
        >
          <div
            style={{
              display: "grid",
              placeItems: "center",
              width: 66,
              height: 66,
              flex: "0 0 66px",
              borderRadius: 21,
              background: "rgba(255, 66, 66, 0.13)",
              color: "#ff6666",
              fontSize: 28,
            }}
          >
            ▶
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                color: THEME.foreground,
                fontSize: 23,
                fontWeight: 700,
              }}
            >
              {ACT_COPY.youtube.channel}
            </div>
            <div
              style={{
                marginTop: 6,
                color: THEME.muted,
                fontFamily: THEME.mono,
                fontSize: 14,
                letterSpacing: 0.8,
              }}
            >
              PUBLIC RSS · SAMPLE REPORT · NO API KEY
            </div>
          </div>
          <div
            style={{
              padding: "10px 13px",
              borderRadius: 999,
              background: THEME.tealDim,
              color: THEME.teal,
              fontFamily: THEME.mono,
              fontSize: 13,
              letterSpacing: 0.5,
            }}
          >
            CONNECTED
          </div>
        </Surface>
      </Reveal>

      <Reveal
        fromFrame={320}
        style={{
          position: "absolute",
          top: 872,
          left: 78,
          right: 78,
        }}
      >
        <Surface strong style={{ padding: 31 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Eyebrow>RECENT UPLOAD</Eyebrow>
            <span
              style={{
                color: THEME.muted,
                fontFamily: THEME.mono,
                fontSize: 14,
              }}
            >
              3 DAYS AGO
            </span>
          </div>
          <div
            style={{
              marginTop: 19,
              color: THEME.foreground,
              fontSize: 27,
              fontWeight: 650,
              lineHeight: 1.28,
            }}
          >
            {ACT_COPY.youtube.recentUpload}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginTop: 22,
              paddingTop: 19,
              borderTop: `1px solid ${THEME.panelBorder}`,
            }}
          >
            <StatusDot color={THEME.gold} />
            <span style={{ color: THEME.muted, fontSize: 17 }}>
              Upload found in the channel’s recent feed.
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 10,
              marginTop: 16,
            }}
          >
            <span
              style={{
                color: THEME.gold,
                fontSize: 25,
                fontWeight: 700,
              }}
            >
              {ACT_COPY.youtube.publicViews}
            </span>
            <span
              style={{
                color: THEME.muted,
                fontFamily: THEME.mono,
                fontSize: 13,
                letterSpacing: 0.5,
              }}
            >
              PUBLIC VIEWS · SAMPLE
            </span>
          </div>
        </Surface>
      </Reveal>

      <Reveal
        fromFrame={650}
        style={{
          position: "absolute",
          top: 1220,
          left: 78,
          right: 78,
        }}
      >
        <Surface style={{ padding: 31 }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div>
              <Eyebrow>PUBLISHING CADENCE</Eyebrow>
              <div
                style={{
                  marginTop: 13,
                  color: THEME.foreground,
                  fontSize: 25,
                  fontWeight: 700,
                }}
              >
                {ACT_COPY.youtube.cadence}
              </div>
            </div>
            <div
              style={{
                color: THEME.muted,
                fontFamily: THEME.mono,
                fontSize: 13,
                lineHeight: 1.6,
                textAlign: "right",
              }}
            >
              ESTIMATE
              <br />
              FROM RECENT VIDEOS
            </div>
          </div>
          <div
            style={{
              position: "relative",
              height: 68,
              marginTop: 24,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 32,
                left: 20,
                right: 20,
                height: 2,
                background:
                  "linear-gradient(90deg, rgba(255,194,71,0.2), rgba(255,194,71,0.78), rgba(255,194,71,0.2))",
              }}
            />
            {[32, 138, 244, 350, 456, 562, 668, 774].map((left, index) => (
              <div
                key={index}
                style={{
                  position: "absolute",
                  top: 20,
                  left,
                  width: 25,
                  height: 25,
                  border: "3px solid #0e1118",
                  borderRadius: "50%",
                  background: THEME.gold,
                  opacity: interpolate(
                    frame,
                    [690 + index * 15, 720 + index * 15],
                    [0.28, 1],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    },
                  ),
                  boxShadow: "0 0 20px rgba(255, 194, 71, 0.36)",
                }}
              />
            ))}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              color: THEME.muted,
              fontFamily: THEME.mono,
              fontSize: 13,
              letterSpacing: 0.5,
            }}
          >
            <span>OLDER</span>
            <span>RECENT</span>
          </div>
        </Surface>
      </Reveal>

      <Reveal
        fromFrame={990}
        style={{
          position: "absolute",
          top: 1570,
          left: 78,
          right: 78,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 15,
            padding: "20px 24px",
            border: `1px solid ${THEME.panelBorder}`,
            borderRadius: 23,
            background: "rgba(255, 255, 255, 0.035)",
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ color: THEME.foreground, fontSize: 18, fontWeight: 650 }}>
              Views over time
            </div>
            <div style={{ marginTop: 5, color: THEME.muted, fontSize: 15 }}>
              Trends appear as saved snapshots build history.
            </div>
          </div>
          <div
            style={{
              width: 170,
              height: 56,
              borderBottom: `2px solid ${THEME.gold}`,
              clipPath: "polygon(0 76%, 23% 60%, 42% 68%, 62% 35%, 82% 45%, 100% 12%, 100% 100%, 0 100%)",
              background:
                "linear-gradient(180deg, rgba(255, 194, 71, 0.24), rgba(255, 194, 71, 0.015))",
              opacity: interpolate(frame, [1030, 1120], [0.1, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          />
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
        03 / 05
      </div>
    </ActStage>
  );
};
