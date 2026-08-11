import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../tokens";
import { Card, StatusIconBadge } from "../components/Card";
import { headlineStyle } from "../components/TextReveal";

const StatCard: React.FC<{ frame: number; delay: number; x: number; icon: string; label: string; value: string; sub: string }> = ({
  frame,
  delay,
  x,
  icon,
  label,
  value,
  sub,
}) => {
  const { fps } = useVideoConfig();
  const entrance = spring({ frame: frame - delay, fps, config: { damping: 15 } });
  const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(entrance, [0, 1], [24, 0]);

  return (
    <div style={{ position: "absolute", left: x, top: 480, opacity, transform: `translateY(${translateY}px)` }}>
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: 12,
          background: "#F3ECFB",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
        }}
      >
        {icon}
      </div>
      <div style={{ fontSize: 15, color: COLORS.textGray, marginTop: 10 }}>{label}</div>
      <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.textDark }}>{value}</div>
      <div style={{ fontSize: 11, color: COLORS.textMuted }}>{sub}</div>
    </div>
  );
};

const FlowCard: React.FC<{
  frame: number;
  delay: number;
  x: number;
  y: number;
  icon: string;
  iconBg: string;
  iconColor: string;
  title: string;
  sub: string;
}> = ({ frame, delay, x, y, icon, iconBg, iconColor, title, sub }) => {
  const { fps } = useVideoConfig();
  const entrance = spring({ frame: frame - delay, fps, config: { damping: 15 } });
  const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateX = interpolate(entrance, [0, 1], [40, 0]);

  return (
    <div style={{ position: "absolute", left: x, top: y, opacity, transform: `translateX(${translateX}px)` }}>
      <Card x={0} y={0} width={230} padding={16}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <StatusIconBadge color={iconColor} bg={iconBg}>
            {icon}
          </StatusIconBadge>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.textDark }}>{title}</div>
            <div style={{ fontSize: 11, color: COLORS.textGray }}>{sub}</div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export const Scene7Faster: React.FC = () => {
  const frame = useCurrentFrame();

  const headline1Opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headline2Opacity = interpolate(frame, [40, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 64, top: 150 }}>
        <div style={{ ...headlineStyle, fontSize: 48, opacity: headline1Opacity }}>
          Faster <span style={{ color: COLORS.brandBlue }}>workflow</span>
        </div>
        <div style={{ ...headlineStyle, fontSize: 48, opacity: headline2Opacity, marginTop: 4 }}>
          Better <span style={{ color: COLORS.brandBlue }}>clarity</span>
        </div>
      </div>

      <StatCard frame={frame} delay={0} x={64} icon="⚡" label="Time Saved" value="120+" sub="hrs this month" />
      <StatCard frame={frame} delay={6} x={200} icon="📈" label="Efficiency" value="35%" sub="increase" />
      <StatCard frame={frame} delay={12} x={340} icon="👥" label="Team Satisfaction" value="98%" sub="positive feedback" />

      <FlowCard frame={frame} delay={70} x={772} y={110} icon="📄" iconBg="#F3E8FF" iconColor="#9333EA" title="New Request" sub="Submit request" />
      <FlowCard frame={frame} delay={30} x={578} y={255} icon="✓" iconBg="#DBEAFE" iconColor="#2563EB" title="Review & Approve" sub="Pending approval" />
      <FlowCard frame={frame} delay={0} x={772} y={255} icon="✨" iconBg="#EDE9FE" iconColor="#7C3AED" title="AI Assignment" sub="Automatically assigned" />
      <FlowCard frame={frame} delay={50} x={985} y={355} icon="↻" iconBg="#DCFCE7" iconColor="#16A34A" title="In Progress" sub="Work in progress" />
      <FlowCard frame={frame} delay={70} x={745} y={445} icon="✓" iconBg="#DCFCE7" iconColor="#16A34A" title="Completed" sub="Task Completed" />
    </AbsoluteFill>
  );
};
