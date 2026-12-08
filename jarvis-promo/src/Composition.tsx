import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ChatBubble } from "./components/ChatBubble";
import { EndCard } from "./components/EndCard";
import { TypingDots } from "./components/TypingDots";
import { VoiceWaveform } from "./components/VoiceWaveform";

export const PROMO_THEME = {
  background: "#05070d",
  mobileBackground: "#0a0a12",
  panel: "rgba(14, 18, 28, 0.82)",
  panelBorder: "rgba(140, 170, 200, 0.18)",
  foreground: "#e6edf3",
  muted: "#8b8b9a",
  accent: "#ffc247",
  accentDim: "rgba(255, 194, 71, 0.14)",
  accentForeground: "#1a1206",
  teal: "#2dd4a8",
  tealDim: "rgba(45, 212, 168, 0.16)",
  sans: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  mono: 'ui-monospace, "SF Mono", "Cascadia Code", Menlo, monospace',
} as const;

export const PROMO_TEXT = {
  badge: "Jarvis AI",
  headline: "A voice-first\npersonal assistant.",
  voicePrompt: "Can you check my website and latest YouTube uploads?",
  responseTitle: "Business status report",
  responsePoints: [
    "Website availability and broken pages checked.",
    "Recent YouTube uploads and publishing cadence reviewed.",
    "Background alerts flag changes when something needs attention.",
  ],
  action: "View status report",
  endTagline: "One assistant. Your voice, text, and workday.",
  cta: "Start a conversation",
} as const;

export type WhatsAppPromoProps = {
  readonly badge: string;
  readonly headline: string;
  readonly voicePrompt: string;
  readonly responseTitle: string;
  readonly responsePoints: string[];
  readonly action: string;
  readonly endTagline: string;
  readonly cta: string;
};

const StatusBullet: React.FC<{
  readonly text: string;
  readonly startFrame: number;
  readonly index: number;
}> = ({ text, startFrame, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.8 },
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 20,
        opacity: interpolate(frame, [startFrame, startFrame + 9], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: `0px ${interpolate(enter, [0, 1], [18, 0])}px`,
      }}
    >
      <span
        style={{
          display: "grid",
          placeItems: "center",
          flex: "0 0 38px",
          width: 38,
          height: 38,
          borderRadius: 19,
          background: PROMO_THEME.tealDim,
          color: PROMO_THEME.teal,
          fontFamily: PROMO_THEME.mono,
          fontSize: 18,
          fontWeight: 700,
        }}
      >
        0{index + 1}
      </span>
      <span
        style={{
          color: PROMO_THEME.foreground,
          fontSize: 29,
          lineHeight: 1.4,
          letterSpacing: -0.5,
        }}
      >
        {text}
      </span>
    </div>
  );
};

