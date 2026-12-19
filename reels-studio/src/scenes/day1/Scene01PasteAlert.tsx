import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { DAY1_PALETTE, DAY1_SCENES } from "../../data/day1-shield-config";
import { RiyaCharacter } from "../../components/day1/Characters";
import {
  DAY1_FONT,
  Day1CaptionBar,
  Day1StageBackdrop,
  DramatizationTag,
} from "../../components/day1/Day1Overlays";

const SCENE = DAY1_SCENES[0];

/**
 * Scene 1 (00-03s): Frame 0 already shows active pasting of blurred shapes
 * into a fake free AI chat window + red screen flash. Zero intro/logo/fade-in.
 */
export const Scene01PasteAlert: React.FC = () => {
  const frame = useCurrentFrame();

  // Active red flash starting right on frame 0
  const alertAlpha = 0.14 + 0.16 * Math.abs(Math.cos(frame * 0.42));
  const shakeX = Math.sin(frame * 1.4) * 3.5;
  const cursorDrop = interpolate(frame % 24, [0, 12, 24], [0, 8, 0]);
  const barPulse = 0.8 + 0.2 * Math.sin(frame * 0.35);

  return (
    <AbsoluteFill>
      <Day1StageBackdrop alertAlpha={alertAlpha} />
      <DramatizationTag />

      {/* Center Fake AI Window + Laptop Desk Stage (already visible at frame 0) */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 220,
          transform: `translateX(${shakeX}px)`,
        }}
      >
        {/* Fake Free AI Chat Browser Card */}
        <div
          style={{
            width: 820,
            background: DAY1_PALETTE.cardBg,
            border: `4px solid ${DAY1_PALETTE.alertRed}`,
            borderRadius: 34,
            boxShadow: "0 28px 66px rgba(239, 68, 68, 0.24)",
            overflow: "hidden",
            marginBottom: -28,
            zIndex: 5,
          }}
        >
          {/* Browser Chrome Bar */}
          <div
            style={{
              height: 64,
              background: DAY1_PALETTE.petrolDark,
              padding: "0 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 14, height: 14, borderRadius: 7, background: DAY1_PALETTE.alertRed }} />
              <div style={{ width: 14, height: 14, borderRadius: 7, background: DAY1_PALETTE.aqua }} />
              <div style={{ width: 14, height: 14, borderRadius: 7, background: DAY1_PALETTE.tealMid }} />
              <span
                style={{
                  marginLeft: 14,
                  fontFamily: DAY1_FONT,
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#FFFFFF",
                }}
              >
                Free AI Chat (Public Web)
              </span>
            </div>
            <span
              style={{
                background: DAY1_PALETTE.alertRed,
                color: "#FFFFFF",
                borderRadius: 999,
                padding: "6px 18px",
                fontFamily: DAY1_FONT,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: 0.8,
              }}
            >
              ALERT · PASTE
            </span>
          </div>

          {/* Prompt Window Content */}
          <div style={{ padding: "28px 32px 34px" }}>
            <div
              style={{
                fontFamily: DAY1_FONT,
                fontSize: 20,
                fontWeight: 800,
                color: DAY1_PALETTE.petrol,
                marginBottom: 16,
              }}
            >
              Pasted Client Document Block (Blurred):
            </div>

            {/* Blurred placeholder blocks — NEVER real-looking PAN or Aadhaar characters */}
            <div
              style={{
                background: DAY1_PALETTE.alertRedBg,
                border: `2.5px dashed ${DAY1_PALETTE.alertRed}`,
                borderRadius: 22,
                padding: "22px 26px",
                position: "relative",
                opacity: barPulse,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 14, filter: "blur(5px)" }}>
                <div style={{ width: "86%", height: 26, borderRadius: 999, background: DAY1_PALETTE.petrolDark }} />
                <div style={{ width: "68%", height: 24, borderRadius: 999, background: DAY1_PALETTE.tealMid }} />
                <div style={{ width: "74%", height: 24, borderRadius: 999, background: DAY1_obsidianOrTeal }} />
              </div>

              {/* Active Drop Arrow Overlay */}
              <div
                style={{
                  position: "absolute",
                  right: 26,
                  top: 22 + cursorDrop,
                  background: DAY1_PALETTE.obsidian,
                  color: "#FFFFFF",
                  border: `2.5px solid ${DAY1_PALETTE.alertRed}`,
                  borderRadius: 14,
                  padding: "8px 16px",
                  fontFamily: DAY1_FONT,
                  fontSize: 18,
                  fontWeight: 800,
                }}
              >
                ⬇ PASTED!
              </div>
            </div>
          </div>
        </div>

        {/* Riya Typing at Desk */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 8,
          }}
        >
          <RiyaCharacter pose="typing" size={280} />
          {/* Sleek Desk + Open Laptop Lid */}
          <div
            style={{
              width: 680,
              height: 28,
              borderRadius: 14,
              background: DAY1_PALETTE.petrolDark,
              border: `3px solid ${DAY1_PALETTE.obsidian}`,
              marginTop: -20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 190,
                height: 16,
                borderRadius: 8,
                background: DAY1_PALETTE.teal,
                marginTop: -12,
                border: `3px solid ${DAY1_PALETTE.obsidian}`,
              }}
            />
          </div>
        </div>
      </AbsoluteFill>

      <Day1CaptionBar text={SCENE.caption} />
    </AbsoluteFill>
  );
};

const DAY1_obsidianOrTeal = DAY1_PALETTE.petrol;
