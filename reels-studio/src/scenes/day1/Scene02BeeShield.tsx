import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DAY1_PALETTE, DAY1_SCENES } from "../../data/day1-shield-config";
import { BeeBhaiSprite } from "../../components/day1/BeeBhaiSprite";
import {
  MrMehtaCharacter,
  RiyaCharacter,
  TealShieldSvg,
} from "../../components/day1/Characters";
import {
  DAY1_FONT,
  Day1CaptionBar,
  Day1StageBackdrop,
  DramatizationTag,
} from "../../components/day1/Day1Overlays";

const SCENE = DAY1_SCENES[1];

/**
 * Scene 2 (03-06s): Bee Bhai zooms in holding teal shield, buzzing/shaking.
 * Riya and Mr. Mehta flinch in reaction.
 */
export const Scene02BeeShield: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shieldPop = spring({ frame: frame - 3, fps, config: { damping: 11, stiffness: 220 } });
  const shakeX = Math.sin(frame * 1.9) * 6;
  const flinchSlide = spring({ frame, fps, config: { damping: 13, stiffness: 210 } });

  return (
    <AbsoluteFill>
      <Day1StageBackdrop />
      <DramatizationTag />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 230,
        }}
      >
        {/* Top Hero: Bee Bhai + Teal Shield */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            transform: `translateX(${shakeX}px)`,
            marginBottom: 18,
          }}
        >
          {/* Buzz Motion Speed Arcs */}
          <div
            style={{
              position: "absolute",
              top: -12,
              left: "50%",
              transform: "translateX(-50%)",
              background: DAY1_PALETTE.teal,
              color: DAY1_PALETTE.obsidian,
              border: `3px solid ${DAY1_PALETTE.obsidian}`,
              borderRadius: 999,
              padding: "8px 24px",
              fontFamily: DAY1_FONT,
              fontSize: 22,
              fontWeight: 800,
              zIndex: 12,
            }}
          >
            BZZZ! STOP!
          </div>

          <BeeBhaiSprite width={390} mode="zoomIn" />

          <div
            style={{
              marginLeft: -48,
              marginTop: 72,
              transform: `scale(${interpolate(shieldPop, [0, 1], [0.4, 1.05])}) rotate(-6deg)`,
              zIndex: 10,
            }}
          >
            <TealShieldSvg size={200} glow />
          </div>
        </div>

        {/* Bottom Pair: Riya & Mr. Mehta Flinching */}
        <div
          style={{
            width: 840,
            background: DAY1_PALETTE.cardBg,
            border: `3px solid ${DAY1_PALETTE.border}`,
            borderRadius: 34,
            padding: "20px 36px 8px",
            boxShadow: "0 20px 50px rgba(1, 10, 18, 0.12)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: `translateX(${interpolate(flinchSlide, [0, 1], [16, -12])}px)`,
            }}
          >
            <RiyaCharacter pose="flinch" size={235} />
            <span
              style={{
                fontFamily: DAY1_FONT,
                fontSize: 20,
                fontWeight: 800,
                color: DAY1_PALETTE.petrolDark,
                marginBottom: 8,
              }}
            >
              Riya
            </span>
          </div>

          <div
            style={{
              alignSelf: "center",
              background: DAY1_PALETTE.cardTint,
              border: `2.5px solid ${DAY1_PALETTE.teal}`,
              borderRadius: 20,
              padding: "12px 22px",
              fontFamily: DAY1_FONT,
              fontSize: 24,
              fontWeight: 800,
              color: DAY1_PALETTE.obsidian,
            }}
          >
            ⚡ Hold On!
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: `translateX(${interpolate(flinchSlide, [0, 1], [-16, 12])}px)`,
            }}
          >
            <MrMehtaCharacter pose="flinch" size={235} />
            <span
              style={{
                fontFamily: DAY1_FONT,
                fontSize: 20,
                fontWeight: 800,
                color: DAY1_PALETTE.petrolDark,
                marginBottom: 8,
              }}
            >
              Mr. Mehta
            </span>
          </div>
        </div>
      </AbsoluteFill>

      <Day1CaptionBar text={SCENE.caption} />
    </AbsoluteFill>
  );
};
