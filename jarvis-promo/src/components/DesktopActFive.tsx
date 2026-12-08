import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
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
  DesktopReveal,
  OrbitalDesktopMark,
  PulseDot,
} from "./DesktopPrimitives";

const RECAP_START = 0;
const END_CARD_START = DESKTOP_BEATS.recap.endCard;

export const DesktopActFive: React.FC = () => (
  <DesktopActFrame
    durationInFrames={DESKTOP_ACTS.recap.durationInFrames}
    fadeOut={false}
  >
    <Sequence name="Four-pillar recap" from={RECAP_START} durationInFrames={450}>
      <DesktopRecap />
    </Sequence>
    <Sequence name="Orbital J end card" from={END_CARD_START} durationInFrames={300}>
      <DesktopEndCard />
    </Sequence>
  </DesktopActFrame>
);

const DesktopRecap: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [410, 440, 450], [1, 0.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity }}>
      <div
        style={{
          position: "absolute",
          top: 62,
          left: 96,
          right: 96,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <div>
          <DesktopEyebrow>05 / 05 · ONE SHARED ASSISTANT</DesktopEyebrow>
          <h1
            style={{
              margin: "15px 0 0",
              color: THEME.foreground,
              fontSize: 55,
              fontWeight: 730,
              letterSpacing: -2.2,
              lineHeight: 1.08,
            }}
          >
            {DESKTOP_COPY.recap.headline}
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            paddingBottom: 8,
            color: THEME.muted,
            fontFamily: THEME.mono,
            fontSize: 11,
            letterSpacing: 0.8,
          }}
        >
          <PulseDot
            durationInFrames={450}
            color={THEME.gold}
            size={8}
          />
          FOUR PILLARS
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 220,
          left: 96,
          right: 96,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 22,
        }}
      >
        {DESKTOP_COPY.recap.cards.map((card, index) => {
          const startFrame = DESKTOP_BEATS.recap.cards[index];

          return (
            <DesktopReveal
              key={card.title}
              fromFrame={startFrame}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <CyclingFocus
                durationInFrames={450}
                firstFrame={startFrame + 25}
                period={192}
              >
                <DesktopCard
                  style={{
                    height: 282,
                    padding: "30px 32px",
                    borderRadius: 28,
                    borderColor: "rgba(255, 194, 71, 0.16)",
                    background:
                      "linear-gradient(145deg, rgba(28, 31, 43, 0.96), rgba(15, 18, 27, 0.96))",
                    scale: interpolate(
                      frame,
                      [
                        startFrame,
                        startFrame + 16,
                        startFrame + 45,
                        startFrame + 61,
                      ],
                      [0.98, 1.012, 1.012, 1],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                    ),
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        display: "grid",
                        placeItems: "center",
                        width: 42,
                        height: 42,
                        border: "1px solid rgba(255, 194, 71, 0.25)",
                        borderRadius: 15,
                        background: THEME.goldDim,
                        color: THEME.gold,
                        fontFamily: THEME.mono,
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      #{index + 1}
                    </span>
                    <PulseDot
                      durationInFrames={450}
                      color={index === 3 ? THEME.teal : THEME.gold}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 24,
                      color: THEME.foreground,
                      fontSize: 25,
                      fontWeight: 700,
                    }}
                  >
                    {card.title}
                  </div>
                  <div
                    style={{
                      marginTop: 9,
                      color: THEME.muted,
                      fontSize: 17,
                      lineHeight: 1.45,
                      opacity: interpolate(
                        frame,
                        [startFrame + 16, startFrame + 34],
                        [0, 1],
                        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                      ),
                    }}
                  >
                    {card.detail}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      left: 32,
                      right: 32,
                      bottom: 23,
                      height: 3,
                      overflow: "hidden",
                      borderRadius: 999,
                      background: "rgba(255,255,255,0.07)",
                    }}
                  >
                    <div
                      style={{
                        width: `${interpolate(
                          frame,
                          [startFrame, startFrame + 72],
                          [0, 100],
                          {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                          },
                        )}%`,
                        height: "100%",
                        borderRadius: 999,
                        background: THEME.gold,
                        boxShadow: "0 0 15px rgba(255,194,71,0.5)",
                      }}
                    />
                  </div>
                </DesktopCard>
              </CyclingFocus>
            </DesktopReveal>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const DesktopEndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const shimmerFrames = [0, 35, 75, 115, 155, 195, 235, 275, 299];
  const shimmerPositions = [-130, -40, 100, -85, 120, -30, 95, -110, 110];
  const shimmerOpacity = interpolate(
    frame,
    [0, 24, 58, 82, 116, 140, 174, 198, 232, 256, 280, 299],
    [0.15, 0.6, 0.12, 0.62, 0.16, 0.58, 0.12, 0.62, 0.15, 0.58, 0.12, 0.6],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(frame, [0, 15, 30], [0, 1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            display: "flex",
            alignItems: "center",
            gap: 56,
            width: 1250,
            translate: "-50% -50%",
          }}
        >
          <DesktopReveal fromFrame={0} distance={0}>
            <OrbitalDesktopMark frame={frame} size={270} />
          </DesktopReveal>
          <div style={{ flex: 1 }}>
            <DesktopReveal fromFrame={12} direction="right">
              <div
                style={{
                  color: THEME.gold,
                  fontFamily: THEME.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 2,
                }}
              >
                YOUR ASSISTANT, IN REACH
              </div>
              <div
                style={{
                  marginTop: 13,
                  color: THEME.foreground,
                  fontSize: 96,
                  fontWeight: 740,
                  letterSpacing: -5.2,
                  lineHeight: 0.98,
                }}
              >
                {DESKTOP_COPY.recap.brand}
              </div>
            </DesktopReveal>
            <DesktopReveal fromFrame={32} direction="right">
              <div
                style={{
                  marginTop: 22,
                  color: THEME.muted,
                  fontSize: 24,
                  lineHeight: 1.45,
                }}
              >
                {DESKTOP_COPY.recap.tagline}
              </div>
            </DesktopReveal>
            <DesktopReveal fromFrame={54} direction="right">
              <div
                style={{
                  position: "relative",
                  display: "inline-flex",
                  alignItems: "center",
                  overflow: "hidden",
                  gap: 16,
                  marginTop: 34,
                  padding: "19px 27px",
                  border: "1px solid rgba(255, 194, 71, 0.52)",
                  borderRadius: 999,
                  background: THEME.gold,
                  color: "#1a1206",
                  boxShadow:
                    "0 0 35px rgba(255, 194, 71, 0.22), 0 16px 42px rgba(0,0,0,0.24)",
                  fontSize: 18,
                  fontWeight: 750,
                  letterSpacing: 0.1,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: -18,
                    bottom: -18,
                    left: `${interpolate(
                      frame,
                      shimmerFrames,
                      shimmerPositions,
                      {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      },
                    )}%`,
                    width: 100,
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.42), transparent)",
                    opacity: shimmerOpacity,
                    translate: `${interpolate(
                      frame,
                      [0, 60, 120, 180, 240, 299],
                      [-80, 14, -25, 30, -10, 25],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                    )}px 0px`,
                  }}
                />
                <span style={{ position: "relative" }}>
                  {DESKTOP_COPY.recap.cta}
                </span>
                <PulseDot
                  durationInFrames={300}
                  color="#1a1206"
                  size={7}
                />
              </div>
            </DesktopReveal>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
