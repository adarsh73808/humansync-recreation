import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, DISPLAY_FONT_FAMILY } from "../tokens";
import { Logo } from "../components/Logo";
import { Card } from "../components/Card";
import { ConnectorLine } from "../components/ConnectorLine";
import { headlineStyle, WordReveal } from "../components/TextReveal";

const SUBTEXT =
  "one intelligent workspace built to connect teams, workflows, and productivity in real time";

const TeamConnectedCard: React.FC<{ opacity: number; scale: number }> = ({ opacity, scale }) => (
  <Card x={0} y={0} width={330} opacity={opacity} scale={scale} padding={22}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
      <span style={{ fontSize: 18 }}>👥</span>
      <span style={{ fontWeight: 700, fontSize: 18, color: COLORS.textDark }}>
        Team Connected
      </span>
    </div>
    {[
      ["Olivia Rhye", "Marketing Lead"],
      ["Ava Mitchell", "HR Business Partner"],
      ["Sophie Hale", "Product Manager"],
    ].map(([name, role]) => (
      <div
        key={name}
        style={{ display: "flex", alignItems: "center", padding: "8px 0", borderTop: "1px solid #EEE7F4" }}
      >
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#D8C6EE", marginRight: 10 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.textDark }}>{name}</div>
          <div style={{ fontSize: 12, color: COLORS.textGray }}>{role}</div>
        </div>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: COLORS.green, marginRight: 4 }} />
        <span style={{ fontSize: 11, color: COLORS.textGray }}>Online</span>
      </div>
    ))}
    <div style={{ fontSize: 12, color: COLORS.brandBlue, marginTop: 10 }}>+ 12 more team members</div>
  </Card>
);

const WorkflowsCard: React.FC<{ opacity: number; scale: number }> = ({ opacity, scale }) => (
  <Card x={0} y={0} width={330} opacity={opacity} scale={scale} padding={22}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
      <span style={{ fontSize: 18 }}>🔀</span>
      <span style={{ fontWeight: 700, fontSize: 18, color: COLORS.textDark }}>
        Workflows Automated
      </span>
    </div>
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      {[
        ["❓", "Request", "Submitted"],
        ["📋", "In Review", "Submitted 3h ago"],
        ["💰", "Approved", "Submitted 1h ago"],
        ["✅", "Completed", "Just now"],
      ].map(([icon, label, sub]) => (
        <div key={label as string} style={{ textAlign: "center", width: 70 }}>
          <div style={{ fontSize: 20 }}>{icon}</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.textDark, marginTop: 4 }}>
            {label}
          </div>
          <div style={{ fontSize: 9, color: COLORS.textGray }}>{sub}</div>
        </div>
      ))}
    </div>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: 14,
        paddingTop: 10,
        borderTop: "1px solid #EEE7F4",
        fontSize: 11,
        color: COLORS.textGray,
      }}
    >
      <span>● On track</span>
      <span>12 workflows active ›</span>
    </div>
  </Card>
);

const InsightsCard: React.FC<{ opacity: number; scale: number }> = ({ opacity, scale }) => (
  <Card x={0} y={0} width={330} opacity={opacity} scale={scale} padding={22}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
      <span style={{ fontSize: 18 }}>📈</span>
      <span style={{ fontWeight: 700, fontSize: 18, color: COLORS.textDark }}>
        Productivity Insights
      </span>
    </div>
    {[
      ["Team Efficiency", "+15%", "vs last month"],
      ["Task Completed", "92%", "vs last week"],
      ["Avg. Response Time", "1.6 h", "vs last week"],
    ].map(([label, val, sub]) => (
      <div key={label} style={{ padding: "7px 0" }}>
        <div style={{ fontSize: 12, color: COLORS.textGray }}>{label}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.textDark }}>{val}</span>
          <span style={{ fontSize: 11, color: COLORS.textMuted }}>{sub}</span>
        </div>
      </div>
    ))}
    <div
      style={{
        marginTop: 8,
        background: "#F3ECFB",
        borderRadius: 10,
        padding: "8px 10px",
        fontSize: 11,
        color: COLORS.brandPurple,
      }}
    >
      ✨ Insights updated in real time
    </div>
  </Card>
);

