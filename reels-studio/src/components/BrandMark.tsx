import React from "react";
import { FONT_SANS, THEME } from "../theme";

export const BeeMark: React.FC<{ size?: number; color?: string; accent?: string }> = ({
  size = 34,
  color = THEME.ink,
  accent = THEME.cyan,
}) => {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {/* Hexagonal frame */}
      <path
        d="M32 4L56 18V46L32 60L8 46V18L32 4Z"
        stroke={color}
        strokeWidth="4.5"
        strokeLinejoin="round"
        fill="#FFFFFF"
      />
      {/* Left & Right Wings */}
      <ellipse cx="21" cy="28" rx="9" ry="6" transform="rotate(-24 21 28)" fill={accent} opacity={0.9} />
      <ellipse cx="43" cy="28" rx="9" ry="6" transform="rotate(24 43 28)" fill={accent} opacity={0.9} />
      {/* Bee Body */}
      <rect x="26" y="21" width="12" height="24" rx="6" fill={color} />
      {/* Stripes */}
      <rect x="27" y="29" width="10" height="3" rx="1.5" fill={accent} />
      <rect x="27" y="36" width="10" height="3" rx="1.5" fill={accent} />
      {/* Head */}
      <circle cx="32" cy="18" r="4.5" fill={color} />
    </svg>
  );
};

export const DeveloperBeeWatermark: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        top: 68,
        left: 56,
        display: "flex",
        alignItems: "center",
        gap: 10,
        opacity: 0.45,
        pointerEvents: "none",
      }}
    >
      <BeeMark size={30} color="#64748B" accent="#64748B" />
      <span
        style={{
          fontFamily: FONT_SANS,
          fontSize: 26,
          fontWeight: 700,
          color: "#64748B",
          letterSpacing: -0.5,
        }}
      >
        developerbee
      </span>
    </div>
  );
};

export const DeveloperBeeLockup: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        transform: `scale(${scale})`,
      }}
    >
      <BeeMark size={84} color={THEME.ink} accent={THEME.cyan} />
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 78,
          fontWeight: 800,
          color: THEME.ink,
          letterSpacing: -2.5,
          lineHeight: 1,
        }}
      >
        Developer<span style={{ color: THEME.cyan }}>Bee</span>
      </div>
    </div>
  );
};
