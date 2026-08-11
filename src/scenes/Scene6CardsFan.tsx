import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../tokens";
import { Card } from "../components/Card";
import { headlineStyle } from "../components/TextReveal";

const FanCard: React.FC<{
  frame: number;
  delay: number;
  x: number;
  y: number;
  width: number;
  children: React.ReactNode;
}> = ({ frame, delay, x, y, width, children }) => {
  const { fps } = useVideoConfig();
  const entrance = spring({ frame: frame - delay, fps, config: { damping: 15 } });
  const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(entrance, [0, 1], [24, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <Card x={0} y={0} width={width} padding={18}>
        {children}
      </Card>
    </div>
  );
};

export const Scene6CardsFan: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "42%",
          transform: "translate(-50%, -50%)",
          width: 480,
          textAlign: "center",
        }}
      >
        <div style={{ ...headlineStyle, fontSize: 32 }}>
          From <span style={{ color: COLORS.brandBlue }}>smart insights</span>
          <br />
          to seamless collaborations
        </div>
      </div>

      <FanCard frame={frame} delay={0} x={64} y={80} width={370}>
        <div style={{ fontWeight: 700, fontSize: 17, color: COLORS.textDark }}>
          Workload Balance
        </div>
        <div style={{ fontSize: 13, color: COLORS.textGray, marginTop: 4 }}>
          Marketing team is overloaded by 32%
        </div>
        <div
          style={{
            height: 60,
            marginTop: 10,
            background:
              "linear-gradient(180deg, rgba(139,92,246,0.35) 0%, rgba(139,92,246,0) 100%)",
            borderRadius: 8,
            clipPath: "polygon(0 60%, 20% 40%, 40% 55%, 60% 20%, 80% 45%, 100% 0, 100% 100%, 0 100%)",
          }}
        />
        <div style={{ fontSize: 13, color: COLORS.brandBlue, marginTop: 8, fontWeight: 600 }}>
          View details ›
        </div>
      </FanCard>

      <FanCard frame={frame} delay={8} x={840} y={40} width={340}>
        <div style={{ fontWeight: 700, fontSize: 17, color: COLORS.textDark }}>
          Team Collaboration
        </div>
        {[
          ["Olivia Rhye", "@team Please review the update plan", "2m ago"],
          ["Ava Mitchell", "Looks good! Approved", "5m ago"],
          ["Sophie Hale", "I will take care of the next steps.", "8m ago"],
        ].map(([name, msg, time]) => (
          <div key={name as string} style={{ marginTop: 10, borderTop: "1px solid #EEE7F4", paddingTop: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.textDark }}>{name}</span>
              <span style={{ fontSize: 10, color: COLORS.textMuted }}>{time}</span>
            </div>
            <div style={{ fontSize: 12, color: COLORS.textGray }}>{msg}</div>
          </div>
        ))}
      </FanCard>

      <FanCard frame={frame} delay={14} x={130} y={470} width={190}>
        <div style={{ fontSize: 13, color: COLORS.textGray }}>Task Completed</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.green, marginTop: 4 }}>
          ↗ 18%
        </div>
        <div style={{ fontSize: 11, color: COLORS.textMuted }}>vs last week</div>
      </FanCard>

      <FanCard frame={frame} delay={20} x={370} y={450} width={190}>
        <div style={{ fontSize: 13, color: COLORS.textGray }}>On-time Delivery</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.green, marginTop: 4 }}>
          ↗ 24%
        </div>
        <div style={{ fontSize: 11, color: COLORS.textMuted }}>vs last month</div>
      </FanCard>
    </AbsoluteFill>
  );
};
