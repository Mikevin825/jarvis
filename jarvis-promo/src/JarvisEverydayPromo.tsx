import React from "react";
import {
  AbsoluteFill,
  Interactive,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { OrbitalJMark } from "./components/PromoPrimitives";
import { THEME } from "./theme";

export const EVERYDAY_PROMO_TIMING = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 4500,
  morning: { from: 0, durationInFrames: 750 },
  organize: { from: 750, durationInFrames: 1050 },
  projects: { from: 1800, durationInFrames: 1050 },
  alerts: { from: 2850, durationInFrames: 900 },
  recap: { from: 3750, durationInFrames: 450 },
  endCard: { from: 4200, durationInFrames: 300 },
} as const;

const REVEALS = {
  morningBriefing: 300,
  organizePrompt: 18,
  organizeCards: [210, 310, 410, 510],
  projectSite: 35,
  projectChannel: 265,
  projectTrend: 520,
  alertRows: [28, 96, 164],
  alertCard: 270,
  alertResolution: 610,
  recapCards: [24, 126, 234, 342],
} as const;

const RECENT_VIEWS = [28, 47, 42, 63, 55, 75, 69, 92, 83, 106] as const;
const WAVE_HEIGHTS = [15, 23, 35, 18, 30, 42, 21, 37, 26, 44] as const;

const C = {
  green: "#43d7ae",
  violet: "#b69cff",
  blue: "#8eb7ff",
} as const;

type ChildrenProps = {
  readonly children: React.ReactNode;
};

const Eyebrow: React.FC<ChildrenProps & { readonly color?: string }> = ({
  children,
  color = THEME.gold,
}) => (
  <div
    style={{
      color,
      fontFamily: THEME.mono,
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: 1.4,
      lineHeight: 1.35,
    }}
  >
    {children}
  </div>
);

const Panel: React.FC<
  ChildrenProps & {
    readonly style?: React.CSSProperties;
    readonly padding?: number;
  }
> = ({ children, style, padding = 26 }) => (
  <div
    style={{
      boxSizing: "border-box",
      overflow: "hidden",
      border: `1px solid ${THEME.panelBorder}`,
      borderRadius: 26,
      background:
        "linear-gradient(145deg, rgba(28, 31, 42, 0.96), rgba(15, 18, 27, 0.95))",
      boxShadow:
        "0 22px 64px rgba(0, 0, 0, 0.28), 0 1px 0 rgba(255,255,255,0.035) inset",
      padding,
      ...style,
    }}
  >
    {children}
  </div>
);

const AmbientBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const glowFrames = Array.from(
    { length: Math.ceil(durationInFrames / 90) + 1 },
    (_, index) => Math.min(index * 90, durationInFrames),
  );
  const glowX = glowFrames.map((_, index) => [0, 12, -9, 8, -5, 10, 0][index % 7]);
  const glowY = glowFrames.map((_, index) => [0, -7, 9, -4, 7, -8, 0][index % 7]);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background:
          "radial-gradient(ellipse at 12% 9%, rgba(45, 212, 168, 0.055), transparent 34%), linear-gradient(135deg, #0a0a12 0%, #080a11 52%, #100e12 100%)",
      }}
    >
      <AbsoluteFill
        style={{
          opacity: 0.14,
          backgroundImage: "radial-gradient(rgba(230, 237, 243, 0.26) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          translate: "1px 0px"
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
            "radial-gradient(circle, rgba(255, 194, 71, 0.15), rgba(255, 194, 71, 0.035) 44%, transparent 72%)",
          filter: "blur(42px)",
          translate: `${interpolate(frame, glowFrames, glowX, {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px ${interpolate(frame, glowFrames, glowY, {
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
            "radial-gradient(circle, rgba(45, 212, 168, 0.09), rgba(45, 212, 168, 0.025) 46%, transparent 72%)",
          filter: "blur(48px)",
          translate: `${interpolate(frame, glowFrames, glowY, {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px ${interpolate(frame, glowFrames, glowX, {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px`,
        }}
      />
    </AbsoluteFill>
  );
};

const Reveal: React.FC<
  ChildrenProps & {
    readonly from: number;
    readonly distance?: number;
    readonly style?: React.CSSProperties;
  }
> = ({ children, from, distance = 22, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - from),
    fps,
    config: { damping: 18, stiffness: 135, mass: 0.9 },
  });

  return (
    <div
      style={{
        opacity: interpolate(frame, [from, from + 14], [0, 1], {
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

const StatusDot: React.FC<{ readonly color?: string; readonly size?: number }> = ({
  color = THEME.teal,
  size = 9,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pulseFrames = Array.from(
    { length: Math.ceil(durationInFrames / 18) + 1 },
    (_, index) => Math.min(index * 18, durationInFrames),
  );
  const pulseValues = pulseFrames.map((_, index) =>
    index % 2 === 0 ? 0.62 : 1,
  );

  return (
    <span
      style={{
        display: "inline-block",
        width: size,
        height: size,
        flex: `0 0 ${size}px`,
        borderRadius: "50%",
        background: color,
        boxShadow: `0 0 16px ${color}88`,
        opacity: interpolate(frame, pulseFrames, pulseValues, {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    />
  );
};

const FocusRow: React.FC<
  ChildrenProps & {
    readonly from: number;
    readonly period?: number;
    readonly style?: React.CSSProperties;
  }
> = ({ children, from, period = 180, style }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const cycles = Array.from(
    { length: Math.max(1, Math.ceil((durationInFrames - from) / period)) },
    (_, index) => from + index * period,
  );
  const focusFrames = cycles.flatMap((start) => [
    start,
    start + 12,
    start + 62,
    start + 78,
  ]);
  const focusValues = cycles.flatMap(() => [0, 0.92, 0.92, 0]);

  return (
    <div style={{ position: "relative", borderRadius: 20, ...style }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          border: "1px solid rgba(255, 194, 71, 0.76)",
          borderRadius: 20,
          boxShadow: "0 0 26px rgba(255, 194, 71, 0.2)",
          opacity: interpolate(frame, focusFrames, focusValues, {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          pointerEvents: "none",
        }}
      />
      {children}
    </div>
  );
};

const StoryFrame: React.FC<
  ChildrenProps & {
    readonly number: string;
    readonly act: string;
    readonly title: string;
    readonly context: string;
    readonly durationInFrames: number;
    readonly badge?: string;
    readonly footer?: string;
  }
> = ({
  children,
  number,
  act,
  title,
  context,
  durationInFrames,
  badge,
  footer = "JARVIS · BUILT AROUND YOUR DAY",
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 16, durationInFrames - 16, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ opacity }}>
      <div
        style={{
          position: "absolute",
          top: 76,
          bottom: 76,
          left: 96,
          width: 670,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            height: 28,
          }}
        >
          <Eyebrow>{number} / 05</Eyebrow>
          <span
            style={{
              width: 1,
              height: 17,
              background: THEME.panelBorder,
            }}
          />
          <span
            style={{
              color: THEME.muted,
              fontFamily: THEME.mono,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: 0.8,
            }}
          >
            {act}
          </span>
        </div>
        {badge ? (
          <Reveal from={15} style={{ marginTop: 55, alignSelf: "flex-start" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "9px 16px",
                border: "1px solid rgba(255, 194, 71, 0.34)",
                borderRadius: 999,
                background: THEME.goldDim,
                color: THEME.gold,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              {badge}
            </div>
          </Reveal>
        ) : null}
        <Interactive.Div
          name={`${number} headline`}
          style={{
            whiteSpace: "pre-line",
            margin: badge ? "21px 0 0" : "102px 0 0",
            color: THEME.foreground,
            fontSize: 60,
            fontWeight: 730,
            letterSpacing: -2.6,
            lineHeight: 1.08,
          }}
        >
          {title}
        </Interactive.Div>
        <p
          style={{
            maxWidth: 620,
            margin: "24px 0 0",
            color: THEME.muted,
            fontSize: 21,
            lineHeight: 1.48,
          }}
        >
          {context}
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginTop: "auto",
            paddingTop: 20,
            color: THEME.dim,
            fontFamily: THEME.mono,
            fontSize: 11,
            letterSpacing: 0.8,
          }}
        >
          <StatusDot color={THEME.gold} size={7} />
          {footer}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 78,
          bottom: 76,
          left: 816,
          right: 96,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

const BriefingRow: React.FC<{
  readonly label: string;
  readonly detail: string;
  readonly color: string;
  readonly from: number;
}> = ({ label, detail, color, from }) => (
  <Reveal from={from}>
    <FocusRow from={from + 42} period={174}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 15,
          minHeight: 74,
          padding: "0 15px",
          borderBottom: `1px solid ${THEME.panelBorder}`,
          background: "rgba(255,255,255,0.018)",
        }}
      >
        <StatusDot color={color} />
        <span
          style={{
            width: 145,
            color: THEME.foreground,
            fontSize: 17,
            fontWeight: 680,
          }}
        >
          {label}
        </span>
        <span style={{ color: THEME.muted, fontSize: 15 }}>{detail}</span>
      </div>
    </FocusRow>
  </Reveal>
);

const MorningScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <StoryFrame
      number="01"
      act="A BETTER START"
      badge="• Jarvis AI"
      title="One voice assistant\nfor your entire day."
      context="Start with a simple question. Get a clear first look at what you’ve saved and what you want to check."
      durationInFrames={EVERYDAY_PROMO_TIMING.morning.durationInFrames}
      footer="VOICE · TEXT · DAILY CLARITY"
    >
      <Reveal from={35} style={{ position: "absolute", top: 38, left: 0, right: 0 }}>
        <Panel
          style={{
            minHeight: 292,
            borderColor: "rgba(255, 194, 71, 0.24)",
            background:
              "linear-gradient(135deg, rgba(255,194,71,0.085), rgba(22,25,35,0.96) 58%)",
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
                  fontSize: 20,
                }}
              >
                ◖
              </span>
              <Eyebrow>VOICE NOTE</Eyebrow>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                color: THEME.muted,
                fontFamily: THEME.mono,
                fontSize: 11,
                letterSpacing: 0.7,
              }}
            >
              PUSH TO TALK · TRANSCRIPT SHOWN
              <StatusDot color={THEME.gold} size={7} />
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              marginTop: 20,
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
                fontSize: 17,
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
                height: 45,
                gap: 5,
              }}
            >
              {WAVE_HEIGHTS.map((height, index) => (
                <span
                  key={index}
                  style={{
                    width: 8,
                    height: interpolate(
                      frame,
                      [0, 14, 28, 42, 56, 70],
                      [height * 0.45, height, height * 0.62, height * 0.9, height * 0.5, height * 0.78],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                    ),
                    borderRadius: 999,
                    background: THEME.gold,
                    opacity: interpolate(
                      frame,
                      [110 + index * 3, 150 + index * 3],
                      [0.42, 1],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                    ),
                  }}
                />
              ))}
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
              height: 4,
              marginTop: 15,
              overflow: "hidden",
              borderRadius: 999,
              background: "rgba(255,255,255,0.08)",
            }}
          >
            <div
              style={{
                width: `${interpolate(frame, [60, 190], [0, 100], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}%`,
                height: "100%",
                borderRadius: 999,
                background: THEME.gold,
              }}
            />
          </div>
          <Interactive.Div
            name="Morning voice prompt"
            style={{
              display: "block",
              marginTop: 17,
              color: THEME.foreground,
              fontSize: 21,
              fontWeight: 560,
              lineHeight: 1.4,
            }}
          >
            “What should I remember today, and is anything important waiting?”
          </Interactive.Div>
        </Panel>
      </Reveal>

      <div
        style={{
          position: "absolute",
          top: 346,
          right: 38,
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 9,
          width: 104,
          height: 43,
          border: `1px solid ${THEME.panelBorder}`,
          borderRadius: 999,
          background: "rgba(15,18,27,0.94)",
          opacity: interpolate(frame, [210, 226, 590, 615], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: THEME.gold,
              boxShadow: "0 0 14px rgba(255,194,71,0.62)",
              translate: `0px ${interpolate(
                frame,
                [210 + index * 7, 218 + index * 7, 226 + index * 7, 234 + index * 7],
                [0, -6, 0, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )}px`,
            }}
          />
        ))}
      </div>

      <Reveal
        from={REVEALS.morningBriefing}
        style={{ position: "absolute", top: 402, left: 0, right: 0 }}
      >
        <Panel
          style={{
            minHeight: 396,
            borderColor: "rgba(255, 194, 71, 0.19)",
            padding: 27,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 19,
              borderBottom: `1px solid ${THEME.panelBorder}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 39,
                  height: 39,
                  borderRadius: 14,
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
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  Jarvis
                </div>
                <Eyebrow>DAILY BRIEFING</Eyebrow>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: THEME.teal,
                fontFamily: THEME.mono,
                fontSize: 11,
              }}
            >
              <StatusDot />
              READY
            </div>
          </div>
          <div
            style={{
              marginTop: 16,
              color: THEME.muted,
              fontSize: 15,
            }}
          >
            A few useful things, gathered in one place.
          </div>
          <div style={{ marginTop: 16 }}>
            <BriefingRow
              label="Weather"
              detail="Check the day where you are"
              color={C.blue}
              from={350}
            />
            <BriefingRow
              label="Reminders"
              detail="See what you asked Jarvis to remember"
              color={THEME.gold}
              from={414}
            />
            <BriefingRow
              label="Notes"
              detail="Find the plans and ideas you saved"
              color={C.violet}
              from={478}
            />
          </div>
        </Panel>
      </Reveal>
    </StoryFrame>
  );
};

const EverydayCard: React.FC<{
  readonly icon: string;
  readonly title: string;
  readonly detail: string;
  readonly color: string;
  readonly from: number;
}> = ({ icon, title, detail, color, from }) => (
  <Reveal from={from}>
    <FocusRow from={from + 38} period={198}>
      <Panel
        style={{
          minHeight: 190,
          padding: 21,
          borderColor: "rgba(255,194,71,0.12)",
          background: "rgba(255,255,255,0.028)",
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
              width: 38,
              height: 38,
              borderRadius: 14,
              background: `${color}20`,
              color,
              fontSize: 17,
            }}
          >
            {icon}
          </span>
          <StatusDot color={color} size={8} />
        </div>
        <div
          style={{
            marginTop: 18,
            color: THEME.foreground,
            fontSize: 19,
            fontWeight: 700,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 7,
            color: THEME.muted,
            fontSize: 14,
            lineHeight: 1.45,
          }}
        >
          {detail}
        </div>
      </Panel>
    </FocusRow>
  </Reveal>
);

const OrganizeScene: React.FC = () => (
  <StoryFrame
    number="02"
    act="EVERYDAY ORGANIZATION"
    title="Stop juggling five apps\njust to stay on track."
    context="Check time and weather, see your reminders, catch up on messages or save a note. Jarvis can find a file and remember useful details for next time."
    durationInFrames={EVERYDAY_PROMO_TIMING.organize.durationInFrames}
    footer="VOICE · TEXT · YOUR SAVED DETAILS"
  >
    <Reveal
      from={REVEALS.organizePrompt}
      style={{ position: "absolute", top: 20, left: 0, right: 0 }}
    >
      <Panel
        style={{
          minHeight: 186,
          borderColor: "rgba(255,194,71,0.2)",
          background:
            "linear-gradient(135deg, rgba(255,194,71,0.07), rgba(19,22,31,0.96) 62%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Eyebrow>ASK BY VOICE OR TEXT</Eyebrow>
          <StatusDot color={THEME.gold} />
        </div>
        <Interactive.Div
          name="Everyday question"
          style={{
            marginTop: 18,
            color: THEME.foreground,
            fontSize: 23,
            fontWeight: 600,
          }}
        >
          “What reminders and notes should I check today?”
        </Interactive.Div>
        <div
          style={{
            marginTop: 11,
            color: THEME.muted,
            fontSize: 15,
          }}
        >
          One question. A useful answer, without searching around.
        </div>
      </Panel>
    </Reveal>

    <div
      style={{
        position: "absolute",
        top: 238,
        left: 0,
        right: 0,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 18,
      }}
    >
      <EverydayCard
        icon="◷"
        title="Reminders"
        detail="Set one, check what’s coming, or cancel it."
        color={THEME.gold}
        from={REVEALS.organizeCards[0]}
      />
      <EverydayCard
        icon="✎"
        title="Notes"
        detail="Save a thought or plan and find it later."
        color={C.violet}
        from={REVEALS.organizeCards[1]}
      />
      <EverydayCard
        icon="✉"
        title="Messages"
        detail="Read connected WhatsApp or local inbox messages; replies stay drafts."
        color={C.blue}
        from={REVEALS.organizeCards[2]}
      />
      <EverydayCard
        icon="◎"
        title="Files & saved details"
        detail="Find a file, open an app or recall a fact you’ve saved."
        color={C.green}
        from={REVEALS.organizeCards[3]}
      />
    </div>

    <Reveal
      from={650}
      style={{ position: "absolute", left: 0, right: 0, bottom: 18 }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          color: THEME.dim,
          fontFamily: THEME.mono,
          fontSize: 11,
          letterSpacing: 0.7,
        }}
      >
        <StatusDot color={THEME.gold} size={7} />
        CONSEQUENCES LIKE SENDING ALWAYS ASK FIRST
      </div>
    </Reveal>
  </StoryFrame>
);

const MiniStatus: React.FC<{
  readonly title: string;
  readonly label: string;
  readonly color: string;
}> = ({ title, label, color }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      minHeight: 44,
      borderBottom: `1px solid ${THEME.panelBorder}`,
    }}
  >
    <span style={{ color: THEME.muted, fontSize: 14 }}>{title}</span>
    <span
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        color,
        fontFamily: THEME.mono,
        fontSize: 11,
        letterSpacing: 0.6,
      }}
    >
      <StatusDot color={color} size={7} />
      {label}
    </span>
  </div>
);

const ProjectsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const trendProgress = interpolate(frame, [520, 800], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StoryFrame
      number="03"
      act="PERSONAL PROJECTS & THINGS YOU CARE ABOUT"
      title="Keep tabs on your projects\nwithout babysitting them."
      context="A personal site, small business or channel you care about—check in when you want, and let quiet checks notice meaningful changes."
      durationInFrames={EVERYDAY_PROMO_TIMING.projects.durationInFrames}
      footer="YOUR SITE · YOUR CHANNEL · YOUR CALL"
    >
      <Reveal from={REVEALS.projectSite} style={{ position: "absolute", top: 30, left: 0, right: 0 }}>
        <Panel
          style={{
            minHeight: 246,
            borderColor: "rgba(67,215,174,0.23)",
            background:
              "linear-gradient(135deg, rgba(67,215,174,0.055), rgba(20,23,32,0.96) 60%)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 16,
              borderBottom: `1px solid ${THEME.panelBorder}`,
            }}
          >
            <div>
              <Eyebrow color={C.green}>YOUR WEBSITE · EXAMPLE CHECK</Eyebrow>
              <div
                style={{
                  marginTop: 8,
                  color: THEME.foreground,
                  fontSize: 23,
                  fontWeight: 700,
                }}
              >
                Your site is live and running smoothly.
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "11px 15px",
                borderRadius: 999,
                background: THEME.tealDim,
                color: THEME.teal,
                fontFamily: THEME.mono,
                fontSize: 11,
              }}
            >
              <StatusDot />
              RESPONDING
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 11 }}>
            <MiniStatus title="Homepage" label="REACHABLE" color={C.green} />
            <MiniStatus title="Linked pages" label="CHECKED" color={THEME.gold} />
          </div>
        </Panel>
      </Reveal>

      <Reveal
        from={REVEALS.projectChannel}
        style={{ position: "absolute", top: 305, left: 0, right: 0 }}
      >
        <FocusRow from={310} period={210}>
          <Panel
            style={{
              minHeight: 410,
              borderColor: "rgba(255,194,71,0.2)",
              padding: 27,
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
                    width: 43,
                    height: 43,
                    borderRadius: 15,
                    background: "rgba(255,66,66,0.13)",
                    color: "#ff6666",
                    fontSize: 18,
                  }}
                >
                  ▶
                </span>
                <div>
                  <Eyebrow>YOUR CHANNEL · EXAMPLE UPDATE</Eyebrow>
                  <div
                    style={{
                      marginTop: 5,
                      color: THEME.foreground,
                      fontSize: 19,
                      fontWeight: 700,
                    }}
                  >
                    A new upload is here.
                  </div>
                </div>
              </div>
              <span
                style={{
                  color: THEME.muted,
                  fontFamily: THEME.mono,
                  fontSize: 11,
                  letterSpacing: 0.5,
                }}
              >
                RECENT POST
              </span>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1.1fr",
                gap: 26,
                marginTop: 25,
              }}
            >
              <div>
                <Eyebrow color={THEME.muted}>RECENT PUBLIC VIEWS</Eyebrow>
                <div
                  style={{
                    marginTop: 12,
                    color: THEME.foreground,
                    fontSize: 23,
                    fontWeight: 700,
                    lineHeight: 1.35,
                  }}
                >
                  See what’s changing, without checking every day.
                </div>
                <div
                  style={{
                    marginTop: 12,
                    color: THEME.gold,
                    fontFamily: THEME.mono,
                    fontSize: 11,
                    letterSpacing: 0.65,
                  }}
                >
                  PUBLIC VIEWS · CHECKED OVER TIME
                </div>
              </div>
              <div
                style={{
                  position: "relative",
                  height: 190,
                  alignSelf: "center",
                  overflow: "hidden",
                  borderBottom: `1px solid ${THEME.panelBorder}`,
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
                  backgroundSize: "100% 42px",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    gap: 9,
                    padding: "0 8px",
                    opacity: interpolate(frame, [520, 548], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  {RECENT_VIEWS.map((height, index) => {
                    const start = 520 + index * 18;
                    return (
                      <span
                        key={index}
                        style={{
                          flex: 1,
                          height: interpolate(frame, [start, start + 52], [5, height], {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                          }),
                          borderRadius: "7px 7px 2px 2px",
                          background:
                            index === 8
                              ? THEME.gold
                              : "linear-gradient(180deg, rgba(255,194,71,0.8), rgba(255,194,71,0.2))",
                        }}
                      />
                    );
                  })}
                </div>
                <div
                  style={{
                    position: "absolute",
                    top: 14,
                    bottom: 0,
                    left: `${trendProgress * 100}%`,
                    width: 2,
                    background: "rgba(255,240,189,0.75)",
                    boxShadow: "0 0 14px rgba(255,194,71,0.62)",
                    opacity: interpolate(frame, [520, 560, 800, 900], [0, 1, 1, 0.45], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                />
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 13,
                color: THEME.dim,
                fontFamily: THEME.mono,
                fontSize: 10,
                letterSpacing: 0.5,
              }}
            >
              <span>EARLIER CHECKS</span>
              <span>MOST RECENT</span>
            </div>
          </Panel>
        </FocusRow>
      </Reveal>
    </StoryFrame>
  );
};

const AlertSource: React.FC<{
  readonly label: string;
  readonly detail: string;
  readonly color: string;
  readonly from: number;
}> = ({ label, detail, color, from }) => (
  <Reveal from={from}>
    <FocusRow from={from + 48} period={192}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          minHeight: 69,
          padding: "0 17px",
          border: `1px solid ${THEME.panelBorder}`,
          borderRadius: 20,
          background: "rgba(255,255,255,0.03)",
        }}
      >
        <StatusDot color={color} />
        <span
          style={{
            width: 140,
            color: THEME.foreground,
            fontFamily: THEME.mono,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 0.9,
          }}
        >
          {label}
        </span>
        <span style={{ color: THEME.muted, fontSize: 14 }}>{detail}</span>
      </div>
    </FocusRow>
  </Reveal>
);

