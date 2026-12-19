import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DAY1_PALETTE, DAY1_SCENES } from "../../data/day1-shield-config";
import { BeeBhaiSprite } from "../../components/day1/BeeBhaiSprite";
import {
  DAY1_FONT,
  Day1CaptionBar,
  Day1StageBackdrop,
} from "../../components/day1/Day1Overlays";

const SCENE = DAY1_SCENES[2];

/**
 * Scene 3 (06-11s): Bee Bhai points at a wall news-style card reading
 * "Samsung · May 2023 · Reported". Zero company logos anywhere.
 */
export const Scene03SamsungNews: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame: frame - 2, fps, config: { damping: 14, stiffness: 195 } });
  const pointerBob = Math.sin(frame * 0.3) * 10;

  return (
    <AbsoluteFill>
      <Day1StageBackdrop />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 240,
          gap: 18,
        }}
      >
        {/* Clean Wall News-Style Card (No company logos) */}
        <div
          style={{
            width: 820,
            background: DAY1_PALETTE.cardBg,
            border: `4px solid ${DAY1_PALETTE.obsidian}`,
            borderRadius: 34,
            boxShadow: "0 26px 64px rgba(1, 10, 18, 0.16)",
            overflow: "hidden",
            transform: `scale(${interpolate(cardIn, [0, 1], [0.92, 1])})`,
          }}
        >
          {/* Newspaper Masthead */}
          <div
            style={{
              background: DAY1_PALETTE.petrolDark,
              padding: "18px 30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `3px solid ${DAY1_PALETTE.teal}`,
            }}
          >
            <span
              style={{
                fontFamily: DAY1_FONT,
                fontSize: 22,
                fontWeight: 800,
                color: DAY1_PALETTE.aqua,
                letterSpacing: 1.4,
              }}
            >
              TECH INCIDENT BRIEF
            </span>
            <span
              style={{
                background: DAY1_PALETTE.teal,
                color: DAY1_PALETTE.obsidian,
                borderRadius: 999,
                padding: "5px 16px",
                fontFamily: DAY1_FONT,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              WALL REPORT
            </span>
          </div>

          <div style={{ padding: "28px 34px 32px" }}>
            <div
              style={{
                fontFamily: DAY1_FONT,
                fontSize: 40,
                fontWeight: 800,
                color: DAY1_PALETTE.obsidian,
                lineHeight: 1.18,
              }}
            >
              Samsung · May 2023 · Reported
            </div>

            {/* Generic newspaper editorial summary + abstract text blocks (no logos) */}
            <div
              style={{
                marginTop: 20,
                background: DAY1_PALETTE.cardTint,
                border: `2px solid ${DAY1_PALETTE.border}`,
                borderRadius: 20,
                padding: "20px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  fontFamily: DAY1_FONT,
                  fontSize: 23,
                  fontWeight: 800,
                  color: DAY1_PALETTE.petrolDark,
                }}
              >
                Internal code pasted into public AI tools → Public AI access banned.
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ flex: 1.4, height: 14, borderRadius: 7, background: DAY1_PALETTE.border }} />
                <div style={{ flex: 1, height: 14, borderRadius: 7, background: DAY1_PALETTE.teal, opacity: 0.45 }} />
              </div>
              <div style={{ width: "76%", height: 14, borderRadius: 7, background: DAY1_PALETTE.border }} />
            </div>
          </div>
        </div>

        {/* Bee Bhai Pointing Upward at Card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <BeeBhaiSprite width={350} mode="hover" baseRotate={-4} />
          <div
            style={{
              background: DAY1_PALETTE.teal,
              border: `3.5px solid ${DAY1_PALETTE.obsidian}`,
              borderRadius: 24,
              padding: "16px 24px",
              fontFamily: DAY1_FONT,
              fontSize: 26,
              fontWeight: 800,
              color: DAY1_PALETTE.obsidian,
              boxShadow: "0 14px 32px rgba(1, 10, 18, 0.14)",
              transform: `translateY(${pointerBob}px)`,
            }}
          >
            ☝ Read That Date
          </div>
        </div>
      </AbsoluteFill>

      <Day1CaptionBar text={SCENE.caption} />
    </AbsoluteFill>
  );
};
