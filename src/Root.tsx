import React from "react";
import { Composition } from "remotion";
import { Template } from "./template";
import { TOTAL_DURATION, FPS } from "./tokens";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Humansync"
      component={Template}
      durationInFrames={TOTAL_DURATION}
      fps={FPS}
      width={1242}
      height={698}
    />
  );
};