const AlertScene: React.FC = () => {
  const frame = useCurrentFrame();
  const scanProgress = interpolate(
    frame,
    [0, 120, 240, 360, 480, 600, 750, 900],
    [0, 16, 33, 50, 67, 83, 100, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const alertOpacity = interpolate(frame, [256, 280, 558, 592], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StoryFrame
      number="04"
      act="QUIET PEACE OF MIND"
      title="Quiet when things are fine.\nClear when something needs you."
      context="Background checks stay quiet when there’s no change. Notices are kept for when you’re ready to see them."
      durationInFrames={EVERYDAY_PROMO_TIMING.alerts.durationInFrames}
      footer="QUIET BY DEFAULT · CLEAR WHEN IT MATTERS"
    >
      <Reveal from={10}>
        <Panel
          style={{
            minHeight: 230,
            borderColor: "rgba(67,215,174,0.19)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <Eyebrow color={C.green}>ONE ASSISTANT · THREE WAYS TO STAY IN TOUCH</Eyebrow>
              <div
                style={{
                  marginTop: 8,
                  color: THEME.foreground,
                  fontSize: 18,
                  fontWeight: 650,
                }}
              >
                Voice, text and gentle background checks.
              </div>
            </div>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: C.green,
                fontFamily: THEME.mono,
                fontSize: 11,
              }}
            >
              <StatusDot color={C.green} />
              ACTIVE
            </span>
          </div>
          <div style={{ display: "grid", gap: 9, marginTop: 17 }}>
            <AlertSource
              label="VOICE"
              detail="Ask out loud and hear a reply"
              color={THEME.gold}
              from={REVEALS.alertRows[0]}
            />
            <AlertSource
              label="TEXT"
              detail="Read and continue the conversation"
              color={C.violet}
              from={REVEALS.alertRows[1]}
            />
            <AlertSource
              label="WORKDAY"
              detail="Reminders and your website checks"
              color={C.green}
              from={REVEALS.alertRows[2]}
            />
          </div>
          <div
            style={{
              height: 4,
              marginTop: 18,
              overflow: "hidden",
              borderRadius: 999,
              background: "rgba(255,255,255,0.08)",
            }}
          >
            <div
              style={{
                width: `${scanProgress}%`,
                height: "100%",
                borderRadius: 999,
                background: "linear-gradient(90deg, rgba(67,215,174,0.35), #43d7ae)",
                boxShadow: "0 0 14px rgba(67,215,174,0.42)",
              }}
            />
          </div>
        </Panel>
      </Reveal>

      <Reveal
        from={REVEALS.alertCard}
        style={{
          position: "absolute",
          top: 280,
          left: 0,
          right: 0,
          opacity: alertOpacity,
        }}
      >
        <Panel
          style={{
            minHeight: 260,
            borderColor: "rgba(255,119,120,0.34)",
            boxShadow:
              "0 26px 72px rgba(0,0,0,0.34), 0 0 40px rgba(255,119,120,0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span
              style={{
                display: "grid",
                placeItems: "center",
                width: 44,
                height: 44,
                borderRadius: 15,
                background: THEME.redDim,
                color: THEME.red,
                fontSize: 21,
                fontWeight: 750,
              }}
            >
              !
            </span>
            <div>
              <Eyebrow color={THEME.red}>PRIORITY ALERT · EXAMPLE</Eyebrow>
              <div
                style={{
                  marginTop: 6,
                  color: THEME.foreground,
                  fontSize: 21,
                  fontWeight: 700,
                }}
              >
                A site you follow stopped responding.
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: 18,
              padding: "17px 19px",
              border: `1px solid ${THEME.panelBorder}`,
              borderRadius: 20,
              background: "rgba(255,255,255,0.03)",
              color: THEME.muted,
              fontSize: 15,
              lineHeight: 1.45,
            }}
          >
            Only a meaningful change comes forward. If nothing changes, Jarvis stays quiet.
          </div>
        </Panel>
      </Reveal>

      <Reveal
        from={REVEALS.alertResolution}
        style={{ position: "absolute", top: 625, left: 0, right: 0 }}
      >
        <FocusRow from={650} period={186}>
          <Panel
            style={{
              minHeight: 112,
              display: "flex",
              alignItems: "center",
              gap: 16,
              borderColor: "rgba(67,215,174,0.25)",
            }}
          >
            <span
              style={{
                display: "grid",
                placeItems: "center",
                width: 42,
                height: 42,
                borderRadius: 15,
                background: THEME.tealDim,
                color: THEME.teal,
                fontSize: 19,
              }}
            >
              ✓
            </span>
            <div>
              <Interactive.Div
                name="Calm alert resolution"
                style={{
                  color: THEME.foreground,
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                Everything else can wait.
              </Interactive.Div>
              <div
                style={{
                  marginTop: 5,
                  color: THEME.muted,
                  fontSize: 14,
                }}
              >
                The important thing is clear. The rest can stay in the background.
              </div>
            </div>
          </Panel>
        </FocusRow>
      </Reveal>
    </StoryFrame>
  );
};

const RecapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const benefits = [
    {
      title: "Speak naturally on the move",
      detail: "Ask by voice or type. Hear a reply when you want one.",
    },
    {
      title: "Get clear, calm summaries",
      detail: "Bring reminders, notes and saved details into one answer.",
    },
    {
      title: "Stay ahead of important changes",
      detail: "Quiet checks surface a real change, not a stream of noise.",
    },
    {
      title: "One assistant across your day",
      detail: "Keep one conversation for voice, text and your workday.",
    },
  ] as const;
  const gridOpacity = interpolate(frame, [410, 435, 450], [1, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: gridOpacity }}>
      <div style={{ position: "absolute", top: 70, left: 96, right: 96 }}>
        <Eyebrow>05 / 05 · ONE SHARED ASSISTANT</Eyebrow>
        <Interactive.Div
          name="Everyday recap headline"
          style={{
            margin: "15px 0 0",
            color: THEME.foreground,
            fontSize: 56,
            fontWeight: 730,
            letterSpacing: -2.4,
            lineHeight: 1.08,
          }}
        >
          Ask by voice. Read at a glance.
        </Interactive.Div>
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
        {benefits.map((benefit, index) => {
          const from = REVEALS.recapCards[index];
          return (
            <Reveal
              key={benefit.title}
              from={from}
              style={{ height: 295 }}
            >
              <FocusRow from={from + 28} period={190}>
                <Panel
                  style={{
                    height: 295,
                    padding: "27px 30px",
                    borderColor: "rgba(255,194,71,0.17)",
                    background:
                      "linear-gradient(145deg, rgba(28,31,43,0.96), rgba(15,18,27,0.96))",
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
                        border: "1px solid rgba(255,194,71,0.25)",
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
                    <StatusDot color={index === 3 ? THEME.teal : THEME.gold} />
                  </div>
                  <div
                    style={{
                      marginTop: 24,
                      color: THEME.foreground,
                      fontSize: 25,
                      fontWeight: 700,
                    }}
                  >
                    {benefit.title}
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      color: THEME.muted,
                      fontSize: 17,
                      lineHeight: 1.45,
                    }}
                  >
                    {benefit.detail}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      left: 30,
                      right: 30,
                      bottom: 22,
                      height: 3,
                      overflow: "hidden",
                      borderRadius: 999,
                      background: "rgba(255,255,255,0.07)",
                    }}
                  >
                    <div
                      style={{
                        width: `${interpolate(frame, [from, from + 76], [0, 100], {
                          extrapolateLeft: "clamp",
                          extrapolateRight: "clamp",
                        })}%`,
                        height: "100%",
                        borderRadius: 999,
                        background: THEME.gold,
                        boxShadow: "0 0 15px rgba(255,194,71,0.5)",
                      }}
                    />
                  </div>
                </Panel>
              </FocusRow>
            </Reveal>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame),
    fps,
    config: { damping: 20, stiffness: 105, mass: 1.05 },
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "48%",
          display: "flex",
          alignItems: "center",
          gap: 58,
          width: 1260,
          translate: "-50% -50%",
        }}
      >
        <div
          style={{
            display: "grid",
            placeItems: "center",
            width: 342,
            height: 342,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,194,71,0.13), rgba(45,212,168,0.055) 43%, transparent 72%)",
            boxShadow:
              "0 0 110px rgba(255,194,71,0.11), 0 0 90px rgba(45,212,168,0.05)",
            opacity: interpolate(frame, [0, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(enter, [0, 1], [0.9, 1]),
            rotate: interpolate(frame, [0, 150, 299], ["-4deg", "3deg", "0deg"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <OrbitalJMark size={270} />
        </div>
        <div style={{ flex: 1 }}>
          <Reveal from={12} distance={0}>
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
            <Interactive.Div
              name="Jarvis end card title"
              style={{
                marginTop: 12,
                color: THEME.foreground,
                fontSize: 94,
                fontWeight: 740,
                letterSpacing: -5,
                lineHeight: 0.98,
              }}
            >
              Jarvis
            </Interactive.Div>
          </Reveal>
          <Reveal from={32} distance={0}>
            <div
              style={{
                marginTop: 23,
                color: THEME.muted,
                fontSize: 24,
                lineHeight: 1.45,
              }}
            >
              One assistant. Your voice, text, and workday.
            </div>
          </Reveal>
          <Reveal from={56} distance={0}>
            <Interactive.Div
              name="Start a conversation call to action"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 15,
                marginTop: 34,
                padding: "19px 27px",
                border: "1px solid rgba(255,194,71,0.52)",
                borderRadius: 999,
                background: THEME.gold,
                color: "#1a1206",
                boxShadow:
                  "0 0 35px rgba(255,194,71,0.22), 0 16px 42px rgba(0,0,0,0.24)",
                fontSize: 18,
                fontWeight: 750,
              }}
            >
              Start a conversation →
              <StatusDot color="#1a1206" size={7} />
            </Interactive.Div>
          </Reveal>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const JarvisEverydayPromo: React.FC = () => (
  <AbsoluteFill
    style={{
      overflow: "hidden",
      backgroundColor: THEME.background,
      color: THEME.foreground,
      fontFamily: THEME.sans,
    }}
  >
    <AmbientBackdrop />
    <Sequence
      name="01 — Relatable morning"
      from={EVERYDAY_PROMO_TIMING.morning.from}
      durationInFrames={EVERYDAY_PROMO_TIMING.morning.durationInFrames}
    >
      <MorningScene />
    </Sequence>
    <Sequence
      name="02 — Everyday organization"
      from={EVERYDAY_PROMO_TIMING.organize.from}
      durationInFrames={EVERYDAY_PROMO_TIMING.organize.durationInFrames}
    >
      <OrganizeScene />
    </Sequence>
    <Sequence
      name="03 — Personal projects"
      from={EVERYDAY_PROMO_TIMING.projects.from}
      durationInFrames={EVERYDAY_PROMO_TIMING.projects.durationInFrames}
    >
      <ProjectsScene />
    </Sequence>
    <Sequence
      name="04 — Quiet alerts"
      from={EVERYDAY_PROMO_TIMING.alerts.from}
      durationInFrames={EVERYDAY_PROMO_TIMING.alerts.durationInFrames}
    >
      <AlertScene />
    </Sequence>
    <Sequence
      name="05 — Everyday recap"
      from={EVERYDAY_PROMO_TIMING.recap.from}
      durationInFrames={EVERYDAY_PROMO_TIMING.recap.durationInFrames}
    >
      <RecapScene />
    </Sequence>
    <Sequence
      name="End card — Jarvis"
      from={EVERYDAY_PROMO_TIMING.endCard.from}
      durationInFrames={EVERYDAY_PROMO_TIMING.endCard.durationInFrames}
    >
      <EndCard />
    </Sequence>
  </AbsoluteFill>
);
