import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DAY1_PALETTE, DAY1_SCENES } from "../../data/day1-shield-config";
import { BeeBhaiSprite } from "../../components/day1/BeeBhaiSprite";
import { MrMehtaCharacter, TealShieldSvg } from "../../components/day1/Characters";
import {
  DAY1_FONT,
  Day1CaptionBar,
  Day1StageBackdrop,
  DramatizationTag,
} from "../../components/day1/Day1Overlays";

const SCENE = DAY1_SCENES[5];

/**
 * Scene 6 (18-21s): Mr. Mehta gives a thumbs up; the teal shield glows beside Bee Bhai.
 * Includes "Dramatization" tag.
 */
export const Scene06MehtaControl: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shieldIn = spring({ frame: frame - 3, fps, config: { damping: 14, stiffness: 195 } });
  const mehtaIn = spring({ frame: frame - 6, fps, config: { damping: 15, stiffness: 190 } });

  return (
    <AbsoluteFill>
      <Day1StageBackdrop />
      <DramatizationTag />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 230,
          gap: 24,
        }}
      >
        {/* Hero Glowing Shield + Bee Bhai Card */}
        <div
          style={{
            width: 820,
            background: `linear-gradient(155deg, ${DAY1_PALETTE.petrolDark} 0%, ${DAY1_PALETTE.petrol} 100%)`,
            border: `4px solid ${DAY1_PALETTE.obsidian}`,
            borderRadius: 36,
            padding: "28px 36px",
            boxShadow: "0 28px 66px rgba(1, 10, 18, 0.22)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <span
              style={{
                alignSelf: "flex-start",
                background: DAY1_PALETTE.teal,
                color: DAY1_PALETTE.obsidian,
                borderRadius: 999,
                padding: "7px 20px",
                fontFamily: DAY1_FONT,
                fontSize: 18,
                fontWeight: 800,
              }}
            >
              SAME SPEED · FULL CONTROL
            </span>
            <div
              style={{
                fontFamily: DAY1_FONT,
                fontSize: 36,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.2,
              }}
            >
              Protected Workspace
            </div>
            <div
              style={{
                fontFamily: DAY1_FONT,
                fontSize: 21,
                fontWeight: 700,
                color: DAY1_PALETTE.aqua,
              }}
            >
              Owner visibility + clear rules
            </div>
          </div>

          <div style={{ transform: `scale(${interpolate(shieldIn, [0, 1], [0.82, 1.04])})` }}>
            <TealShieldSvg size={210} glow />
          </div>
        </div>

        {/* Mr. Mehta Thumbs-Up + Bee Bhai Hovering */}
        <div
          style={{
            width: 820,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: `scale(${mehtaIn})`,
            }}
          >
            <MrMehtaCharacter pose="thumbsUp" size={275} />
            <span
              style={{
                background: DAY1_PALETTE.cardBg,
                border: `2.5px solid ${DAY1_PALETTE.teal}`,
                color: DAY1_PALETTE.obsidian,
                borderRadius: 999,
                padding: "7px 22px",
                fontFamily: DAY1_FONT,
                fontSize: 20,
                fontWeight: 800,
                marginTop: -6,
              }}
            >
              Mr. Mehta 👍
            </span>
          </div>

          <BeeBhaiSprite width={330} mode="hover" flipX />
        </div>
      </AbsoluteFill>

      <Day1CaptionBar text={SCENE.caption} />
    </AbsoluteFill>
  );
};
