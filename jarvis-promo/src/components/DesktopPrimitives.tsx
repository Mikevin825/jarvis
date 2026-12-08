import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { OrbitalJMark, StatusDot } from "./PromoPrimitives";
import { THEME } from "../theme";

const DRIFT_X = [0, 14, -8, 12, -5, 10, -13, 7] as const;
const DRIFT_Y = [0, -8, 12, -5, 10, -12, 6, 0] as const;

export const DesktopBackdrop: React.FC<{
  readonly durationInFrames: number;
}> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const driftFrames = Array.from(
    { length: Math.ceil(durationInFrames / 60) + 1 },
    (_, index) => Math.min(index * 60, durationInFrames),
  );
  const driftX = driftFrames.map((_, index) => DRIFT_X[index % DRIFT_X.length]);
  const driftY = driftFrames.map((_, index) => DRIFT_Y[index % DRIFT_Y.length]);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background:
          "radial-gradient(ellipse at 12% 8%, rgba(45, 212, 168, 0.06), transparent 34%), linear-gradient(135deg, #0a0a12 0%, #080a11 52%, #100e12 100%)",
      }}
    >
      <AbsoluteFill
        style={{
          opacity: 0.16,
          backgroundImage:
            "radial-gradient(rgba(230, 237, 243, 0.28) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -320,
          right: -210,
          width: 900,
          height: 760,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255, 194, 71, 0.14), rgba(255, 194, 71, 0.035) 44%, transparent 72%)",
          filter: "blur(42px)",
          translate: `${interpolate(frame, driftFrames, driftX, {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px ${interpolate(frame, driftFrames, driftY, {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -420,
          left: -250,
          width: 920,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(45, 212, 168, 0.10), rgba(45, 212, 168, 0.025) 46%, transparent 72%)",
          filter: "blur(48px)",
          translate: `${interpolate(frame, driftFrames, driftY, {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px ${interpolate(frame, driftFrames, driftX, {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px`,
        }}
      />
    </AbsoluteFill>
  );
};

export const DesktopActFrame: React.FC<{
  readonly durationInFrames: number;
  readonly children: React.ReactNode;
  readonly fadeOut?: boolean;
}> = ({ durationInFrames, children, fadeOut = true }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 18, durationInFrames - 18, durationInFrames],
    [0, 1, 1, fadeOut ? 0 : 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ opacity }}>
      <DesktopBackdrop durationInFrames={durationInFrames} />
      {children}
    </AbsoluteFill>
  );
};

export const DesktopReveal: React.FC<{
  readonly fromFrame: number;
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
  readonly distance?: number;
  readonly direction?: "up" | "left" | "right";
}> = ({
  fromFrame,
  children,
  style,
  distance = 22,
  direction = "up",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - fromFrame),
    fps,
    config: { damping: 17, stiffness: 135, mass: 0.85 },
  });
  const offset = interpolate(enter, [0, 1], [distance, 0]);

  return (
    <div
      style={{
        opacity: interpolate(frame, [fromFrame, fromFrame + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate:
          direction === "left"
            ? `${offset}px 0px`
            : direction === "right"
              ? `${-offset}px 0px`
              : `0px ${offset}px`,
        scale: interpolate(enter, [0, 1], [0.975, 1]),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const PulseDot: React.FC<{
  readonly durationInFrames: number;
  readonly color?: string;
  readonly size?: number;
}> = ({ durationInFrames, color = THEME.teal, size = 10 }) => {
  const frame = useCurrentFrame();
  const frames = Array.from(
    { length: Math.ceil(durationInFrames / 15) + 1 },
    (_, index) => Math.min(index * 15, durationInFrames),
  );
  const opacityValues = frames.map((_, index) =>
    index % 2 === 0 ? 0.58 : 1,
  );
  const opacity = interpolate(frame, frames, opacityValues, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StatusDot color={color} size={size} style={{ opacity }} />
  );
};

export const CyclingFocus: React.FC<{
  readonly durationInFrames: number;
  readonly firstFrame: number;
  readonly period: number;
  readonly children: React.ReactNode;
}> = ({ durationInFrames, firstFrame, period, children }) => {
  const frame = useCurrentFrame();
  const starts = Array.from(
    {
      length: Math.max(
        1,
        Math.ceil((durationInFrames - firstFrame) / period),
      ),
    },
    (_, index) => firstFrame + index * period,
  );
  const input = starts.flatMap((start) => [
    start,
    start + 12,
    start + 48,
    start + 64,
  ]);
  const output = starts.flatMap(() => [0, 0.9, 0.9, 0]);
  const focus = interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          border: "1px solid rgba(255, 194, 71, 0.8)",
          borderRadius: 22,
          boxShadow: "0 0 32px rgba(255, 194, 71, 0.22)",
          opacity: focus,
          pointerEvents: "none",
        }}
      />
      {children}
    </div>
  );
};

export const DesktopCard: React.FC<{
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
  readonly padding?: number;
}> = ({ children, style, padding = 28 }) => (
  <div
    style={{
      position: "relative",
      boxSizing: "border-box",
      overflow: "hidden",
      border: `1px solid ${THEME.panelBorder}`,
      borderRadius: 26,
      background:
        "linear-gradient(145deg, rgba(27, 30, 42, 0.96), rgba(15, 18, 27, 0.94))",
      boxShadow:
        "0 22px 64px rgba(0, 0, 0, 0.28), 0 1px 0 rgba(255, 255, 255, 0.035) inset",
      padding,
      ...style,
    }}
  >
    {children}
  </div>
);

export const DesktopEyebrow: React.FC<{
  readonly children: React.ReactNode;
  readonly color?: string;
}> = ({ children, color = THEME.gold }) => (
  <div
    style={{
      color,
      fontFamily: THEME.mono,
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: 1.7,
      lineHeight: 1.35,
      textTransform: "uppercase",
    }}
  >
    {children}
  </div>
);

export const DesktopLeftColumn: React.FC<{
  readonly act: string;
  readonly index: string;
  readonly badge?: string;
  readonly headline: string;
  readonly subheading: string;
  readonly children?: React.ReactNode;
}> = ({ act, index, badge, headline, subheading, children }) => (
  <div
    style={{
      position: "absolute",
      top: 78,
      bottom: 76,
      left: 96,
      width: 640,
      display: "flex",
      flexDirection: "column",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        height: 32,
      }}
    >
      <DesktopEyebrow>{index} / 05</DesktopEyebrow>
      <span
        style={{
          width: 1,
          height: 18,
          background: THEME.panelBorder,
        }}
      />
      <span
        style={{
          color: THEME.muted,
          fontFamily: THEME.mono,
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: 0.9,
        }}
      >
        {act}
      </span>
    </div>
    {badge ? (
      <DesktopReveal
        fromFrame={0}
        style={{ marginTop: 58, alignSelf: "flex-start" }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "9px 16px",
            border: "1px solid rgba(255, 194, 71, 0.34)",
            borderRadius: 999,
            background: THEME.goldDim,
            color: THEME.gold,
            boxShadow: "0 10px 30px rgba(255, 194, 71, 0.08)",
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 0.2,
          }}
        >
          {badge}
        </div>
      </DesktopReveal>
    ) : null}
    <h1
      style={{
        whiteSpace: "pre-line",
        margin: badge ? "20px 0 0" : "105px 0 0",
        color: THEME.foreground,
        fontSize: 65,
        fontWeight: 730,
        letterSpacing: -2.7,
        lineHeight: 1.07,
      }}
    >
      {headline}
    </h1>
    <p
      style={{
        margin: "24px 0 0",
        maxWidth: 610,
        color: THEME.muted,
        fontSize: 22,
        lineHeight: 1.48,
      }}
    >
      {subheading}
    </p>
    <div style={{ marginTop: 42 }}>{children}</div>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 11,
        marginTop: "auto",
        paddingTop: 20,
        color: THEME.dim,
        fontFamily: THEME.mono,
        fontSize: 12,
        letterSpacing: 1,
      }}
    >
      <PulseDot durationInFrames={1050} color={THEME.gold} size={7} />
      JARVIS · BUILT AROUND YOUR WORKDAY
    </div>
  </div>
);

export const DesktopRightStage: React.FC<{
  readonly durationInFrames: number;
  readonly children: React.ReactNode;
}> = ({ durationInFrames, children }) => {
  const frame = useCurrentFrame();
  const parallaxFrames = Array.from(
    { length: Math.ceil(durationInFrames / 36) + 1 },
    (_, index) => Math.min(index * 36, durationInFrames),
  );
  const parallaxOffsets = parallaxFrames.map(
    (_, index) => [0, -4, 3, -2, 4, -3, 1, 0][index % 8],
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 78,
        bottom: 76,
        left: 810,
        right: 96,
        translate: `0px ${interpolate(
          frame,
          parallaxFrames,
          parallaxOffsets,
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        )}px`,
      }}
    >
      {children}
    </div>
  );
};

export const OrbitalDesktopMark: React.FC<{
  readonly frame: number;
  readonly size?: number;
}> = ({ frame, size = 280 }) => (
  <div
    style={{
      display: "grid",
      placeItems: "center",
      width: size + 72,
      height: size + 72,
      borderRadius: "50%",
      background:
        "radial-gradient(circle, rgba(255, 194, 71, 0.12), rgba(45, 212, 168, 0.055) 43%, transparent 72%)",
      boxShadow:
        "0 0 110px rgba(255, 194, 71, 0.10), 0 0 90px rgba(45, 212, 168, 0.05)",
      scale: interpolate(
        frame,
        [0, 60, 120, 180, 240, 299],
        [0.98, 1.015, 0.99, 1.02, 0.99, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      ),
      rotate: interpolate(
        frame,
        [0, 75, 150, 225, 299],
        ["0deg", "8deg", "-6deg", "5deg", "0deg"],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      ),
    }}
  >
    <OrbitalJMark size={size} />
  </div>
);