export const WhatsAppPromo: React.FC<WhatsAppPromoProps> = ({
  badge = PROMO_TEXT.badge,
  headline = PROMO_TEXT.headline,
  voicePrompt = PROMO_TEXT.voicePrompt,
  responseTitle = PROMO_TEXT.responseTitle,
  responsePoints = [...PROMO_TEXT.responsePoints],
  action = PROMO_TEXT.action,
  endTagline = PROMO_TEXT.endTagline,
  cta = PROMO_TEXT.cta,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headlineSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.8 },
  });
  const outroOpacity = interpolate(frame, [345, 365], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        backgroundColor: PROMO_THEME.background,
        color: PROMO_THEME.foreground,
        fontFamily: PROMO_THEME.sans,
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(45, 212, 168, 0.11) 0%, transparent 48%), radial-gradient(ellipse at 78% 72%, rgba(255, 194, 71, 0.07) 0%, transparent 36%)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(230, 237, 243, 0.13) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          opacity: 0.12,
        }}
      />

      <AbsoluteFill
        style={{
          opacity: outroOpacity,
          scale: interpolate(frame, [345, 365], [1, 0.86], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transformOrigin: "50% 42%",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 210,
            left: 82,
            right: 82,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            scale: 0.9 + headlineSpring * 0.1,
            translate: `0px ${interpolate(headlineSpring, [0, 1], [40, 0])}px`,
            opacity: interpolate(frame, [0, 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transformOrigin: "center top",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "13px 22px",
              borderRadius: 999,
              border: "1px solid rgba(255, 194, 71, 0.32)",
              background: "rgba(255, 194, 71, 0.09)",
              color: PROMO_THEME.accent,
              fontSize: 22,
              fontWeight: 650,
              letterSpacing: 0.5,
              boxShadow: "0 10px 40px rgba(255, 194, 71, 0.08)",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: PROMO_THEME.teal,
                boxShadow: "0 0 18px rgba(45, 212, 168, 0.8)",
              }}
            />
            {badge}
          </div>
          <h1
            style={{
              whiteSpace: "pre-line",
              margin: "36px 0 0",
              fontSize: 76,
              lineHeight: 1.08,
              letterSpacing: -3.4,
              fontWeight: 720,
            }}
          >
            {headline}
          </h1>
          <p
            style={{
              margin: "24px 0 0",
              color: PROMO_THEME.muted,
              fontFamily: PROMO_THEME.mono,
              fontSize: 17,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Voice · text · business insights
          </p>
        </div>

        <ChatBubble
          fromFrame={45}
          align="right"
          variant="user"
          width={820}
          accent={PROMO_THEME.accent}
          accentDim={PROMO_THEME.accentDim}
          foreground={PROMO_THEME.foreground}
          panel={PROMO_THEME.panel}
          panelBorder={PROMO_THEME.panelBorder}
          position={{
            top: interpolate(frame, [195, 210], [640, 570], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            right: 82,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 22,
            }}
          >
            <span
              style={{
                color: PROMO_THEME.accent,
                fontSize: 18,
                fontWeight: 650,
                letterSpacing: 1.2,
                textTransform: "uppercase",
              }}
            >
              Voice note
            </span>
            <span
              style={{
                color: PROMO_THEME.muted,
                fontFamily: PROMO_THEME.mono,
                fontSize: 17,
              }}
            >
              PRIVATE ON DEVICE
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
            }}
          >
            <div
              style={{
                display: "grid",
                placeItems: "center",
                width: 58,
                height: 58,
                flex: "0 0 58px",
                borderRadius: "50%",
                background: PROMO_THEME.accent,
                color: PROMO_THEME.accentForeground,
                fontSize: 24,
              }}
            >
              ▶
            </div>
            <VoiceWaveform
              startFrame={60}
              endFrame={130}
              accent={PROMO_THEME.accent}
              muted={PROMO_THEME.muted}
            />
            <span
              style={{
                color: PROMO_THEME.muted,
                fontFamily: PROMO_THEME.mono,
                fontSize: 19,
              }}
            >
              0:04
            </span>
          </div>
          <div
            style={{
              marginTop: 24,
              paddingTop: 23,
              borderTop: `1px solid ${PROMO_THEME.panelBorder}`,
              opacity: interpolate(frame, [105, 130], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                marginBottom: 8,
                color: PROMO_THEME.muted,
                fontFamily: PROMO_THEME.mono,
                fontSize: 16,
                letterSpacing: 0.6,
                textTransform: "uppercase",
              }}
            >
              You said
            </div>
            <div
              style={{
                color: PROMO_THEME.foreground,
                fontSize: 27,
                lineHeight: 1.35,
              }}
            >
              {voicePrompt}
            </div>
          </div>
        </ChatBubble>

        <ChatBubble
          fromFrame={135}
          exitFrame={190}
          align="left"
          variant="typing"
          width={188}
          accent={PROMO_THEME.accent}
          accentDim={PROMO_THEME.accentDim}
          foreground={PROMO_THEME.foreground}
          panel={PROMO_THEME.panel}
          panelBorder={PROMO_THEME.panelBorder}
          position={{ top: 1070, left: 82 }}
        >
          <TypingDots color={PROMO_THEME.accent} fromFrame={135} />
        </ChatBubble>

        <ChatBubble
          fromFrame={195}
          align="left"
          variant="assistant"
          width={916}
          damping={14}
          stiffness={160}
          accent={PROMO_THEME.accent}
          accentDim={PROMO_THEME.accentDim}
          foreground={PROMO_THEME.foreground}
          panel={PROMO_THEME.panel}
          panelBorder={PROMO_THEME.panelBorder}
          position={{ top: 850, left: 82 }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 30,
              borderBottom: `1px solid ${PROMO_THEME.panelBorder}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 52,
                  height: 52,
                  borderRadius: 18,
                  background:
                    "radial-gradient(circle at 35% 30%, #ffe08a, #ffc247 54%, #7a4a1e 100%)",
                  color: PROMO_THEME.accentForeground,
                  fontSize: 24,
                  fontWeight: 800,
                  boxShadow: "0 0 30px rgba(255, 194, 71, 0.2)",
                }}
              >
                J
              </div>
              <div>
                <div
                  style={{
                    fontSize: 23,
                    fontWeight: 700,
                    letterSpacing: 0.3,
                  }}
                >
                  Jarvis
                </div>
                <div
                  style={{
                    marginTop: 5,
                    color: PROMO_THEME.muted,
                    fontFamily: PROMO_THEME.mono,
                    fontSize: 15,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                  }}
                >
                  {responseTitle}
                </div>
              </div>
            </div>
            <div
              style={{
                padding: "10px 15px",
                border: "1px solid rgba(45, 212, 168, 0.28)",
                borderRadius: 999,
                background: PROMO_THEME.tealDim,
                color: PROMO_THEME.teal,
                fontFamily: PROMO_THEME.mono,
                fontSize: 14,
                letterSpacing: 0.6,
                textTransform: "uppercase",
              }}
            >
              Complete
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 25,
              padding: "31px 0 35px",
            }}
          >
            {responsePoints.map((point, index) => (
              <StatusBullet
                key={`${index}-${point}`}
                text={point}
                index={index}
                startFrame={210 + index * 15}
              />
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "22px 24px",
              borderRadius: 20,
              border: `1px solid ${PROMO_THEME.accent}`,
              background: PROMO_THEME.accentDim,
              color: PROMO_THEME.accent,
              boxShadow: "0 16px 42px rgba(255, 194, 71, 0.18)",
              scale: interpolate(frame, [304, 310, 318], [1, 0.94, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span style={{ fontSize: 25, fontWeight: 700 }}>{action}</span>
            <span style={{ fontSize: 30, lineHeight: 1 }}>↗</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 11,
              marginTop: 24,
              color: PROMO_THEME.muted,
              fontFamily: PROMO_THEME.mono,
              fontSize: 15,
              letterSpacing: 0.4,
            }}
          >
            <span style={{ color: PROMO_THEME.teal }}>●</span>
            Separate checks for every website and channel
          </div>
        </ChatBubble>
      </AbsoluteFill>

      <EndCard
        fromFrame={345}
        tagline={endTagline}
        cta={cta}
        accent={PROMO_THEME.accent}
        teal={PROMO_THEME.teal}
        foreground={PROMO_THEME.foreground}
        muted={PROMO_THEME.muted}
        panelBorder={PROMO_THEME.panelBorder}
      />
    </AbsoluteFill>
  );
};
