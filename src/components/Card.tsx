import React from "react";
import { COLORS, DISPLAY_FONT_FAMILY } from "../tokens";

interface CardProps {
  x: number;
  y: number;
  width: number;
  rotate?: number;
  opacity?: number;
  scale?: number;
  children: React.ReactNode;
  padding?: number;
}

/**
 * A soft, rounded, semi-translucent card with a purple-tinted shadow —
 * the base UI surface reused for every floating card in the video
 * (meeting cards, stat cards, workflow-status cards, chat cards…).
 */
export const Card: React.FC<CardProps> = ({
  x,
  y,
  width,
  rotate = 0,
  opacity = 1,
  scale = 1,
  padding = 20,
  children,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        opacity,
        transform: `translate(-0%, -0%) rotate(${rotate}deg) scale(${scale})`,
        background: COLORS.cardBgSolid,
        borderRadius: 18,
        boxShadow: COLORS.cardShadow,
        border: `1px solid ${COLORS.cardBorder}`,
        padding,
        fontFamily: DISPLAY_FONT_FAMILY,
        boxSizing: "border-box",
      }}
    >
      {children}
    </div>
  );
};

export const StatusIconBadge: React.FC<{
  color: string;
  bg: string;
  children: React.ReactNode;
}> = ({ color, bg, children }) => (
  <div
    style={{
      width: 34,
      height: 34,
      borderRadius: 10,
      background: bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color,
      flexShrink: 0,
    }}
  >
    {children}
  </div>
);
