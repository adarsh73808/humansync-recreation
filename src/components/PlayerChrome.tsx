import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

const formatTime = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem.toString().padStart(2, "0")}`;
};

/**
 * Recreates the faux video-player UI baked into the reference recording:
 * a pause icon + cursor, "0:XX / 0:30" timestamp, CC and mute icons,
 * and a progress bar that fills as the video plays.
 */
export const PlayerChrome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  const currentSeconds = frame / fps;
  const totalSeconds = durationInFrames / fps;
  const progress = frame / durationInFrames;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Bottom control bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: height * 0.19,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: `0 ${width * 0.057}px`,
            marginBottom: 18,
          }}
        >
          {/* Pause icon */}
          <div style={{ display: "flex", gap: 4, marginRight: 16 }}>
            <div style={{ width: 6, height: 26, background: "white", borderRadius: 2 }} />
            <div style={{ width: 6, height: 26, background: "white", borderRadius: 2 }} />
          </div>

          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              fontSize: 22,
              color: "white",
            }}
          >
            {formatTime(currentSeconds)}
            <span style={{ color: "rgba(255,255,255,0.55)" }}>
              {" "}
              / {formatTime(totalSeconds)}
            </span>
          </div>

          <div style={{ flex: 1 }} />

          {/* CC icon */}
          <div
            style={{
              width: 34,
              height: 24,
              border: "2px solid white",
              borderRadius: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
              fontWeight: 800,
              color: "white",
              fontFamily: "Inter, sans-serif",
              marginRight: 20,
            }}
          >
            CC
          </div>

          {/* Mute icon */}
          <svg width="26" height="24" viewBox="0 0 26 24" fill="none">
            <path
              d="M2 8H6L12 3V21L6 16H2V8Z"
              fill="white"
            />
            <path
              d="M17 6L24 18M24 6L17 18"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Progress bar */}
        <div
          style={{
            height: 5,
            background: "rgba(255,255,255,0.35)",
            margin: `0 ${width * 0.057}px`,
            borderRadius: 3,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: `${progress * 100}%`,
              background: "rgba(255,255,255,0.85)",
              borderRadius: 3,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: `calc(${progress * 100}% - 8px)`,
              top: -6,
              width: 17,
              height: 17,
              borderRadius: "50%",
              background: "white",
              boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
