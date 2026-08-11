import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../tokens";
import { Logo } from "../components/Logo";
import { Pill } from "../components/Pill";
import { headlineStyle, WordReveal } from "../components/TextReveal";

const ORBIT_ICONS: { emoji: string; angle: number; ring: number; delay: number; bg: string }[] = [
  { emoji: "📁", angle: -60, ring: 1, delay: 0, bg: "#F3E8FF" },
  { emoji: "🗂️", angle: 20, ring: 1, delay: 4, bg: "#FEF3C7" },
  { emoji: "📊", angle: 90, ring: 2, delay: 8, bg: "#DCFCE7" },
  { emoji: "💬", angle: 160, ring: 1, delay: 12, bg: "#DBEAFE" },
  { emoji: "✉️", angle: -140, ring: 2, delay: 16, bg: "#FEE2E2" },
];

const OrbitIcon: React.FC<{
  frame: number;
  delay: number;
  angle: number;
  ring: number;
  bg: string;
  emoji: string;
  cx: number;
  cy: number;
}> = ({ frame, delay, angle, ring, bg, emoji, cx, cy }) => {
  const { fps } = useVideoConfig();
  const radius = ring === 1 ? 165 : 235;
  const rad = (angle * Math.PI) / 180;
  const x = cx + radius * Math.cos(rad);
  const y = cy + radius * Math.sin(rad);

  const entrance = spring({ frame: frame - delay, fps, config: { damping: 12 } });
  const opacity = interpolate(frame - delay, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(entrance, [0, 1], [0.3, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: x - 28,
        top: y - 28,
        width: 56,
        height: 56,
        borderRadius: 16,
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 26,
        opacity,
        transform: `scale(${scale})`,
        boxShadow: "0 10px 22px -8px rgba(93,42,148,0.35)",
      }}
    >
      {emoji}
    </div>
  );
};

export const Scene3Everything: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = 890;
  const cy = 330;

  const pillsScale = interpolate(frame, [0, 10], [1, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pillsOpacity = interpolate(frame, [0, 10], [1, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headlineOpacity = interpolate(frame, [2, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const circleScale = spring({ frame, fps, config: { damping: 15 }, durationInFrames: 25 });
  const logoScale = interpolate(circleScale, [0, 1], [0.6, 1]);

  const dashRotate = interpolate(frame, [0, 90], [0, 40]);

  return (
    <AbsoluteFill>
      {/* pills row, shrunk to top-left */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 400,
          transform: `scale(${pillsScale})`,
          transformOrigin: "left center",
          opacity: pillsOpacity,
          display: "flex",
          gap: 10,
        }}
      >
        <Pill label="Meetings" fontSize={22} />
        <Pill label="Tasks" fontSize={22} />
        <Pill label="Communication" fontSize={22} />
        <Pill label="Operations" fontSize={22} />
      </div>

      <div style={{ position: "absolute", left: 64, top: 190, width: 560, opacity: headlineOpacity }}>
        <div style={{ ...headlineStyle, fontSize: 50 }}>Everything</div>
        <div style={{ ...headlineStyle, fontSize: 50, marginTop: 4 }}>
          <WordReveal
            frame={frame}
            text="scattered across different"
            startFrame={10}
            msPerWord={160}
            highlightWords={["scattered"]}
            highlightColor={COLORS.brandBlue}
          />
        </div>
      </div>

      {/* Orbit rings */}
      <svg
        width={700}
        height={700}
        style={{ position: "absolute", left: cx - 350, top: cy - 350 }}
      >
        <g transform={`rotate(${dashRotate} 350 350)`}>
          <circle cx={350} cy={350} r={165} fill="none" stroke="#B98FDE" strokeDasharray="4 8" strokeOpacity={0.6} />
          <circle cx={350} cy={350} r={235} fill="none" stroke="#B98FDE" strokeDasharray="4 8" strokeOpacity={0.4} />
        </g>
      </svg>

      {ORBIT_ICONS.map((icon, i) => (
        <OrbitIcon key={i} frame={frame} cx={cx} cy={cy} {...icon} />
      ))}

      {/* Central logo circle */}
      <div
        style={{
          position: "absolute",
          left: cx - 110,
          top: cy - 110,
          width: 220,
          height: 220,
          borderRadius: "50%",
          background: "radial-gradient(circle at 40% 35%, #FBF3FF 0%, #EBCFFA 100%)",
          boxShadow: "0 25px 60px -15px rgba(93,42,148,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${logoScale})`,
        }}
      >
        <Logo size={90} />
      </div>
    </AbsoluteFill>
  );
};
