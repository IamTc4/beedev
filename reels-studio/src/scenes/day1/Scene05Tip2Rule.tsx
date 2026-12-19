import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DAY1_PALETTE, DAY1_SCENES } from "../../data/day1-shield-config";
import { BeeBhaiSprite } from "../../components/day1/BeeBhaiSprite";
import { RiyaCharacter } from "../../components/day1/Characters";
import {
  DAY1_FONT,
  Day1CaptionBar,
  Day1StageBackdrop,
  DramatizationTag,
  TipLabel,
} from "../../components/day1/Day1Overlays";

const SCENE = DAY1_SCENES[4];

/**
 * Scene 5 (14-18s): Label "TIP 2" + "Dramatization". Bee sticks a 1-page note
 * on the wall; Riya nods; bold green tick pops in.
 */
export const Scene05Tip2Rule: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const noteSlap = spring({ frame: frame - 4, fps, config: { damping: 12, stiffness: 210 } });
  const tickPop = spring({ frame: frame - 26, fps, config: { damping: 10, stiffness: 230 } });

  return (
    <AbsoluteFill>
      <Day1StageBackdrop />
      <DramatizationTag />
      <TipLabel text={SCENE.label ?? "TIP 2"} />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 230,
          gap: 20,
        }}
      >
        {/* Pinned 1-Page Rule Sheet on Wall */}
        <div
          style={{
            width: 780,
            background: DAY1_PALETTE.cardBg,
            border: `4px solid ${DAY1_PALETTE.obsidian}`,
            borderRadius: 32,
            padding: "28px 34px 32px",
            boxShadow: "0 26px 60px rgba(1, 10, 18, 0.16)",
            position: "relative",
            transform: `scale(${interpolate(noteSlap, [0, 1], [1.18, 1])}) rotate(-1deg)`,
          }}
        >
          {/* Top Teal Push-Pin Strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 18,
            }}
          >
            <span
              style={{
                background: DAY1_PALETTE.petrolDark,
                color: DAY1_PALETTE.aqua,
                borderRadius: 999,
                padding: "7px 20px",
                fontFamily: DAY1_FONT,
                fontSize: 18,
                fontWeight: 800,
              }}
            >
              1-PAGE OFFICE RULE
            </span>

            {/* Pop-in Green Tick Circle */}
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 34,
                background: DAY1_PALETTE.okGreen,
                border: `4px solid ${DAY1_PALETTE.obsidian}`,
                color: "#FFFFFF",
                fontFamily: DAY1_FONT,
                fontSize: 38,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${tickPop})`,
                boxShadow: "0 12px 26px rgba(22, 163, 74, 0.30)",
              }}
            >
              ✓
            </div>
          </div>

          <div
            style={{
              fontFamily: DAY1_FONT,
              fontSize: 36,
              fontWeight: 800,
              color: DAY1_PALETTE.obsidian,
              lineHeight: 1.2,
            }}
          >
            No Client Data In Free AI Tools
          </div>

          <div
            style={{
              marginTop: 18,
              background: DAY1_PALETTE.cardTint,
              border: `2.5px solid ${DAY1_PALETTE.teal}`,
              borderRadius: 20,
              padding: "16px 22px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: DAY1_FONT,
                fontSize: 22,
                fontWeight: 800,
                color: DAY1_PALETTE.petrolDark,
              }}
            >
              PAN · Aadhaar · Client Docs → Workspace Only
            </span>
            <span
              style={{
                fontFamily: DAY1_FONT,
                fontSize: 22,
                fontWeight: 800,
                color: DAY1_PALETTE.okGreen,
              }}
            >
              CLEAR ✓
            </span>
          </div>
        </div>

        {/* Bottom Pair: Bee Bhai + Riya Nodding */}
        <div
          style={{
            width: 820,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <BeeBhaiSprite width={330} mode="hover" baseRotate={5} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <RiyaCharacter pose="nod" size={255} />
            <span
              style={{
                background: DAY1_PALETTE.okGreenBg,
                border: `2.5px solid ${DAY1_PALETTE.okGreen}`,
                color: DAY1_PALETTE.okGreen,
                borderRadius: 999,
                padding: "6px 20px",
                fontFamily: DAY1_FONT,
                fontSize: 19,
                fontWeight: 800,
                marginTop: -6,
              }}
            >
              Riya: Got it ✓
            </span>
          </div>
        </div>
      </AbsoluteFill>

      <Day1CaptionBar text={SCENE.caption} />
    </AbsoluteFill>
  );
};
