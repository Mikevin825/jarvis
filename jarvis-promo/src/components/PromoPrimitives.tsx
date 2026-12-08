import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { THEME } from "../theme";

export const SceneBackdrop: React.FC = () => (
  <AbsoluteFill
    style={{
      overflow: "hidden",
      backgroundColor: THEME.background,
      backgroundImage:
        "radial-gradient(ellipse at 18% 18%, rgba(45, 212, 168, 0.08), transparent 34%), radial-gradient(ellipse at 86% 54%, rgba(255, 194, 71, 0.085), transparent 38%), linear-gradient(155deg, #0b0c14 0%, #080a10 48%, #0c0b10 100%)",
      color: THEME.foreground,
      fontFamily: THEME.sans,
    }}
  >
    <AbsoluteFill
      style={{
        opacity: 0.18,
        backgroundImage:
          "radial-gradient(rgba(230, 237, 243, 0.28) 1px, transparent 1px)",
        backgroundSize: "58px 58px",
      }}
    />
  </AbsoluteFill>
);

export const ActStage: React.FC<{
  readonly durationInFrames: number;
  readonly fadeOut?: boolean;
  readonly children: React.ReactNode;
}> = ({ durationInFrames, fadeOut = true, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame),
    fps,
    config: { damping: 22, stiffness: 110, mass: 1.1 },
  });

  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(
          frame,
          [
            0,
            18,
            durationInFrames - 18,
            durationInFrames,
          ],
          [0, 1, 1, fadeOut ? 0 : 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
        translate: `0px ${interpolate(enter, [0, 1], [16, 0])}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Reveal: React.FC<{
  readonly fromFrame: number;
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
  readonly distance?: number;
}> = ({ fromFrame, children, style, distance = 28 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - fromFrame),
    fps,
    config: { damping: 17, stiffness: 145, mass: 0.85 },
  });

  return (
    <div
      style={{
        opacity: interpolate(frame, [fromFrame, fromFrame + 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: `0px ${interpolate(enter, [0, 1], [distance, 0])}px`,
        scale: interpolate(enter, [0, 1], [0.975, 1]),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Eyebrow: React.FC<{ readonly children: React.ReactNode }> = ({
  children,
}) => (
  <div
    style={{
      color: THEME.gold,
      fontFamily: THEME.mono,
      fontSize: 17,
      fontWeight: 700,
      letterSpacing: 2.2,
      lineHeight: 1.3,
      textTransform: "uppercase",
    }}
  >
    {children}
  </div>
);

export const Surface: React.FC<{
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
  readonly strong?: boolean;
}> = ({ children, style, strong = false }) => (
  <div
    style={{
      boxSizing: "border-box",
      border: `1px solid ${THEME.panelBorder}`,
      borderRadius: 28,
      background: strong ? THEME.panelStrong : THEME.panel,
      boxShadow:
        "0 24px 70px rgba(0, 0, 0, 0.26), 0 1px 0 rgba(255, 255, 255, 0.035) inset",
      padding: 32,
      ...style,
    }}
  >
    {children}
  </div>
);

export const SceneHeading: React.FC<{
  readonly eyebrow: string;
  readonly headline: string;
  readonly subheading?: string;
}> = ({ eyebrow, headline, subheading }) => (
  <div
    style={{
      position: "absolute",
      top: 170,
      left: 80,
      right: 80,
    }}
  >
    <Eyebrow>{eyebrow}</Eyebrow>
    <h1
      style={{
        whiteSpace: "pre-line",
        margin: "27px 0 0",
        color: THEME.foreground,
        fontSize: 68,
        fontWeight: 720,
        letterSpacing: -2.8,
        lineHeight: 1.08,
      }}
    >
      {headline}
    </h1>
    {subheading ? (
      <p
        style={{
          maxWidth: 850,
          margin: "22px 0 0",
          color: THEME.muted,
          fontSize: 26,
          lineHeight: 1.45,
        }}
      >
        {subheading}
      </p>
    ) : null}
  </div>
);

export const StatusDot: React.FC<{
  readonly color?: string;
  readonly size?: number;
  readonly style?: React.CSSProperties;
}> = ({ color = THEME.teal, size = 10, style }) => (
  <span
    style={{
      display: "inline-block",
      width: size,
      height: size,
      flex: `0 0 ${size}px`,
      borderRadius: "50%",
      background: color,
      boxShadow: `0 0 16px ${color}88`,
      ...style,
    }}
  />
);

export const OrbitalJMark: React.FC<{ readonly size?: number }> = ({
  size = 260,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 260 260"
    role="img"
    aria-label="Glowing orbital J emblem"
    style={{ overflow: "visible" }}
  >
    <defs>
      <radialGradient id="jarvis-promo-core" cx="34%" cy="28%" r="74%">
        <stop offset="0%" stopColor="#fff0bd" />
        <stop offset="46%" stopColor={THEME.gold} />
        <stop offset="100%" stopColor="#8b4e21" />
      </radialGradient>
    </defs>
    <ellipse
      cx="130"
      cy="130"
      rx="116"
      ry="43"
      fill="none"
      stroke={THEME.teal}
      strokeOpacity="0.62"
      strokeWidth="2"
      transform="rotate(-29 130 130)"
    />
    <ellipse
      cx="130"
      cy="130"
      rx="103"
      ry="37"
      fill="none"
      stroke={THEME.gold}
      strokeOpacity="0.68"
      strokeWidth="2"
      transform="rotate(34 130 130)"
    />
    <ellipse
      cx="130"
      cy="130"
      rx="91"
      ry="31"
      fill="none"
      stroke="#ffe8b1"
      strokeOpacity="0.28"
      strokeWidth="1.5"
      transform="rotate(82 130 130)"
    />
    <circle cx="23" cy="75" r="4" fill="#9cf2dc" />
    <circle cx="223" cy="177" r="4" fill="#ffe8b1" />
    <circle
      cx="130"
      cy="130"
      r="61"
      fill="url(#jarvis-promo-core)"
      stroke="#fff0bd"
      strokeOpacity="0.76"
      strokeWidth="2"
      style={{ filter: "drop-shadow(0 0 34px rgba(255, 194, 71, 0.42))" }}
    />
    <text
      x="130"
      y="151"
      fill="#1a1206"
      fontFamily={THEME.sans}
      fontSize="76"
      fontWeight="760"
      letterSpacing="-5"
      textAnchor="middle"
    >
      J
    </text>
  </svg>
);

export const ProgressTrack: React.FC<{
  readonly frame: number;
  readonly start: number;
  readonly end: number;
}> = ({ frame, start, end }) => (
  <div
    style={{
      height: 6,
      overflow: "hidden",
      borderRadius: 999,
      background: "rgba(255, 255, 255, 0.09)",
    }}
  >
    <div
      style={{
        width: `${interpolate(frame, [start, end], [0, 100], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}%`,
        height: "100%",
        borderRadius: 999,
        background: `linear-gradient(90deg, ${THEME.gold}, ${THEME.goldBright})`,
        boxShadow: "0 0 18px rgba(255, 194, 71, 0.42)",
      }}
    />
  </div>
);
