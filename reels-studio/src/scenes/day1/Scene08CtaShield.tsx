import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DAY1_PALETTE, DAY1_SCENES } from "../../data/day1-shield-config";
import { BeeBhaiSprite } from "../../components/day1/BeeBhaiSprite";
import {
  DAY1_FONT,
  Day1CaptionBar,
  Day1StageBackdrop,
} from "../../components/day1/Day1Overlays";

const SCENE = DAY1_SCENES[7];

/**
 * Scene 8 (24-27s): Bee Bhai points down at a bold CTA button reading "Comment: SHIELD".
 */
export const Scene08CtaShield: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const btnIn = spring({ frame: frame - 6, fps, config: { damping: 12, stiffness: 200 } });
  const btnPulse = 1 + Math.sin(frame * 0.28) * 0.035;
  const arrowBob = Math.sin(frame * 0.35) * 10;

  return (
    <AbsoluteFill>
      <Day1StageBackdrop />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 230,
          gap: 18,
        }}
      >
        {/* Top Tag */}
        <div
          style={{
            background: DAY1_PALETTE.petrolDark,
            border: `2.5px solid ${DAY1_PALETTE.teal}`,
            color: DAY1_PALETTE.aqua,
            borderRadius: 999,
            padding: "9px 26px",
            fontFamily: DAY1_FONT,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 0.8,
          }}
        >
          FREE TEAM AI CHECK
        </div>

        {/* Bee Bhai Pointing Down */}
        <BeeBhaiSprite width={380} mode="pointDown" />

        {/* Downward Teal Indicator Arrow */}
        <svg
          width="74"
          height="74"
          viewBox="0 0 74 74"
          style={{ transform: `translateY(${arrowBob}px)` }}
        >
          <path
            d="M37 8 V54 M17 36 L37 58 L57 36"
            fill="none"
            stroke={DAY1_PALETTE.obsidian}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M37 8 V54 M17 36 L37 58 L57 36"
            fill="none"
            stroke={DAY1_PALETTE.teal}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Big Bold CTA Button: "Comment: SHIELD" */}
        <div
          style={{
            background: DAY1_PALETTE.teal,
            border: `5px solid ${DAY1_PALETTE.obsidian}`,
            borderRadius: 999,
            padding: "24px 62px",
            boxShadow: "0 24px 54px rgba(2, 171, 177, 0.36)",
            transform: `scale(${interpolate(btnIn, [0, 1], [0.75, 1]) * btnPulse})`,
          }}
        >
          <span
            style={{
              fontFamily: DAY1_FONT,
              fontSize: 48,
              fontWeight: 800,
              color: DAY1_PALETTE.obsidian,
              letterSpacing: 0.6,
            }}
          >
            Comment: SHIELD
          </span>
        </div>
      </AbsoluteFill>

      <Day1CaptionBar text={SCENE.caption} />
    </AbsoluteFill>
  );
};
