import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../tokens";
import { headlineStyle, WordReveal } from "../components/TextReveal";

export const Scene5Insights: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Text starts centered, then shrinks + moves to upper-left later in the scene
  const shiftStart = 90;
  const shiftProgress = spring({
    frame: frame - shiftStart,
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const scale = interpolate(shiftProgress, [0, 1], [1, 0.62]);
  const translateX = interpolate(shiftProgress, [0, 1], [0, -330]);
  const translateY = interpolate(shiftProgress, [0, 1], [0, -170]);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "48%",
          transform: `translate(-50%, -50%) translate(${translateX}px, ${translateY}px) scale(${scale})`,
          width: 780,
          textAlign: "center",
        }}
      >
        <div style={{ ...headlineStyle, fontSize: 50 }}>
          <WordReveal
            frame={frame}
            text="From smart insights"
            startFrame={0}
            msPerWord={140}
            highlightWords={["smart", "insights"]}
            highlightColor={COLORS.brandBlue}
          />
        </div>
        <div style={{ ...headlineStyle, fontSize: 50, marginTop: 2 }}>
          <WordReveal
            frame={frame}
            text="to seamless collaborations"
            startFrame={22}
            msPerWord={140}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
