import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../tokens";

/**
 * The reference video uses a soft, angled gradient: near-white on the
 * left, blooming into magenta/purple on the right, with a subtle
 * vignette darkening the top and bottom edges.
 */
export const Background: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(100deg, ${COLORS.bgWhite} 0%, ${COLORS.bgLavender} 45%, ${COLORS.bgMagenta} 78%, ${COLORS.bgPurpleDeep} 100%)`,
      }}
    >
      {/* Vignette: darker top & bottom bands */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(60,45,70,0.28) 0%, rgba(60,45,70,0) 18%, rgba(60,45,70,0) 82%, rgba(60,45,70,0.32) 100%)",
        }}
      />
      {children}
    </AbsoluteFill>
  );
};
