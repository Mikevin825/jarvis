import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  DESKTOP_ACTS,
  DESKTOP_BEATS,
  DESKTOP_COPY,
} from "../desktopPromoTimeline";
import { THEME } from "../theme";
import {
  DesktopActFrame,
  DesktopCard,
  DesktopEyebrow,
  DesktopLeftColumn,
  DesktopReveal,
  DesktopRightStage,
  PulseDot,
} from "./DesktopPrimitives";

const CADENCE_DOTS = [35, 177, 319, 461, 603, 745, 887] as const;
const TREND_POINTS = "M 28 142 C 88 136, 105 112, 166 122 S 242 104, 286 112 S 365 70, 422 83 S 496 69, 552 74 S 632 36, 694 48 S 747 26, 778 21";
const ACT_DURATION = DESKTOP_ACTS.youtube.durationInFrames;

export const DesktopActThree: React.FC = () => {
  const frame = useCurrentFrame();
  const chartProgress = interpolate(
    frame,
    [DESKTOP_BEATS.youtube.trend, 835],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const chartOpacity = interpolate(
    frame,
    [DESKTOP_BEATS.youtube.trend, DESKTOP_BEATS.youtube.trend + 22],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <DesktopActFrame durationInFrames={ACT_DURATION}>
      <DesktopLeftColumn
        index="03"
        act={DESKTOP_COPY.youtube.act}
        headline={DESKTOP_COPY.youtube.headline}
        subheading={DESKTOP_COPY.youtube.subheading}
      >
        <DesktopReveal fromFrame={30} direction="left">
          <DesktopCard
            style={{
              borderColor: "rgba(255, 194, 71, 0.22)",
              background:
                "linear-gradient(145deg, rgba(255, 194, 71, 0.07), rgba(17, 20, 29, 0.94) 64%)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <DesktopEyebrow>CHANNEL CONNECTED</DesktopEyebrow>
              <PulseDot durationInFrames={ACT_DURATION} color={THEME.teal} />
            </div>
            <div
              style={{
                marginTop: 16,
                color: THEME.foreground,
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              {DESKTOP_COPY.youtube.channel}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                marginTop: 14,
                color: THEME.teal,
                fontFamily: THEME.mono,
                fontSize: 12,
                letterSpacing: 0.8,
              }}
            >
              <PulseDot durationInFrames={ACT_DURATION} color={THEME.teal} size={8} />
              CONNECTED
              <span style={{ marginLeft: "auto", color: THEME.muted }}>
                PUBLIC RSS · NO API KEY
              </span>
            </div>
          </DesktopCard>
        </DesktopReveal>

        <DesktopReveal
          fromFrame={DESKTOP_BEATS.youtube.followup}
          direction="left"
          style={{ marginTop: 20 }}
        >
          <DesktopCard
            padding={22}
            style={{
              borderColor: "rgba(182, 156, 255, 0.22)",
              background:
                "linear-gradient(145deg, rgba(182, 156, 255, 0.07), rgba(17, 20, 29, 0.94) 62%)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span style={{ color: THEME.gold, fontSize: 18 }}>◖</span>
              <DesktopEyebrow color="#b69cff">ASK JARVIS</DesktopEyebrow>
            </div>
            <div
              style={{
                marginTop: 14,
                color: THEME.foreground,
                fontSize: 19,
                fontWeight: 600,
                lineHeight: 1.4,
              }}
            >
              “{DESKTOP_COPY.youtube.followup}”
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
              }}
            >
              <PulseDot durationInFrames={ACT_DURATION} color="#b69cff" size={7} />
              VOICE OR TEXT FOLLOW-UP
            </div>
          </DesktopCard>
        </DesktopReveal>

        <DesktopReveal
          fromFrame={610}
          direction="left"
          style={{ marginTop: 20 }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              color: THEME.dim,
              fontFamily: THEME.mono,
              fontSize: 11,
              letterSpacing: 0.7,
            }}
          >
            <span>RECENT UPLOADS</span>
            <span style={{ color: THEME.gold }}>01 / 15 FEED ITEMS</span>
          </div>
        </DesktopReveal>
      </DesktopLeftColumn>

      <DesktopRightStage durationInFrames={ACT_DURATION}>
        <DesktopReveal
          fromFrame={DESKTOP_BEATS.youtube.upload}
          direction="right"
        >
          <DesktopCard
            style={{
              height: 204,
              padding: 26,
              borderColor: "rgba(255, 194, 71, 0.22)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: 42,
                    height: 42,
                    borderRadius: 14,
                    background: "rgba(255, 66, 66, 0.13)",
                    color: "#ff6666",
                    fontSize: 18,
                  }}
                >
                  ▶
                </span>
                <DesktopEyebrow>RECENT UPLOAD · SAMPLE</DesktopEyebrow>
              </div>
              <span
                style={{
                  color: THEME.muted,
                  fontFamily: THEME.mono,
                  fontSize: 12,
                }}
              >
                3 DAYS AGO
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
                marginTop: 14,
              }}
            >
              <div
                style={{
                  color: THEME.foreground,
                  fontSize: 23,
                  fontWeight: 700,
                }}
              >
                {DESKTOP_COPY.youtube.upload}
              </div>
              <div style={{ textAlign: "right", flex: "0 0 170px" }}>
                <div
                  style={{
                    color: THEME.gold,
                    fontSize: 25,
                    fontWeight: 750,
                  }}
                >
                  {DESKTOP_COPY.youtube.views}
                </div>
                <div
                  style={{
                    marginTop: 3,
                    color: THEME.muted,
                    fontFamily: THEME.mono,
                    fontSize: 10,
                    letterSpacing: 0.7,
                  }}
                >
                  PUBLIC VIEWS · SAMPLE
                </div>
              </div>
            </div>
          </DesktopCard>
        </DesktopReveal>

        <DesktopReveal
          fromFrame={DESKTOP_BEATS.youtube.cadence}
          direction="right"
          style={{
            position: "absolute",
            top: 228,
            left: 0,
            right: 0,
          }}
        >
          <DesktopCard style={{ height: 224, padding: 24 }}>
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
              }}
            >
              <div>
                <DesktopEyebrow>PUBLISHING CADENCE</DesktopEyebrow>
                <div
                  style={{
                    marginTop: 8,
                    color: THEME.foreground,
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  {DESKTOP_COPY.youtube.cadence}
                </div>
              </div>
              <div
                style={{
                  color: THEME.muted,
                  fontFamily: THEME.mono,
                  fontSize: 10,
                  letterSpacing: 0.4,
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
                height: 74,
                marginTop: 17,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 34,
                  left: 39,
                  right: 39,
                  height: 2,
                  background:
                    "linear-gradient(90deg, rgba(255,194,71,0.18), rgba(255,194,71,0.65), rgba(255,194,71,0.18))",
                }}
              />
              {CADENCE_DOTS.map((left, index) => {
                const dotOpacity = interpolate(
                  frame,
                  [
                    DESKTOP_BEATS.youtube.cadence + index * 75,
                    DESKTOP_BEATS.youtube.cadence + index * 75 + 32,
                  ],
                  [0.2, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                );

                return (
                  <span
                    key={index}
                    style={{
                      position: "absolute",
                      top: 23,
                      left,
                      width: 22,
                      height: 22,
                      border: "3px solid #161923",
                      borderRadius: "50%",
                      background: THEME.gold,
                      opacity: dotOpacity,
                      scale: interpolate(
                        dotOpacity,
                        [0.2, 1],
                        [0.8, 1.12],
                      ),
                      boxShadow: "0 0 17px rgba(255, 194, 71, 0.35)",
                    }}
                  />
                );
              })}
              <div
                style={{
                  position: "absolute",
                  top: 14,
                  left: `${interpolate(
                    frame,
                    [
                      DESKTOP_BEATS.youtube.cadence,
                      430,
                      610,
                      790,
                      970,
                      1040,
                    ],
                    [0, 36, 72, 100, 34, 0],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                  )}%`,
                  width: 2,
                  height: 42,
                  background: "#fff0bd",
                  boxShadow: "0 0 14px rgba(255, 194, 71, 0.75)",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: THEME.dim,
                fontFamily: THEME.mono,
                fontSize: 10,
              }}
            >
              <span>OLDER</span>
              <span>RECENT</span>
            </div>
          </DesktopCard>
        </DesktopReveal>

        <DesktopReveal
          fromFrame={DESKTOP_BEATS.youtube.trend}
          direction="right"
          style={{
            position: "absolute",
            top: 474,
            left: 0,
            right: 0,
          }}
        >
          <DesktopCard style={{ height: 345, padding: 24 }}>
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
              }}
            >
              <div>
                <DesktopEyebrow>VIEWS OVER TIME</DesktopEyebrow>
                <div
                  style={{
                    marginTop: 7,
                    color: THEME.muted,
                    fontSize: 13,
                  }}
                >
                  A trend emerges as saved snapshots build history.
                </div>
              </div>
              <div
                style={{
                  padding: "8px 11px",
                  borderRadius: 999,
                  background: THEME.goldDim,
                  color: THEME.gold,
                  fontFamily: THEME.mono,
                  fontSize: 10,
                  letterSpacing: 0.6,
                }}
              >
                ILLUSTRATIVE
              </div>
            </div>
            <div
              style={{
                position: "relative",
                height: 161,
                marginTop: 14,
                overflow: "hidden",
                borderBottom: `1px solid ${THEME.panelBorder}`,
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
                backgroundSize: "100% 40px",
              }}
            >
              <svg
                viewBox="0 0 800 180"
                preserveAspectRatio="none"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  opacity: chartOpacity,
                }}
              >
                <defs>
                  <linearGradient id="desktop-views-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor={THEME.gold} stopOpacity="0.22" />
                    <stop offset="100%" stopColor={THEME.gold} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d={`${TREND_POINTS} L 778 180 L 28 180 Z`}
                  fill="url(#desktop-views-fill)"
                />
                <path
                  d={TREND_POINTS}
                  fill="none"
                  stroke={THEME.gold}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="820"
                  strokeDashoffset={interpolate(
                    frame,
                    [DESKTOP_BEATS.youtube.trend, 835],
                    [820, 0],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                  )}
                />
              </svg>
              <span
                style={{
                  position: "absolute",
                  top: `${interpolate(
                    chartProgress,
                    [0, 1],
                    [78, 13],
                  )}%`,
                  left: `${chartProgress * 95}%`,
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: THEME.goldBright,
                  boxShadow: "0 0 18px rgba(255, 194, 71, 0.75)",
                  opacity: chartOpacity,
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 11,
                color: THEME.muted,
                fontFamily: THEME.mono,
                fontSize: 10,
                letterSpacing: 0.4,
              }}
            >
              <span>SAVED SNAPSHOTS</span>
              <span>PUBLIC VIEW COUNTS</span>
            </div>
          </DesktopCard>
        </DesktopReveal>
      </DesktopRightStage>
    </DesktopActFrame>
  );
};
