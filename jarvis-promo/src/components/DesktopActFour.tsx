import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  DESKTOP_ACTS,
  DESKTOP_BEATS,
  DESKTOP_COPY,
} from "../desktopPromoTimeline";
import { THEME } from "../theme";
import {
  CyclingFocus,
  DesktopActFrame,
  DesktopCard,
  DesktopEyebrow,
  DesktopLeftColumn,
  DesktopReveal,
  DesktopRightStage,
  PulseDot,
} from "./DesktopPrimitives";

const CHANNEL_MARKS = ["◖", "⌕", "◷"] as const;
const ACT_DURATION = DESKTOP_ACTS.alerts.durationInFrames;

export const DesktopActFour: React.FC = () => {
  const frame = useCurrentFrame();
  const scanProgress = interpolate(
    frame,
    [0, 130, 260, 390, 520, 650, 780, 900],
    [0, 18, 38, 58, 76, 91, 100, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const alertOpacity = interpolate(
    frame,
    [250, 278, 570, 610],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <DesktopActFrame durationInFrames={ACT_DURATION}>
      <DesktopLeftColumn
        index="04"
        act={DESKTOP_COPY.alerts.act}
        headline={DESKTOP_COPY.alerts.headline}
        subheading={DESKTOP_COPY.alerts.subheading}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {DESKTOP_COPY.alerts.channels.map((channel, index) => (
            <DesktopReveal
              key={channel}
              fromFrame={36 + index * 75}
              direction="left"
            >
              <CyclingFocus
                durationInFrames={ACT_DURATION}
                firstFrame={115 + index * 52}
                period={192}
              >
                <DesktopCard
                  padding={15}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    borderRadius: 19,
                    minHeight: 58,
                    background: "rgba(255,255,255,0.035)",
                  }}
                >
                  <span
                    style={{
                      display: "grid",
                      placeItems: "center",
                      width: 32,
                      height: 32,
                      borderRadius: 12,
                      background:
                        index === 2 ? THEME.goldDim : THEME.tealDim,
                      color: index === 2 ? THEME.gold : THEME.teal,
                      fontSize: 17,
                    }}
                  >
                    {CHANNEL_MARKS[index]}
                  </span>
                  <span
                    style={{
                      flex: 1,
                      color: THEME.foreground,
                      fontFamily: THEME.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: 0.8,
                    }}
                  >
                    {channel}
                  </span>
                  <PulseDot
                    durationInFrames={ACT_DURATION}
                    color={index === 2 ? THEME.gold : THEME.teal}
                    size={8}
                  />
                </DesktopCard>
              </CyclingFocus>
            </DesktopReveal>
          ))}
        </div>
        <DesktopReveal
          fromFrame={DESKTOP_BEATS.alerts.capabilities}
          direction="left"
          style={{ marginTop: 21 }}
        >
          <div
            style={{
              color: THEME.muted,
              fontFamily: THEME.mono,
              fontSize: 11,
              letterSpacing: 0.6,
              lineHeight: 1.8,
            }}
          >
            QUIET BY DEFAULT
            <br />
            CONFIGURED TARGETS · SEPARATELY TRACKED
          </div>
        </DesktopReveal>
      </DesktopLeftColumn>

      <DesktopRightStage durationInFrames={ACT_DURATION}>
        <DesktopReveal
          fromFrame={DESKTOP_BEATS.alerts.scan}
          direction="right"
          style={{
            opacity: interpolate(frame, [0, 18, 230, 270], [0, 1, 1, 0.18], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DesktopCard
            padding={22}
            style={{
              height: 158,
              borderColor: "rgba(45, 212, 168, 0.22)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <DesktopEyebrow color={THEME.teal}>PRESENCE CHECK</DesktopEyebrow>
                <div
                  style={{
                    marginTop: 7,
                    color: THEME.foreground,
                    fontSize: 18,
                    fontWeight: 650,
                  }}
                >
                  Watching configured surfaces
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  color: THEME.teal,
                  fontFamily: THEME.mono,
                  fontSize: 11,
                  letterSpacing: 0.7,
                }}
              >
                <PulseDot durationInFrames={ACT_DURATION} color={THEME.teal} />
                ACTIVE
              </div>
            </div>
            <div
              style={{
                height: 5,
                marginTop: 19,
                overflow: "hidden",
                borderRadius: 999,
                background: "rgba(255,255,255,0.08)",
              }}
            >
              <div
                style={{
                  width: `${scanProgress}%`,
                  height: "100%",
                  borderRadius: 999,
                  background:
                    "linear-gradient(90deg, rgba(45,212,168,0.35), #2dd4a8)",
                  boxShadow: "0 0 16px rgba(45, 212, 168, 0.5)",
                }}
              />
            </div>
          </DesktopCard>
        </DesktopReveal>

        <DesktopReveal
          fromFrame={DESKTOP_BEATS.alerts.alert}
          direction="right"
          style={{
            position: "absolute",
            top: 190,
            left: 0,
            right: 0,
            opacity: alertOpacity,
          }}
        >
          <DesktopCard
            style={{
              minHeight: 347,
              padding: 28,
              borderColor: "rgba(255, 119, 120, 0.32)",
              boxShadow:
                "0 26px 72px rgba(0,0,0,0.34), 0 0 40px rgba(255,119,120,0.08)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <span
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 45,
                  height: 45,
                  borderRadius: 15,
                  background: THEME.redDim,
                  color: THEME.red,
                  fontSize: 22,
                  fontWeight: 750,
                }}
              >
                !
              </span>
              <div style={{ flex: 1 }}>
                <DesktopEyebrow color={THEME.red}>PRIORITY ALERT · SAMPLE</DesktopEyebrow>
                <div
                  style={{
                    marginTop: 6,
                    color: THEME.foreground,
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  Site needs a look
                </div>
              </div>
              <span
                style={{
                  padding: "8px 11px",
                  borderRadius: 999,
                  background: THEME.redDim,
                  color: THEME.red,
                  fontFamily: THEME.mono,
                  fontSize: 10,
                }}
              >
                WEBSITE
              </span>
            </div>
            <div
              style={{
                marginTop: 22,
                padding: "24px 23px",
                border: `1px solid ${THEME.panelBorder}`,
                borderRadius: 20,
                background: "rgba(255,255,255,0.03)",
              }}
            >
              <div
                style={{
                  color: THEME.foreground,
                  fontSize: 22,
                  lineHeight: 1.4,
                }}
              >
                “{DESKTOP_COPY.alerts.alert}”
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginTop: 15,
                  color: THEME.muted,
                  fontFamily: THEME.mono,
                  fontSize: 11,
                  letterSpacing: 0.5,
                }}
              >
                <PulseDot durationInFrames={ACT_DURATION} color={THEME.red} size={8} />
                CHANGE SINCE THE LAST CHECK
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 19,
                color: THEME.gold,
                fontSize: 15,
                fontWeight: 650,
              }}
            >
              Review site status
              <span style={{ fontSize: 20 }}>↗</span>
            </div>
          </DesktopCard>
        </DesktopReveal>

        <DesktopReveal
          fromFrame={DESKTOP_BEATS.alerts.acknowledge}
          direction="right"
          style={{
            position: "absolute",
            top: 574,
            left: 0,
            right: 0,
          }}
        >
          <CyclingFocus
            durationInFrames={ACT_DURATION}
            firstFrame={DESKTOP_BEATS.alerts.acknowledge + 40}
            period={185}
          >
            <DesktopCard
              padding={22}
              style={{
                minHeight: 112,
                display: "flex",
                alignItems: "center",
                gap: 16,
                borderColor: "rgba(45, 212, 168, 0.25)",
              }}
            >
              <span
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 42,
                  height: 42,
                  borderRadius: 15,
                  background: THEME.tealDim,
                  color: THEME.teal,
                  fontSize: 19,
                }}
              >
                ✓
              </span>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    color: THEME.foreground,
                    fontSize: 19,
                    fontWeight: 700,
                  }}
                >
                  {DESKTOP_COPY.alerts.acknowledged}
                </div>
                <div
                  style={{
                    marginTop: 5,
                    color: THEME.muted,
                    fontSize: 13,
                  }}
                >
                  Healthy checks stay quiet; only meaningful changes surface.
                </div>
              </div>
              <span
                style={{
                  color: THEME.teal,
                  fontFamily: THEME.mono,
                  fontSize: 10,
                }}
              >
                ACKNOWLEDGED
              </span>
            </DesktopCard>
          </CyclingFocus>
        </DesktopReveal>

        <DesktopReveal
          fromFrame={DESKTOP_BEATS.alerts.capabilities}
          direction="right"
          style={{
            position: "absolute",
            top: 724,
            left: 0,
            right: 0,
          }}
        >
          <DesktopCard
            padding={17}
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 14,
              borderRadius: 20,
              background: "rgba(255,255,255,0.025)",
            }}
          >
            {["SITE DOWN", "NEW VIDEO", "BROKEN PAGE", "CHANNEL QUIET"].map(
              (label, index) => (
                <CyclingFocus
                  key={label}
                  durationInFrames={ACT_DURATION}
                  firstFrame={DESKTOP_BEATS.alerts.capabilities + index * 32}
                  period={170}
                >
                  <span
                    style={{
                      color: index === 0 ? THEME.red : THEME.muted,
                      fontFamily: THEME.mono,
                      fontSize: 10,
                      letterSpacing: 0.45,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {label}
                  </span>
                </CyclingFocus>
              ),
            )}
          </DesktopCard>
        </DesktopReveal>
      </DesktopRightStage>
    </DesktopActFrame>
  );
};
