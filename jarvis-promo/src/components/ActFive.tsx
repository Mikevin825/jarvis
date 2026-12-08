import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ACT_COPY } from "../sceneTimeline";
import { THEME } from "../theme";
import {
  ActStage,
  Eyebrow,
  OrbitalJMark,
  Reveal,
  SceneBackdrop,
  StatusDot,
  Surface,
} from "./PromoPrimitives";

export const ActFive: React.FC<{ readonly durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const recapOpacity = interpolate(frame, [0, 880, 980, 1010], [1, 1, 0, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ActStage durationInFrames={durationInFrames} fadeOut={false}>
      <SceneBackdrop />

      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: recapOpacity,
          translate: `0px ${interpolate(frame, [880, 1010], [0, -34], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 172,
            left: 80,
            right: 80,
          }}
        >
          <Eyebrow>{ACT_COPY.recap.eyebrow}</Eyebrow>
          <h1
            style={{
              whiteSpace: "pre-line",
              margin: "25px 0 0",
              color: THEME.foreground,
              fontSize: 67,
              fontWeight: 730,
              letterSpacing: -2.6,
              lineHeight: 1.08,
            }}
          >
            {ACT_COPY.recap.headline}
          </h1>
        </div>

        <div
          style={{
            position: "absolute",
            top: 555,
            left: 78,
            right: 78,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
          }}
        >
          {ACT_COPY.recap.cards.map((card, index) => (
            <Reveal
              key={card.title}
              fromFrame={110 + index * 125}
              style={{ minHeight: 226 }}
              distance={index % 2 === 0 ? 30 : -30}
            >
              <Surface
                style={{
                  minHeight: 226,
                  padding: 26,
                  borderColor:
                    index === 0
                      ? "rgba(255, 194, 71, 0.24)"
                      : THEME.panelBorder,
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
                      color: THEME.gold,
                      fontFamily: THEME.mono,
                      fontSize: 14,
                      letterSpacing: 1,
                    }}
                  >
                    0{index + 1}
                  </span>
                  <StatusDot color={index === 3 ? THEME.teal : THEME.gold} />
                </div>
                <div
                  style={{
                    marginTop: 30,
                    color: THEME.foreground,
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  {card.title}
                </div>
                <div
                  style={{
                    marginTop: 10,
                    color: THEME.muted,
                    fontSize: 16,
                    lineHeight: 1.45,
                  }}
                >
                  {card.detail}
                </div>
              </Surface>
            </Reveal>
          ))}
        </div>

        <Reveal
          fromFrame={700}
          style={{
            position: "absolute",
            top: 1110,
            left: 78,
            right: 78,
          }}
        >
          <Surface
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 17,
              padding: "22px 27px",
              borderRadius: 22,
            }}
          >
            {[
              "VOICE + TEXT",
              "SHARED BRAIN",
              "TOOLS",
              "HISTORY",
              "ALERTS",
            ].map(
              (label, index) => (
                <React.Fragment key={label}>
                  <span
                    style={{
                      color:
                        index === 0 || index === 1 || index === 4
                          ? THEME.gold
                          : THEME.muted,
                      fontFamily: THEME.mono,
                      fontSize: 13,
                      fontWeight: 650,
                      letterSpacing: 0.7,
                    }}
                  >
                    {label}
                  </span>
                  {index < 4 ? (
                    <span
                      style={{
                        color: THEME.dim,
                        fontSize: 16,
                      }}
                    >
                      →
                    </span>
                  ) : null}
                </React.Fragment>
              ),
            )}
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
          05 / 05
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "70px 80px",
          textAlign: "center",
          opacity: interpolate(frame, [970, 1040, 1060], [0, 1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Reveal fromFrame={1015} distance={20}>
          <div
            style={{
              width: 330,
              height: 330,
              display: "grid",
              placeItems: "center",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(255, 194, 71, 0.12), rgba(45, 212, 168, 0.055) 43%, transparent 72%)",
              boxShadow:
                "0 0 130px rgba(255, 194, 71, 0.08), 0 0 100px rgba(45, 212, 168, 0.05)",
            }}
          >
            <OrbitalJMark size={255} />
          </div>
        </Reveal>
        <Reveal fromFrame={1060} distance={18}>
          <div
            style={{
              marginTop: 25,
              color: THEME.foreground,
              fontSize: 83,
              fontWeight: 740,
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            {ACT_COPY.recap.brand}
          </div>
        </Reveal>
        <Reveal fromFrame={1095} distance={14}>
          <div
            style={{
              maxWidth: 790,
              marginTop: 25,
              color: THEME.muted,
              fontSize: 25,
              lineHeight: 1.5,
            }}
          >
            {ACT_COPY.recap.tagline}
          </div>
        </Reveal>
        <Reveal fromFrame={1140} distance={10}>
          <div
            style={{
              marginTop: 46,
              padding: "22px 31px",
              border: "1px solid rgba(255, 194, 71, 0.42)",
              borderRadius: 999,
              background: THEME.gold,
              color: "#1a1206",
              boxShadow:
                "0 0 38px rgba(255, 194, 71, 0.22), 0 18px 48px rgba(0, 0, 0, 0.25)",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 0.1,
            }}
          >
            {ACT_COPY.recap.cta}
          </div>
        </Reveal>
      </div>
    </ActStage>
  );
};
