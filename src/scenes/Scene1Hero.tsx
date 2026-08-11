import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, DISPLAY_FONT_FAMILY } from "../tokens";
import { Logo } from "../components/Logo";
import { Card } from "../components/Card";
import { headlineStyle } from "../components/TextReveal";

const MeetingCard: React.FC<{
  frame: number;
  delay: number;
  x: number;
  y: number;
  rotate: number;
  width: number;
  title: string;
  subtitle: string;
  showAvatars?: boolean;
  extraLine?: string;
}> = ({ frame, delay, x, y, rotate, width, title, subtitle, showAvatars, extraLine }) => {
  const { fps } = useVideoConfig();
  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 90, mass: 0.9 },
  });
  const translateX = interpolate(entrance, [0, 1], [220, 0]);
  const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        transform: `translateX(${translateX}px) rotate(${rotate}deg)`,
      }}
    >
      <Card x={0} y={0} width={width} padding={22}>
        <div
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: COLORS.textDark,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 16, color: COLORS.textGray, marginTop: 4 }}>
          {subtitle}
        </div>
        {extraLine && (
          <div style={{ fontSize: 15, color: COLORS.textGray, marginTop: 6 }}>
            {extraLine}
          </div>
        )}
        {showAvatars && (
          <div style={{ display: "flex", alignItems: "center", marginTop: 10 }}>
            {["#C084FC", "#F472B6", "#60A5FA", "#FBBF24"].map((c, i) => (
              <div
                key={i}
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: c,
                  marginLeft: i === 0 ? 0 : -8,
                  border: "2px solid white",
                }}
              />
            ))}
            <span style={{ fontSize: 14, color: COLORS.textGray, marginLeft: 8 }}>+2</span>
          </div>
        )}
      </Card>
    </div>
  );
};

export const Scene1Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const line1Opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Progress = spring({ frame: frame - 4, fps, config: { damping: 14 } });
  const line2Opacity = interpolate(frame, [4, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtextOpacity = interpolate(frame, [40, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 62, top: 36 }}>
        <Logo size={56} opacity={logoOpacity} />
      </div>

      <div style={{ position: "absolute", left: 64, top: 190, width: 620 }}>
        <div
          style={{
            ...headlineStyle,
            fontSize: 58,
            opacity: line1Opacity,
          }}
        >
          Modern teams
        </div>
        <div
          style={{
            ...headlineStyle,
            fontSize: 58,
            color: COLORS.brandBlue,
            opacity: line2Opacity,
            transform: `translateY(${interpolate(line2Progress, [0, 1], [16, 0])}px)`,
          }}
        >
          move fast
        </div>
        <div
          style={{
            ...headlineStyle,
            fontWeight: 500,
            fontSize: 26,
            color: COLORS.textGray,
            marginTop: 14,
            opacity: subtextOpacity,
            fontFamily: DISPLAY_FONT_FAMILY,
          }}
        >
          but workflow still feels
        </div>
      </div>

      <MeetingCard
        frame={frame}
        delay={48}
        x={790}
        y={90}
        rotate={4}
        width={390}
        title="Marketing Review"
        subtitle="Today, 2:00 PM"
        showAvatars
      />
      <MeetingCard
        frame={frame}
        delay={54}
        x={750}
        y={255}
        rotate={2.5}
        width={400}
        title="Meetings"
        subtitle=""
        extraLine="Team Sync Meeting starts in 10 min"
      />
      <MeetingCard
        frame={frame}
        delay={60}
        x={480}
        y={455}
        rotate={-2}
        width={480}
        title="Project Kickoff"
        subtitle="Today, 10:00 AM"
      />
    </AbsoluteFill>
  );
};
