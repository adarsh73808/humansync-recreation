import React from "react";
import { interpolate } from "remotion";
import { COLORS, DISPLAY_FONT_FAMILY } from "../tokens";

/**
 * Reveals an array of words one-by-one (typewriter / staggered fade style),
 * matching the "one intelligent workspace built to connect teams..." and
 * "From smart insights to seamless collaborations" text builds.
 */
export const WordReveal: React.FC<{
  frame: number;
  text: string;
  startFrame: number;
  msPerWord?: number;
  fps?: number;
  style?: React.CSSProperties;
  highlightWords?: string[];
  highlightColor?: string;
  italic?: boolean;
}> = ({
  frame,
  text,
  startFrame,
  msPerWord = 90,
  fps = 30,
  style,
  highlightWords = [],
  highlightColor = COLORS.brandBlue,
  italic = false,
}) => {
  const words = text.split(" ");
  const framesPerWord = (msPerWord / 1000) * fps;

  return (
    <span style={{ fontStyle: italic ? "italic" : "normal", ...style }}>
      {words.map((word, i) => {
        const wordStart = startFrame + i * framesPerWord;
        const opacity = interpolate(frame, [wordStart, wordStart + framesPerWord], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const translateY = interpolate(
          frame,
          [wordStart, wordStart + framesPerWord],
          [8, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        const isHighlighted = highlightWords.some((h) =>
          word.toLowerCase().includes(h.toLowerCase())
        );
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity,
              transform: `translateY(${translateY}px)`,
              color: isHighlighted ? highlightColor : undefined,
              marginRight: "0.28em",
            }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
};

/** Simple fade + slide-up entrance for headline lines */
export const FadeSlideIn: React.FC<{
  frame: number;
  startFrame: number;
  durationFrames?: number;
  distance?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ frame, startFrame, durationFrames = 15, distance = 24, children, style }) => {
  const opacity = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [distance, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) }
  );
  return (
    <div style={{ opacity, transform: `translateY(${translateY}px)`, ...style }}>
      {children}
    </div>
  );
};

export const headlineStyle: React.CSSProperties = {
  fontFamily: DISPLAY_FONT_FAMILY,
  fontWeight: 800,
  color: COLORS.textDark,
  lineHeight: 1.05,
  letterSpacing: -0.5,
};
