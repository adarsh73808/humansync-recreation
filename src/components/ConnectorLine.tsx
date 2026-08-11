import React from "react";
import { interpolate } from "remotion";
import { COLORS } from "../tokens";

interface ConnectorLineProps {
  d: string;
  frame: number;
  startFrame: number;
  durationFrames?: number;
  length?: number;
  color?: string;
}

/** A path that "draws itself on" using stroke-dasharray/offset animation */
export const ConnectorLine: React.FC<ConnectorLineProps> = ({
  d,
  frame,
  startFrame,
  durationFrames = 20,
  length = 400,
  color = COLORS.brandPurple,
}) => {
  const progress = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeOpacity={0.55}
      strokeDasharray={length}
      strokeDashoffset={length * (1 - progress)}
    />
  );
};
