import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

type TypingDotsProps = {
  readonly color: string;
  readonly fromFrame: number;
};

export const TypingDots: React.FC<TypingDotsProps> = ({ color, fromFrame }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 12,
        height: 34,
      }}
    >
      {Array.from({ length: 3 }, (_, index) => (
        <span
          key={index}
          style={{
            width: 13,
            height: 13,
            borderRadius: "50%",
            background: color,
            boxShadow: `0 0 18px ${color}66`,
            translate: `0px ${interpolate(
              frame,
              [
                fromFrame,
                fromFrame + 7,
                fromFrame + 14,
                fromFrame + 21,
                fromFrame + 28,
                fromFrame + 35,
                fromFrame + 42,
                fromFrame + 49,
                fromFrame + 56,
              ],
              index === 0
                ? [0, -6, 0, 0, -3, 0, 0, -6, 0]
                : index === 1
                  ? [0, -3, 0, 0, -6, 0, 0, -3, 0]
                  : [0, -2, 0, 0, -5, 0, 0, -2, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            )}px`,
          }}
        />
      ))}
    </div>
  );
};
