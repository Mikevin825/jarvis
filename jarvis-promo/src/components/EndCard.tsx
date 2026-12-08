import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type EndCardProps = {
  readonly fromFrame: number;
  readonly tagline: string;
  readonly cta: string;
  readonly accent: string;
  readonly teal: string;
  readonly foreground: string;
  readonly muted: string;
  readonly panelBorder: string;
};

export const EndCard: React.FC<EndCardProps> = ({
  fromFrame,
  tagline,
  cta,
  accent,
  teal,
  foreground,
  muted,
  panelBorder,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - fromFrame),
    fps,
    config: { damping: 13, stiffness: 150, mass: 0.85 },
  });
  const opacity = interpolate(frame, [fromFrame, fromFrame + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        opacity,
        scale: enter,
        translate: `0px ${interpolate(enter, [0, 1], [70, 0])}px`,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 680,
          height: 680,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255, 194, 71, 0.12) 0%, rgba(45, 212, 168, 0.07) 34%, transparent 70%)",
          filter: "blur(18px)",
        }}
      />
      <svg
        width="210"
        height="210"
        viewBox="0 0 210 210"
        role="img"
        aria-label="Jarvis orb mark"
        style={{
          overflow: "visible",
          marginBottom: 42,
          filter: "drop-shadow(0 0 35px rgba(255, 194, 71, 0.3))",
        }}
      >
        <defs>
          <radialGradient id="jarvis-orb-fill" cx="34%" cy="28%" r="75%">
            <stop offset="0%" stopColor="#ffe08a" />
            <stop offset="48%" stopColor={accent} />
            <stop offset="100%" stopColor="#7a4a1e" />
          </radialGradient>
        </defs>
        <ellipse
          cx="105"
          cy="105"
          rx="96"
          ry="35"
          fill="none"
          stroke={teal}
          strokeOpacity="0.72"
          strokeWidth="2"
          transform="rotate(-28 105 105)"
        />
        <ellipse
          cx="105"
          cy="105"
          rx="83"
          ry="31"
          fill="none"
          stroke={accent}
          strokeOpacity="0.6"
          strokeWidth="1.5"
          transform="rotate(34 105 105)"
        />
        <circle
          cx="105"
          cy="105"
          r="55"
          fill="url(#jarvis-orb-fill)"
          stroke="#ffe8b1"
          strokeOpacity="0.72"
          strokeWidth="2"
        />
        <path
          d="M75 91 91 73l20 7 19-9 12 20-9 23 10 18-21 17-22-9-18 7-14-19 7-22z"
          fill="none"
          stroke="#fff4d6"
          strokeOpacity="0.88"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="m81 92 25 13 27-14M91 73l15 32 5 38m19-57-19 19-23 27m-8-43 31-4 28 11"
          fill="none"
          stroke="#fff7df"
          strokeOpacity="0.58"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <div
        style={{
          color: foreground,
          fontSize: 90,
          fontWeight: 740,
          letterSpacing: -4,
          lineHeight: 1,
        }}
      >
        Jarvis
      </div>
      <div
        style={{
          maxWidth: 760,
          marginTop: 28,
          color: muted,
          fontSize: 26,
          lineHeight: 1.5,
        }}
      >
        {tagline}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          marginTop: 55,
          padding: "23px 34px",
          border: `1px solid ${panelBorder}`,
          borderRadius: 999,
          background: accent,
          color: "#1a1206",
          boxShadow:
            "0 0 32px rgba(255, 194, 71, 0.22), 0 16px 48px rgba(0, 0, 0, 0.28)",
          fontSize: 25,
          fontWeight: 700,
          letterSpacing: 0.1,
        }}
      >
        {cta}
        <span style={{ fontSize: 26 }}>→</span>
      </div>
    </div>
  );
};
