import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, DISPLAY_FONT_FAMILY } from "../tokens";
import { Logo } from "../components/Logo";

export const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoFaintOpacity = interpolate(frame, [0, 15], [0, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoFullOpacity = interpolate(frame, [20, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const wordmarkEntrance = spring({ frame: frame - 10, fps, config: { damping: 14 } });
  const wordmarkOpacity = interpolate(frame, [10, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const aiOpacity = interpolate(frame, [26, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoScale = interpolate(wordmarkEntrance, [0, 1], [0.85, 1]);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) scale(${logoScale})`,
          textAlign: "center",
        }}
      >
        <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
          <div style={{ position: "absolute", opacity: logoFaintOpacity }}>
            <Logo size={110} />
          </div>
          <div style={{ opacity: logoFullOpacity }}>
            <Logo size={110} />
          </div>
        </div>

        <div
          style={{
            marginTop: 14,
            fontFamily: DISPLAY_FONT_FAMILY,
            fontWeight: 800,
            fontSize: 56,
            opacity: wordmarkOpacity,
            background: COLORS.brandGradient,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Humansync
          <span style={{ color: COLORS.textDark, opacity: aiOpacity, marginLeft: 14 }}>AI</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