export const Scene4Workspace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A (0-120f): centered logo grows, "Changes that" + typewriter subtext
  // Phase B (120f+): block shrinks/moves left, cards cascade in on the right
  const shiftStart = 118;
  const shiftProgress = spring({
    frame: frame - shiftStart,
    fps,
    config: { damping: 18, stiffness: 90 },
  });

  const logoScale = interpolate(
    spring({ frame, fps, config: { damping: 14 }, durationInFrames: 20 }),
    [0, 1],
    [0.5, 1]
  );

  const blockScale = interpolate(shiftProgress, [0, 1], [1, 0.62]);
  const blockTranslateX = interpolate(shiftProgress, [0, 1], [0, -330]);
  const blockTranslateY = interpolate(shiftProgress, [0, 1], [0, -70]);

  const headingOpacity = interpolate(frame, [8, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cards
  const card1 = spring({ frame: frame - 130, fps, config: { damping: 15 } });
  const card2 = spring({ frame: frame - 150, fps, config: { damping: 15 } });
  const card3 = spring({ frame: frame - 168, fps, config: { damping: 15 } });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 300,
          transform: `translate(-50%, -50%) translate(${blockTranslateX}px, ${blockTranslateY}px) scale(${blockScale})`,
          textAlign: "center",
          width: 700,
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", transform: `scale(${logoScale})` }}>
          <Logo size={110} />
        </div>
        <div style={{ ...headlineStyle, fontSize: 54, opacity: headingOpacity, marginTop: 8 }}>
          Changes that
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 24,
            color: COLORS.textGray,
            fontFamily: DISPLAY_FONT_FAMILY,
            fontStyle: "italic",
            fontWeight: 500,
          }}
        >
          <WordReveal
            frame={frame}
            text={SUBTEXT}
            startFrame={26}
            msPerWord={130}
            italic
          />
        </div>
      </div>

      {/* Connector lines from cards to the small logo badge */}
      <svg width={1242} height={698} style={{ position: "absolute", left: 0, top: 0 }}>
        <ConnectorLine
          d="M 905 130 C 850 130, 830 140, 800 160"
          frame={frame}
          startFrame={135}
          length={200}
        />
        <ConnectorLine
          d="M 905 145 C 870 200, 850 280, 810 330"
          frame={frame}
          startFrame={155}
          length={260}
        />
        <ConnectorLine
          d="M 920 160 C 900 260, 890 350, 870 420"
          frame={frame}
          startFrame={172}
          length={280}
        />
      </svg>

      {/* small logo badge top right, appears once shift happens */}
      <div
        style={{
          position: "absolute",
          right: 95,
          top: 80,
          width: 70,
          height: 70,
          borderRadius: 18,
          background: "linear-gradient(135deg, #A855F7, #6366F1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: interpolate(frame, [120, 132], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          boxShadow: "0 15px 30px -10px rgba(93,42,148,0.5)",
        }}
      >
        <Logo size={34} />
      </div>

      <div
        style={{
          position: "absolute",
          right: 260,
          top: 40,
          opacity: interpolate(card1, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(card1, [0, 1], [30, 0])}px)`,
        }}
      >
        <TeamConnectedCard opacity={1} scale={1} />
      </div>

      <div
        style={{
          position: "absolute",
          right: 260,
          top: 330,
          opacity: interpolate(card2, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(card2, [0, 1], [30, 0])}px)`,
        }}
      >
        <WorkflowsCard opacity={1} scale={1} />
      </div>

      <div
        style={{
          position: "absolute",
          right: -50,
          top: 300,
          opacity: interpolate(card3, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(card3, [0, 1], [30, 0])}px)`,
        }}
      >
        <InsightsCard opacity={1} scale={1} />
      </div>
    </AbsoluteFill>
  );
};
