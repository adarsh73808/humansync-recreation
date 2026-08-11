import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Background } from "./components/Background";
import { PlayerChrome } from "./components/PlayerChrome";
import { SCENES } from "./tokens";
import { Scene1Hero } from "./scenes/Scene1Hero";
import { Scene2Pills } from "./scenes/Scene2Pills";
import { Scene3Everything } from "./scenes/Scene3Everything";
import { Scene4Workspace } from "./scenes/Scene4Workspace";
import { Scene5Insights } from "./scenes/Scene5Insights";
import { Scene6CardsFan } from "./scenes/Scene6CardsFan";
import { Scene7Faster } from "./scenes/Scene7Faster";
import { Scene8Outro } from "./scenes/Scene8Outro";

/**
 * Humansync AI — 30s product recreation.
 * Every scene is a self-contained component placed inside a <Sequence>
 * for its slice of the timeline; the gradient background and fake
 * video-player chrome persist underneath/above for the whole duration.
 */
export const Template: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily: "Inter, sans-serif" }}>
      <Background />

      <Sequence from={SCENES.hero.from} durationInFrames={SCENES.hero.to - SCENES.hero.from}>
        <Scene1Hero />
      </Sequence>

      <Sequence from={SCENES.pills.from} durationInFrames={SCENES.pills.to - SCENES.pills.from}>
        <Scene2Pills />
      </Sequence>

      <Sequence
        from={SCENES.everything.from}
        durationInFrames={SCENES.everything.to - SCENES.everything.from}
      >
        <Scene3Everything />
      </Sequence>

      <Sequence
        from={SCENES.workspace.from}
        durationInFrames={SCENES.workspace.to - SCENES.workspace.from}
      >
        <Scene4Workspace />
      </Sequence>

      <Sequence
        from={SCENES.insights.from}
        durationInFrames={SCENES.insights.to - SCENES.insights.from}
      >
        <Scene5Insights />
      </Sequence>

      <Sequence
        from={SCENES.cardsFan.from}
        durationInFrames={SCENES.cardsFan.to - SCENES.cardsFan.from}
      >
        <Scene6CardsFan />
      </Sequence>

      <Sequence from={SCENES.faster.from} durationInFrames={SCENES.faster.to - SCENES.faster.from}>
        <Scene7Faster />
      </Sequence>

      <Sequence from={SCENES.outro.from} durationInFrames={SCENES.outro.to - SCENES.outro.from}>
        <Scene8Outro />
      </Sequence>

      <PlayerChrome />
    </AbsoluteFill>
  );
};
