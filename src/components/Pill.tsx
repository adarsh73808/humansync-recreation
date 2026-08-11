import React from "react";
import { DISPLAY_FONT_FAMILY } from "../tokens";

interface PillProps {
  label: string;
  opacity?: number;
  scale?: number;
  fontSize?: number;
}

/** Rounded pill/badge used for the "Meetings / Tasks / Communication..." row */
export const Pill: React.FC<PillProps> = ({
  label,
  opacity = 1,
  scale = 1,
  fontSize = 30,
}) => {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: `${fontSize * 0.32}px ${fontSize * 0.75}px`,
        borderRadius: 999,
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(230,215,245,0.75) 100%)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 10px 25px -8px rgba(93,42,148,0.35)",
        fontFamily: DISPLAY_FONT_FAMILY,
        fontWeight: 700,
        fontSize,
        color: "#1E1830",
        opacity,
        transform: `scale(${scale})`,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
};
