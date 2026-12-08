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

const BAR_HEIGHTS = [35, 54, 43, 74, 58, 88, 68, 96, 78, 105] as const;
const ACT_DURATION = DESKTOP_ACTS.website.durationInFrames;

export const DesktopActTwo: React.FC = () => {
  const frame = useCurrentFrame();
  const chartProgress = interpolate(frame, [DESKTOP_BEATS.website.chart, 900], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <DesktopActFrame durationInFrames={ACT_DURATION}>
      <DesktopLeftColumn
        index="02"
        act={DESKTOP_COPY.website.act}
        headline={DESKTOP_COPY.website.headline}
        subheading={DESKTOP_COPY.website.subheading}
      >
        <DesktopReveal fromFrame={DESKTOP_BEATS.website.target} direction="left">
          <DesktopCard
            style={{
              padding: 23,
              borderColor: "rgba(45, 212, 168, 0.26)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <DesktopEyebrow color={THEME.teal}>MONITORED SITE</DesktopEyebrow>
              <PulseDot durationInFrames={ACT_DURATION} color={THEME.teal} />
            </div>
            <div
              style={{
                marginTop: 16,
                color: THEME.foreground,
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {DESKTOP_COPY.website.target}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                marginTop: 16,
                color: THEME.teal,
                fontFamily: THEME.mono,
                fontSize: 12,
                letterSpacing: 0.8,
              }}
            >
              <PulseDot durationInFrames={ACT_DURATION} color={THEME.teal} size={8} />
              REACHABLE
              <span style={{ marginLeft: "auto", color: THEME.muted }}>
                SAMPLE STATUS
              </span>
            </div>
          </DesktopCard>
        </DesktopReveal>

        <DesktopReveal
          fromFrame={520}
          direction="left"
          style={{ marginTop: 22 }}
        >
          <DesktopCard
            padding={22}
            style={{ background: "rgba(255,255,255,0.025)" }}
          >
            <DesktopEyebrow>INSPECTION SCOPE</DesktopEyebrow>
            <div
              style={{
                marginTop: 12,
                color: THEME.foreground,
                fontSize: 19,
                fontWeight: 650,
              }}
            >
              Only linked pages are probed.
            </div>
            <div
              style={{
                marginTop: 8,
                color: THEME.muted,
                fontSize: 15,
                lineHeight: 1.45,
              }}
            >
              No blind crawl of arbitrary URLs.
            </div>
            <div
              style={{
                marginTop: 17,
                display: "flex",
                gap: 8,
                fontFamily: THEME.mono,
                fontSize: 11,
              }}
            >
              {["/pricing", "/contact", "/about"].map((path, index) => (
                <CyclingFocus
                  key={path}
                  durationInFrames={ACT_DURATION}
                  firstFrame={650 + index * 36}
                  period={180}
                >
                  <span
                    style={{
                      display: "block",
                      padding: "8px 10px",
                      borderRadius: 10,
                      background: "rgba(255, 255, 255, 0.05)",
                      color: THEME.muted,
                    }}
                  >
                    {path}
                  </span>
                </CyclingFocus>
              ))}
            </div>
          </DesktopCard>
        </DesktopReveal>

        <DesktopReveal
          fromFrame={770}
          direction="left"
          style={{ marginTop: 22 }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: THEME.muted,
              fontFamily: THEME.mono,
              fontSize: 12,
              letterSpacing: 0.7,
            }}
          >
            <PulseDot durationInFrames={ACT_DURATION} color={THEME.gold} size={8} />
            CHECKING EACH TARGET SEPARATELY
          </div>
        </DesktopReveal>
      </DesktopLeftColumn>

      <DesktopRightStage durationInFrames={ACT_DURATION}>
        <DesktopReveal
          fromFrame={DESKTOP_BEATS.website.target}
          direction="right"
        >
          <DesktopCard
            padding={22}
            style={{
              height: 139,
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                display: "grid",
                placeItems: "center",
                width: 52,
                height: 52,
                flex: "0 0 52px",
                borderRadius: 17,
                background: THEME.goldDim,
                color: THEME.gold,
                fontSize: 24,
              }}
            >
              ◉
            </div>
            <div style={{ flex: 1 }}>
              <DesktopEyebrow>WEBSITE HEALTH · SAMPLE REPORT</DesktopEyebrow>
              <div
                style={{
                  marginTop: 8,
                  color: THEME.foreground,
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                {DESKTOP_COPY.website.target}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "11px 15px",
                borderRadius: 999,
                background: THEME.tealDim,
                color: THEME.teal,
                fontFamily: THEME.mono,
                fontSize: 12,
                letterSpacing: 0.6,
              }}
            >
              <PulseDot durationInFrames={ACT_DURATION} color={THEME.teal} />
              REACHABLE
            </div>
          </DesktopCard>
        </DesktopReveal>

        <DesktopCard
          style={{
            position: "absolute",
            top: 164,
            left: 0,
            right: 0,
            height: 362,
            padding: "20px 27px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 15,
              borderBottom: `1px solid ${THEME.panelBorder}`,
            }}
          >
            <DesktopEyebrow>STEP-BY-STEP HEALTH CHECK</DesktopEyebrow>
            <span
              style={{
                color: THEME.muted,
                fontFamily: THEME.mono,
                fontSize: 11,
              }}
            >
            LIVE SCAN
            </span>
          </div>
          <div>
            {DESKTOP_COPY.website.checks.map((check, index) => (
              <DesktopReveal
                key={check.label}
                fromFrame={DESKTOP_BEATS.website.checks[index]}
                direction="right"
                style={{ height: 70 }}
              >
                <CyclingFocus
                  durationInFrames={ACT_DURATION}
                  firstFrame={DESKTOP_BEATS.website.checks[index] + 35}
                  period={235}
                >
                  <div
                    style={{
                      height: 69,
                      display: "flex",
                      alignItems: "center",
                      gap: 15,
                      borderBottom:
                        index < DESKTOP_COPY.website.checks.length - 1
                          ? `1px solid ${THEME.panelBorder}`
                          : "none",
                    }}
                  >
                    <div
                      style={{
                        display: "grid",
                        placeItems: "center",
                        width: 34,
                        height: 34,
                        flex: "0 0 34px",
                        borderRadius: "50%",
                        background: THEME.tealDim,
                        color: THEME.teal,
                        fontSize: 15,
                        fontWeight: 700,
                      }}
                    >
                      ✓
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          color: THEME.foreground,
                          fontSize: 17,
                          fontWeight: 650,
                        }}
                      >
                        {check.label}
                      </div>
                      <div
                        style={{
                          marginTop: 3,
                          color: THEME.muted,
                          fontSize: 13,
                        }}
                      >
                        {check.detail}
                      </div>
                    </div>
                    <span
                      style={{
                        color: THEME.teal,
                        fontFamily: THEME.mono,
                        fontSize: 10,
                        letterSpacing: 0.7,
                      }}
                    >
                      CHECKED
                    </span>
                  </div>
                </CyclingFocus>
              </DesktopReveal>
            ))}
          </div>
        </DesktopCard>

        <DesktopReveal
          fromFrame={DESKTOP_BEATS.website.chart}
          direction="right"
          style={{
            position: "absolute",
            top: 552,
            left: 0,
            width: 586,
          }}
        >
          <DesktopCard style={{ height: 292, padding: 23 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div>
                <DesktopEyebrow>ACTUAL SIGNALS</DesktopEyebrow>
                <div
                  style={{
                    marginTop: 6,
                    color: THEME.muted,
                    fontSize: 13,
                  }}
                >
                  Response time · sample history
                </div>
              </div>
              <div
                style={{
                  color: THEME.gold,
                  fontFamily: THEME.mono,
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                284 ms
              </div>
            </div>
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 9,
                height: 145,
                marginTop: 20,
                padding: "0 5px 17px",
                borderBottom: `1px solid ${THEME.panelBorder}`,
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
                backgroundSize: "100% 36px",
              }}
            >
              {BAR_HEIGHTS.map((height, index) => {
                const revealAt = DESKTOP_BEATS.website.chart + index * 28;
                const barHeight = interpolate(
                  frame,
                  [revealAt, revealAt + 72],
                  [4, height],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                );

                return (
                  <span
                    key={index}
                    style={{
                      flex: 1,
                      height: barHeight,
                      borderRadius: "7px 7px 2px 2px",
                      background:
                        index === 7
                          ? THEME.gold
                          : "linear-gradient(180deg, rgba(45,212,168,0.88), rgba(45,212,168,0.2))",
                    }}
                  />
                );
              })}
              <div
                style={{
                  position: "absolute",
                  top: 25,
                  bottom: 17,
                  left: `${chartProgress * 100}%`,
                  width: 2,
                  background: "rgba(255, 194, 71, 0.58)",
                  boxShadow: "0 0 12px rgba(255, 194, 71, 0.5)",
                  opacity: interpolate(
                    frame,
                    [DESKTOP_BEATS.website.chart, 650, 830, 900],
                    [0, 1, 1, 0.4],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                  ),
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 8,
                color: THEME.dim,
                fontFamily: THEME.mono,
                fontSize: 10,
              }}
            >
              <span>OLDER CHECKS</span>
              <span>RECENT</span>
            </div>
          </DesktopCard>
        </DesktopReveal>

        <DesktopReveal
          fromFrame={DESKTOP_BEATS.website.links}
          direction="right"
          style={{
            position: "absolute",
            top: 552,
            right: 0,
            width: 390,
          }}
        >
          <DesktopCard
            style={{
              height: 292,
              borderColor: "rgba(255, 194, 71, 0.22)",
              padding: 23,
            }}
          >
            <DesktopEyebrow>LINK SCOPE</DesktopEyebrow>
            <div
              style={{
                marginTop: 8,
                color: THEME.foreground,
                fontSize: 17,
                fontWeight: 650,
              }}
            >
              Linked pages only
            </div>
            <div style={{ marginTop: 15 }}>
              {["/pricing", "/contact", "/about"].map((path, index) => (
                <CyclingFocus
                  key={path}
                  durationInFrames={ACT_DURATION}
                  firstFrame={DESKTOP_BEATS.website.links + index * 28}
                  period={210}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      height: 45,
                      borderBottom:
                        index < 2 ? `1px solid ${THEME.panelBorder}` : "none",
                      color: THEME.muted,
                      fontFamily: THEME.mono,
                      fontSize: 12,
                    }}
                  >
                    {path}
                    <span style={{ color: THEME.teal }}>LINKED</span>
                  </div>
                </CyclingFocus>
              ))}
            </div>
            <div
              style={{
                marginTop: 13,
                color: THEME.gold,
                fontFamily: THEME.mono,
                fontSize: 10,
                letterSpacing: 0.5,
              }}
            >
              UP TO 8 RELEVANT PATHS
            </div>
          </DesktopCard>
        </DesktopReveal>
      </DesktopRightStage>
    </DesktopActFrame>
  );
};
