import React from "react";

interface LogoProps {
  size?: number;
  opacity?: number;
}

/**
 * The brand mark: two stylised "person" shapes whose arms meet in the
 * middle to form an "M". Left figure is purple, right figure is blue,
 * joined by a gradient in the middle stroke.
 */
export const Logo: React.FC<LogoProps> = ({ size = 100, opacity = 1 }) => {
  const w = size;
  const h = size * 0.72;

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 100 72"
      fill="none"
      style={{ opacity, display: "block" }}
    >
      <defs>
        <linearGradient id="logoGradLeft" x1="0" y1="0" x2="60" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9B3FF0" />
          <stop offset="100%" stopColor="#5A3CF4" />
        </linearGradient>
        <linearGradient id="logoGradRight" x1="40" y1="0" x2="100" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5A3CF4" />
          <stop offset="100%" stopColor="#2F6BFF" />
        </linearGradient>
      </defs>

      {/* Heads */}
      <circle cx="24" cy="10" r="7" fill="url(#logoGradLeft)" />
      <circle cx="76" cy="10" r="7" fill="url(#logoGradRight)" />

      {/* Bodies forming the M-shape: left shoulder down, diagonal to
          center dip, diagonal up to right shoulder, right body down */}
      <path
        d="
          M 11 68
          L 11 40
          C 11 30, 17 23, 26 23
          C 33 23, 37 27, 44 35
          L 50 42
          L 56 35
          C 63 27, 67 23, 74 23
          C 83 23, 89 30, 89 40
          L 89 68
          L 74 68
          L 74 42
          C 74 38, 71 36, 68 36
          C 65.5 36, 64 37.5, 61 41
          L 50 54
          L 39 41
          C 36 37.5, 34.5 36, 32 36
          C 29 36, 26 38, 26 42
          L 26 68
          Z
        "
        fill="url(#logoGradLeft)"
      />
      <path
        d="
          M 50 42
          L 56 35
          C 63 27, 67 23, 74 23
          C 83 23, 89 30, 89 40
          L 89 68
          L 74 68
          L 74 42
          C 74 38, 71 36, 68 36
          C 65.5 36, 64 37.5, 61 41
          L 50 54
          Z
        "
        fill="url(#logoGradRight)"
      />
    </svg>
  );
};

/** Small monochrome/faint version used as a corner watermark */
export const LogoMark: React.FC<LogoProps> = ({ size = 40, opacity = 1 }) => (
  <Logo size={size} opacity={opacity} />
);
