/**
 * Design tokens extracted from analysis of the reference video.
 * Centralising these keeps every scene/component visually consistent.
 */

export const COLORS = {
  // Brand gradient (logo + accent text)
  brandPurple: "#7B2FF7",
  brandBlue: "#2F6BFF",
  brandGradient: "linear-gradient(120deg, #8B2FE0 0%, #5A3CF4 55%, #2F6BFF 100%)",

  // Background gradient (purple/magenta wash, lighter center-left)
  bgWhite: "#F7F1FC",
  bgLavender: "#E4C9FB",
  bgMagenta: "#C77BEF",
  bgPurpleDeep: "#9B47D6",

  // Text
  textDark: "#171321",
  textGray: "#8B8593",
  textMuted: "#B3ADBD",

  // Card surface
  cardBg: "rgba(255,255,255,0.72)",
  cardBgSolid: "#FBF9FD",
  cardBorder: "rgba(255,255,255,0.6)",
  cardShadow: "0 20px 45px -12px rgba(93, 42, 148, 0.35)",

  // Accent status colors
  green: "#22C55E",
  blue: "#3B82F6",
  purple: "#8B5CF6",
  amber: "#F59E0B",
} as const;

export const FONT_FAMILY =
  "'Inter', 'Poppins', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif";
// Headline / logotype face — the reference uses a rounded geometric sans
export const DISPLAY_FONT_FAMILY =
  "'Poppins', 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif";

export const FPS = 30;

// Scene boundaries in frames (at 30fps), derived from the reference video's
// on-screen player timestamp (0:00 - 0:30).
export const SCENES = {
  hero: { from: 0, to: 4 * FPS }, // 0:00 - 0:04
  pills: { from: 4 * FPS, to: 8 * FPS }, // 0:04 - 0:08
  everything: { from: 8 * FPS, to: 11 * FPS }, // 0:08 - 0:11
  workspace: { from: 11 * FPS, to: 18 * FPS }, // 0:11 - 0:18
  insights: { from: 18 * FPS, to: 22 * FPS }, // 0:18 - 0:22
  cardsFan: { from: 22 * FPS, to: 24 * FPS }, // 0:22 - 0:24
  faster: { from: 24 * FPS, to: 28 * FPS }, // 0:24 - 0:28
  outro: { from: 28 * FPS, to: 30 * FPS }, // 0:28 - 0:30
} as const;

export const TOTAL_DURATION = 30 * FPS; // 900 frames
