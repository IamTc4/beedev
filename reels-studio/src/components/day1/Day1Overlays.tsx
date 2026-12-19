import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont as loadSans } from "@remotion/google-fonts/PlusJakartaSans";
import { DAY1_PALETTE } from "../../data/day1-shield-config";

const sans = loadSans("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

export const DAY1_FONT = sans.fontFamily;

export const Day1StageBackdrop: React.FC<{ alertAlpha?: number }> = ({ alertAlpha = 0 }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: DAY1_PALETTE.bgLight,
        backgroundImage: `radial-gradient(${DAY1_PALETTE.border} 2.2px, transparent 2.2px)`,
        backgroundSize: "34px 34px",
      }}
    >
      {/* Subtle wall dado band anchored in background for office-room cohesion */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 490,
          background: `linear-gradient(180deg, rgba(227,245,245,0.65) 0%, ${DAY1_PALETTE.cardTint} 100%)`,
          borderTop: `3px solid ${DAY1_PALETTE.border}`,
        }}
      />
      {alertAlpha > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: DAY1_PALETTE.alertRed,
            opacity: alertAlpha,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * Corner tag required strictly on Scenes 1, 2, 5, and 6.
 * Positioned at top: 205, left: 112 (safely inside the middle 80% safe zone).
 */
export const DramatizationTag: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        top: 206,
        left: 112,
        background: DAY1_PALETTE.petrolDark,
        border: `2px solid ${DAY1_PALETTE.teal}`,
        color: "#FFFFFF",
        borderRadius: 999,
        padding: "8px 20px",
        fontFamily: DAY1_FONT,
        fontSize: 20,
        fontWeight: 700,
        letterSpacing: 0.4,
        boxShadow: "0 10px 24px rgba(1, 10, 18, 0.16)",
        zIndex: 25,
      }}
    >
      Dramatization
    </div>
  );
};

/**
 * Bold Hinglish caption kept strictly inside the middle 80% of 1080x1920
 * (horizontal 112px..968px, vertical <= 1660px).
 */
export const Day1CaptionBar: React.FC<{ text: string }> = ({ text }) => {
  const isLong = text.length > 68;
  return (
    <div
      style={{
        position: "absolute",
        left: 112,
        right: 112,
        bottom: 260,
        display: "flex",
        justifyContent: "center",
        zIndex: 30,
      }}
    >
      <div
        style={{
          background: DAY1_PALETTE.obsidian,
          border: `3.5px solid ${DAY1_PALETTE.teal}`,
          borderRadius: 28,
          padding: isLong ? "20px 30px" : "22px 34px",
          boxShadow: "0 18px 42px rgba(1, 10, 18, 0.28)",
          textAlign: "center",
          maxWidth: 856,
        }}
      >
        <span
          style={{
            fontFamily: DAY1_FONT,
            fontSize: isLong ? 34 : 40,
            lineHeight: 1.24,
            fontWeight: 800,
            color: "#FFFFFF",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};

export const TipLabel: React.FC<{ text: string }> = ({ text }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 206,
        right: 112,
        background: DAY1_PALETTE.teal,
        border: `3px solid ${DAY1_PALETTE.obsidian}`,
        color: DAY1_PALETTE.obsidian,
        borderRadius: 999,
        padding: "10px 28px",
        fontFamily: DAY1_FONT,
        fontSize: 28,
        fontWeight: 800,
        letterSpacing: 1.2,
        boxShadow: "0 12px 26px rgba(1, 10, 18, 0.16)",
        zIndex: 25,
      }}
    >
      {text}
    </div>
  );
};
