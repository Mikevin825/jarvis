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

const REPORT_AREAS = [
  { title: "Website", detail: "Uptime + linked pages", color: THEME.teal },
  { title: "YouTube", detail: "Uploads + cadence", color: THEME.gold },
  { title: "Alerts", detail: "Only when something changes", color: "#b69cff" },
] as const;
const WAVE_HEIGHTS = [15, 24, 38, 21, 31, 45, 18, 35, 25, 42] as const;
const DESKTOP_ACTS_DURATION = DESKTOP_ACTS.hook.durationInFrames;

export const DesktopActOne: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <DesktopActFrame durationInFrames={DESKTOP_ACTS_DURATION}>
      <DesktopLeftColumn
        index="01"
        act={DESKTOP_COPY.hook.act}
        badge="• Jarvis AI"
        headline={DESKTOP_COPY.hook.headline}
        subheading={DESKTOP_COPY.hook.subheading}
      >
        <DesktopReveal fromFrame={18} direction="left">
          <CyclingFocus
            durationInFrames={DESKTOP_ACTS_DURATION}
            firstFrame={230}
            period={DESKTOP_BEATS.hook.focusPeriod}
          >
            <DesktopCard
              style={{
                minHeight: 208,
                borderColor: "rgba(255, 194, 71, 0.23)",
                background:
                  "linear-gradient(145deg, rgba(255, 194, 71, 0.085), rgba(17, 20, 29, 0.94) 62%)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <DesktopEyebrow>YOUR REQUEST</DesktopEyebrow>
                <PulseDot durationInFrames={DESKTOP_ACTS_DURATION} color={THEME.gold} />
              </div>
              <div
                style={{
                  marginTop: 21,
                  color: THEME.foreground,
                  fontSize: 22,
                  fontWeight: 560,
                  lineHeight: 1.42,
                }}
              >
                “{DESKTOP_COPY.hook.prompt}”
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  marginTop: 18,
                  color: THEME.muted,
                  fontFamily: THEME.mono,
                  fontSize: 12,
                  letterSpacing: 0.8,
                }}
              >
                PHONE SPEECH · ON DEVICE
              </div>
            </DesktopCard>
          </CyclingFocus>
        </DesktopReveal>
        <DesktopReveal
          fromFrame={410}
          direction="left"
          style={{ marginTop: 18 }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "15px 3px",
              borderBottom: `1px solid ${THEME.panelBorder}`,
              color: THEME.muted,
              fontFamily: THEME.mono,
              fontSize: 12,
              letterSpacing: 0.7,
            }}
          >
            <span>VOICE → TEXT → SHARED ASSISTANT</span>
            <span style={{ color: THEME.gold }}>01 / 05</span>
          </div>
        </DesktopReveal>
      </DesktopLeftColumn>

      <DesktopRightStage durationInFrames={DESKTOP_ACTS_DURATION}>
        <DesktopReveal
          fromFrame={DESKTOP_BEATS.hook.voiceCard}
          direction="right"
          style={{
            opacity: interpolate(
              frame,
              [DESKTOP_BEATS.hook.voiceCard, 75, 298, 335],
              [0, 1, 1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            ),
          }}
        >
          <DesktopCard
            style={{
              height: 282,
              borderColor: "rgba(255, 194, 71, 0.24)",
              background:
                "linear-gradient(135deg, rgba(255, 194, 71, 0.085), rgba(22, 25, 35, 0.96) 55%)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: 42,
                    height: 42,
                    borderRadius: 15,
                    background: THEME.goldDim,
                    color: THEME.gold,
                    fontSize: 19,
                  }}
                >
                  ◖
                </span>
                <DesktopEyebrow>VOICE NOTE</DesktopEyebrow>
              </div>
              <span
                style={{
                  color: THEME.muted,
                  fontFamily: THEME.mono,
                  fontSize: 12,
                  letterSpacing: 1.1,
                }}
              >
                PRIVATE ON DEVICE
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 17,
                marginTop: 16,
              }}
            >
              <div
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 44,
                  height: 44,
                  flex: "0 0 44px",
                  borderRadius: "50%",
                  background: THEME.gold,
                  color: "#1a1206",
                  fontSize: 18,
                }}
              >
                ▶
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flex: 1,
                  height: 52,
                  gap: 5,
                }}
              >
                {Array.from({ length: 34 }, (_, index) => {
                  const wave = interpolate(
                    frame,
                    [
                      65, 85, 105, 125, 145, 165, 185, 205, 225, 245,
                      265, 285, 305, 325, 345, 365,
                    ],
                    [
                      0.2, 0.9, 0.3, 0.8, 0.25, 1, 0.35, 0.82,
                      0.2, 0.92, 0.32, 0.72, 0.24, 1, 0.36, 0.84,
                    ],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                  );
                  const height = interpolate(
                    wave,
                    [0, 1],
                    [8, WAVE_HEIGHTS[index % WAVE_HEIGHTS.length]],
                  );
                  const barProgress = interpolate(
                    frame,
                    [65, 190],
                    [0, 1],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                  );

                  return (
                    <span
                      key={index}
                      style={{
                        width: 6,
                        height,
                        borderRadius: 999,
                        background: THEME.gold,
                        opacity: interpolate(
                          barProgress,
                          [index / 34 - 0.03, index / 34 + 0.03],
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
                  fontSize: 13,
                }}
              >
                0:04
              </span>
            </div>
            <div
              style={{
                marginTop: 15,
                height: 4,
                overflow: "hidden",
                borderRadius: 999,
                background: "rgba(255, 255, 255, 0.08)",
              }}
            >
              <div
                style={{
                  width: `${interpolate(frame, [65, 205], [0, 100], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: THEME.gold,
                }}
              />
            </div>
            <div
              style={{
                marginTop: 14,
                opacity: interpolate(
                  frame,
                  [
                    DESKTOP_BEATS.hook.caption,
                    DESKTOP_BEATS.hook.caption + 18,
                    320,
                    342,
                  ],
                  [0, 1, 1, 0],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                ),
              }}
            >
              <div
                style={{
                  color: THEME.muted,
                  fontFamily: THEME.mono,
                  fontSize: 11,
                  letterSpacing: 1,
                }}
              >
                LIVE CAPTION
              </div>
              <div
                style={{
                  marginTop: 5,
                  color: THEME.foreground,
                  fontSize: 19,
                  lineHeight: 1.35,
                }}
              >
                {DESKTOP_COPY.hook.prompt}
              </div>
            </div>
          </DesktopCard>
        </DesktopReveal>

        <div
          style={{
            position: "absolute",
            top: 300,
            right: 24,
            opacity: interpolate(frame, [245, 265, 345, 365], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DesktopCard
            padding={15}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 9,
              width: 116,
              height: 48,
              borderRadius: 24,
            }}
          >
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: THEME.gold,
                  boxShadow: "0 0 15px rgba(255, 194, 71, 0.62)",
                  translate: `0px ${interpolate(
                    frame,
                    [250, 258, 266, 274, 282, 290, 298, 306, 314, 322],
                    index === 0
                      ? [0, -6, 0, 0, -3, 0, 0, -6, 0, 0]
                      : index === 1
                        ? [0, -3, 0, 0, -6, 0, 0, -3, 0, 0]
                        : [0, -2, 0, 0, -5, 0, 0, -2, 0, 0],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                  )}px`,
                }}
              />
            ))}
          </DesktopCard>
        </div>

        <DesktopReveal
          fromFrame={DESKTOP_BEATS.hook.report}
          direction="right"
          style={{
            position: "absolute",
            top: 355,
            left: 0,
            right: 0,
          }}
        >
          <DesktopCard style={{ height: 474, padding: 30 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: 21,
                borderBottom: `1px solid ${THEME.panelBorder}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
                <span
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: 42,
                    height: 42,
                    borderRadius: 15,
                    background:
                      "radial-gradient(circle at 35% 30%, #fff0bd, #ffc247 55%, #8b4e21)",
                    color: "#1a1206",
                    fontWeight: 800,
                  }}
                >
                  J
                </span>
                <div>
                  <div
                    style={{
                      color: THEME.foreground,
                      fontSize: 19,
                      fontWeight: 700,
                    }}
                  >
                    Jarvis
                  </div>
                  <DesktopEyebrow>BUSINESS STATUS REPORT</DesktopEyebrow>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  color: THEME.teal,
                  fontFamily: THEME.mono,
                  fontSize: 12,
                  letterSpacing: 0.7,
                }}
              >
                <PulseDot durationInFrames={DESKTOP_ACTS_DURATION} />
                READY
              </div>
            </div>

            <div
              style={{
                marginTop: 22,
                color: THEME.muted,
                fontSize: 16,
              }}
            >
              One request. A clear read on what needs attention.
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 14,
                marginTop: 20,
              }}
            >
              {REPORT_AREAS.map((area, index) => (
                <DesktopReveal
                  key={area.title}
                  fromFrame={DESKTOP_BEATS.hook.report + index * 36}
                >
                  <CyclingFocus
                    durationInFrames={DESKTOP_ACTS_DURATION}
                    firstFrame={410 + index * 55}
                    period={DESKTOP_BEATS.hook.focusPeriod}
                  >
                    <div
                      style={{
                        minHeight: 170,
                        padding: 20,
                        border: `1px solid ${THEME.panelBorder}`,
                        borderRadius: 21,
                        background: "rgba(255, 255, 255, 0.025)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <PulseDot
                          durationInFrames={DESKTOP_ACTS_DURATION}
                          color={area.color}
                        />
                        <span
                          style={{
                            color: THEME.dim,
                            fontFamily: THEME.mono,
                            fontSize: 11,
                          }}
                        >
                          0{index + 1}
                        </span>
                      </div>
                      <div
                        style={{
                          marginTop: 27,
                          color: THEME.foreground,
                          fontSize: 20,
                          fontWeight: 700,
                        }}
                      >
                        {area.title}
                      </div>
                      <div
                        style={{
                          marginTop: 7,
                          color: THEME.muted,
                          fontSize: 14,
                          lineHeight: 1.4,
                        }}
                      >
                        {area.detail}
                      </div>
                      <div
                        style={{
                          marginTop: 14,
                          color: area.color,
                          fontFamily: THEME.mono,
                          fontSize: 11,
                          letterSpacing: 0.6,
                        }}
                      >
                        INCLUDED
                      </div>
                    </div>
                  </CyclingFocus>
                </DesktopReveal>
              ))}
            </div>
          </DesktopCard>
        </DesktopReveal>
      </DesktopRightStage>
    </DesktopActFrame>
  );
};
