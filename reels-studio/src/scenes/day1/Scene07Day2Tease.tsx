import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DAY1_PALETTE, DAY1_SCENES } from "../../data/day1-shield-config";
import { BeeBhaiSprite } from "../../components/day1/BeeBhaiSprite";
import {
  DAY1_FONT,
  Day1CaptionBar,
  Day1StageBackdrop,
} from "../../components/day1/Day1Overlays";

const SCENE = DAY1_SCENES[6];

/**
 * Scene 7 (21-24s): Bee waves beside a wall calendar as "DAY 2" flips in.
 */
export const Scene07Day2Tease: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const flip = spring({
    frame: frame - 14,
    fps,
    config: { damping: 12, stiffness: 170 },
  });

  // First half shows DAY 1, flips cleanly past 0.5 into DAY 2
  const flipped = flip >= 0.5;
  const pageScaleY = flipped
    ? interpolate(flip, [0.5, 1], [0.05, 1])
    : interpolate(flip, [0, 0.5], [1, 0.05]);

  return (
    <AbsoluteFill>
      <Day1StageBackdrop />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 230,
          gap: 24,
        }}
      >
        {/* Wall Calendar Flipping Into DAY 2 */}
        <div
          style={{
            width: 560,
            background: DAY1_PALETTE.cardBg,
            border: `5px solid ${DAY1_PALETTE.obsidian}`,
            borderRadius: 36,
            boxShadow: "0 28px 66px rgba(1, 10, 18, 0.18)",
            overflow: "hidden",
          }}
        >
          {/* Calendar Binding Rings Header */}
          <div
            style={{
              height: 84,
              background: DAY1_PALETTE.teal,
              borderBottom: `4px solid ${DAY1_PALETTE.obsidian}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
              padding: "0 50px",
            }}
          >
            {[0, 1, 2, 3].map((ring) => (
              <div
                key={ring}
                style={{
                  width: 24,
                  height: 36,
                  borderRadius: 12,
                  background: DAY1_PALETTE.obsidian,
                }}
              />
            ))}
          </div>

          {/* Flipping Page Body */}
          <div
            style={{
              padding: "42px 32px 46px",
              textAlign: "center",
              transform: `scaleY(${pageScaleY})`,
              transformOrigin: "top center",
              background: flipped ? "#FFFFFF" : DAY1_PALETTE.cardTint,
            }}
          >
            <div
              style={{
                fontFamily: DAY1_FONT,
                fontSize: 24,
                fontWeight: 800,
                color: DAY1_PALETTE.tealMid,
                letterSpacing: 1.8,
              }}
            >
              TOMORROW&apos;S EPISODE
            </div>
            <div
              style={{
                fontFamily: DAY1_FONT,
                fontSize: 102,
                fontWeight: 800,
                color: DAY1_PALETTE.obsidian,
                lineHeight: 1.05,
                marginTop: 8,
              }}
            >
              {flipped ? "DAY 2" : "DAY 1"}
            </div>
            <div
              style={{
                display: "inline-block",
                marginTop: 14,
                background: DAY1_PALETTE.petrolDark,
                color: DAY1_PALETTE.aqua,
                borderRadius: 999,
                padding: "9px 26px",
                fontFamily: DAY1_FONT,
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              {flipped ? "AI ka bhi login!" : "Shield Rule"}
            </div>
          </div>
        </div>

        {/* Bee Bhai Waving Beside Calendar */}
        <BeeBhaiSprite width={350} mode="wave" />
      </AbsoluteFill>

      <Day1CaptionBar text={SCENE.caption} />
    </AbsoluteFill>
  );
};
