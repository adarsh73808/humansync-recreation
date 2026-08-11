import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Pill } from "../components/Pill";

const PILL_LABELS = ["Meetings", "Tasks", "Communication", "Operations"];
const PILL_DELAY_FRAMES = 24; // stagger between each pill appearing

export const Scene2Pills: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 16,
        }}
      >
        {PILL_LABELS.map((label, i) => {
          const delay = i * PILL_DELAY_FRAMES;
          const entrance = spring({
            frame: frame - delay,
            fps,
            config: { damping: 14, stiffness: 120, mass: 0.7 },
          });
          const opacity = interpolate(frame - delay, [0, 8], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const scale = interpolate(entrance, [0, 1], [0.6, 1]);
          return (
            <div key={label} style={{ opacity }}>
              <Pill label={label} scale={scale} fontSize={32} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
