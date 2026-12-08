import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

type VoiceWaveformProps = {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly accent: string;
  readonly muted: string;
};

export const VoiceWaveform: React.FC<VoiceWaveformProps> = ({
  startFrame,
  endFrame,
  accent,
  muted,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div
        style={{
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 5,
        }}
      >
        {Array.from({ length: 24 }, (_, index) => {
          const pulse = interpolate(
            frame,
            [
              startFrame,
              startFrame + 8,
              startFrame + 16,
              startFrame + 24,
              startFrame + 32,
              startFrame + 40,
              startFrame + 48,
              startFrame + 56,
              endFrame,
            ],
            [0.18, 0.92, 0.28, 0.78, 0.2, 1, 0.24, 0.84, 0.3],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const amplitude = [14, 26, 34, 20, 38, 29][index % 6];
          const height = interpolate(pulse, [0, 1], [9, amplitude]);
          const isPlayed = index / 24 <= progress;

          return (
            <span
              key={index}
              style={{
                display: "block",
                flex: "1 1 0",
                maxWidth: 8,
                height,
                borderRadius: 999,
                background: isPlayed ? accent : `${muted}70`,
                opacity: isPlayed ? 1 : 0.62,
              }}
            />
          );
        })}
      </div>
      <div
        style={{
          height: 4,
          marginTop: 8,
          borderRadius: 999,
          background: `${muted}36`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${accent}88, ${accent})`,
            boxShadow: "0 0 14px rgba(255, 194, 71, 0.55)",
          }}
        />
      </div>
    </div>
  );
};
