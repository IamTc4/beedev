import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { DAY1_PALETTE, DAY1_SCENES } from "../../data/day1-shield-config";
import { BeeBhaiSprite } from "../../components/day1/BeeBhaiSprite";
import {
  DAY1_FONT,
  Day1CaptionBar,
  Day1StageBackdrop,
  TipLabel,
} from "../../components/day1/Day1Overlays";

const SCENE = DAY1_SCENES[3];

/**
 * Scene 4 (11-14s): Label "TIP 1". Bee Bhai with magnifying glass inspecting a wall
 * board of generic flat AI/work tool icons (zero vendor logos).
 */
export const Scene04Tip1Audit: React.FC = () => {
  const frame = useCurrentFrame();

  // Smooth horizontal sweep for magnifying glass across the 6 generic tool cards
  const glassX = interpolate(Math.sin(frame * 0.12), [-1, 1], [-180, 180]);
  const glassY = Math.cos(frame * 0.16) * 28;

  const tools = [
    { name: "Public Chat", glyph: "💬" },
    { name: "Notes Bot", glyph: "📝" },
    { name: "Sheet Helper", glyph: "📊" },
    { name: "Code Tool", glyph: "⌨️" },
    { name: "PDF Reader", glyph: "📄" },
    { name: "Mail Drafts", glyph: "✉️" },
  ];

  return (
    <AbsoluteFill>
      <Day1StageBackdrop />
      <TipLabel text={SCENE.label ?? "TIP 1"} />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 230,
          gap: 16,
        }}
      >
        {/* Wall Pinboard of Generic Tool Icons */}
        <div
          style={{
            width: 820,
            background: DAY1_PALETTE.cardBg,
            border: `4px solid ${DAY1_PALETTE.obsidian}`,
            borderRadius: 34,
            padding: "26px 28px 30px",
            boxShadow: "0 24px 58px rgba(1, 10, 18, 0.14)",
            position: "relative",
          }}
        >
          <div
            style={{
              fontFamily: DAY1_FONT,
              fontSize: 22,
              fontWeight: 800,
              color: DAY1_PALETTE.petrol,
              marginBottom: 18,
            }}
          >
            Team AI Tools Board (Audit)
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 16,
            }}
          >
            {tools.map((t, idx) => (
              <div
                key={t.name}
                style={{
                  background: idx % 2 === 0 ? DAY1_PALETTE.cardTint : "#FFFFFF",
                  border: `2.5px solid ${DAY1_PALETTE.tealMid}`,
                  borderRadius: 22,
                  padding: "18px 14px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span style={{ fontSize: 38 }}>{t.glyph}</span>
                <span
                  style={{
                    fontFamily: DAY1_FONT,
                    fontSize: 18,
                    fontWeight: 800,
                    color: DAY1_PALETTE.obsidian,
                  }}
                >
                  {t.name}
                </span>
              </div>
            ))}
          </div>

          {/* Sweeping Teal Magnifying Glass Vector */}
          <svg
            width="160"
            height="160"
            viewBox="0 0 160 160"
            style={{
              position: "absolute",
              left: "50%",
              top: "52%",
              transform: `translate(calc(-50% + ${glassX}px), calc(-50% + ${glassY}px)) rotate(-12deg)`,
              pointerEvents: "none",
              filter: "drop-shadow(0 12px 24px rgba(1,10,18,0.22))",
            }}
          >
            <circle
              cx="68"
              cy="68"
              r="46"
              fill={DAY1_PALETTE.aqua}
              fillOpacity="0.28"
              stroke={DAY1_PALETTE.obsidian}
              strokeWidth="9"
            />
            <circle cx="68" cy="68" r="36" fill="none" stroke={DAY1_PALETTE.teal} strokeWidth="5" />
            <line
              x1="102"
              y1="102"
              x2="144"
              y2="144"
              stroke={DAY1_PALETTE.obsidian}
              strokeWidth="14"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Bee Bhai Inspecting */}
        <BeeBhaiSprite width={330} mode="hover" />
      </AbsoluteFill>

      <Day1CaptionBar text={SCENE.caption} />
    </AbsoluteFill>
  );
};
