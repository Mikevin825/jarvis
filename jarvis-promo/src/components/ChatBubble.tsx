import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type ChatBubbleProps = {
  readonly fromFrame: number;
  readonly exitFrame?: number;
  readonly align: "left" | "right";
  readonly variant: "user" | "typing" | "assistant";
  readonly width: number;
  readonly damping?: number;
  readonly stiffness?: number;
  readonly accent: string;
  readonly accentDim: string;
  readonly foreground: string;
  readonly panel: string;
  readonly panelBorder: string;
  readonly position: React.CSSProperties;
  readonly children: React.ReactNode;
};

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  fromFrame,
  exitFrame,
  align,
  variant,
  width,
  damping = 12,
  stiffness = 180,
  accent,
  accentDim,
  foreground,
  panel,
  panelBorder,
  position,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - fromFrame),
    fps,
    config: { damping, stiffness, mass: 0.8 },
  });
  const exitScale =
    exitFrame === undefined
      ? 1
      : interpolate(frame, [exitFrame, exitFrame + 6], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const exitOpacity =
    exitFrame === undefined
      ? 1
      : interpolate(frame, [exitFrame, exitFrame + 6], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  return (
    <div
      style={{
        position: "absolute",
        zIndex: variant === "assistant" ? 5 : 3,
        width,
        maxWidth: "calc(100% - 164px)",
        padding: variant === "typing" ? "20px 24px" : 32,
        borderRadius: variant === "typing" ? 999 : 28,
        border: `1px solid ${
          variant === "user" || variant === "typing"
            ? `${accent}55`
            : panelBorder
        }`,
        background:
          variant === "typing"
            ? `linear-gradient(135deg, ${accentDim}, ${panel})`
            : variant === "user"
            ? `linear-gradient(135deg, ${accentDim}, rgba(31, 26, 19, 0.94))`
            : panel,
        boxShadow:
          variant === "typing"
            ? "0 18px 48px rgba(0, 0, 0, 0.26), 0 0 24px rgba(255, 194, 71, 0.08)"
            : variant === "user"
            ? "0 28px 80px rgba(0, 0, 0, 0.26), 0 0 44px rgba(255, 194, 71, 0.06)"
            : "0 36px 110px rgba(0, 0, 0, 0.38), 0 1px 0 rgba(255, 255, 255, 0.04) inset",
        color: foreground,
        boxSizing: "border-box",
        transformOrigin: align === "right" ? "bottom right" : "bottom left",
        scale: enter * exitScale,
        translate: `0px ${interpolate(enter, [0, 1], [48, 0])}px`,
        opacity:
          interpolate(frame, [fromFrame, fromFrame + 7], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }) * exitOpacity,
        ...position,
      }}
    >
      {children}
    </div>
  );
};
