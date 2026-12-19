import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { DAY1_PALETTE } from "../../data/day1-shield-config";

type RiyaPose = "typing" | "flinch" | "nod";
type MehtaPose = "flinch" | "thumbsUp";

/**
 * Fictional flat-vector character: Riya (junior accountant, round glasses, teal kurta).
 */
export const RiyaCharacter: React.FC<{ pose?: RiyaPose; size?: number }> = ({
  pose = "typing",
  size = 280,
}) => {
  const frame = useCurrentFrame();

  const bodyTilt =
    pose === "flinch"
      ? -9 + Math.sin(frame * 0.9) * 2.5
      : pose === "nod"
      ? 2 + Math.sin(frame * 0.3) * 2
      : 0;
  const headNod =
    pose === "nod"
      ? Math.sin(frame * 0.35) * 6
      : pose === "flinch"
      ? -6
      : Math.sin(frame * 0.22) * 1.5;
  const handOffset = pose === "typing" ? Math.sin(frame * 0.85) * 4 : 0;

  return (
    <svg width={size} height={Math.round(size * 1.15)} viewBox="0 0 240 276">
      <g transform={`rotate(${bodyTilt} 120 240)`}>
        {/* Kurta Torso + Sleeves */}
        <path
          d="M58 268 C58 192 78 164 120 164 C162 164 182 192 182 268 Z"
          fill={DAY1_PALETTE.teal}
          stroke={DAY1_PALETTE.obsidian}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Kurta Neckline & Collar Trim */}
        <path
          d="M96 166 L120 202 L144 166"
          fill={DAY1_PALETTE.cardTint}
          stroke={DAY1_PALETTE.obsidian}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <line x1="120" y1="202" x2="120" y2="266" stroke={DAY1_PALETTE.petrol} strokeWidth="4" />

        {/* Arms */}
        {pose === "flinch" ? (
          <>
            <path
              d="M66 196 C40 176 32 146 42 128"
              fill="none"
              stroke={DAY1_PALETTE.tealMid}
              strokeWidth="16"
              strokeLinecap="round"
            />
            <circle cx="44" cy="124" r="11" fill="#F4C7A1" stroke={DAY1_PALETTE.obsidian} strokeWidth="4" />
            <path
              d="M174 196 C200 176 208 146 198 128"
              fill="none"
              stroke={DAY1_PALETTE.tealMid}
              strokeWidth="16"
              strokeLinecap="round"
            />
            <circle cx="196" cy="124" r="11" fill="#F4C7A1" stroke={DAY1_PALETTE.obsidian} strokeWidth="4" />
          </>
        ) : (
          <>
            <path
              d={`M64 196 C48 220 56 244 ${76} ${252 + handOffset}`}
              fill="none"
              stroke={DAY1_PALETTE.tealMid}
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d={`M176 196 C192 220 184 244 ${164} ${252 - handOffset}`}
              fill="none"
              stroke={DAY1_PALETTE.tealMid}
              strokeWidth="16"
              strokeLinecap="round"
            />
            <circle cx="78" cy={253 + handOffset} r="10" fill="#F4C7A1" stroke={DAY1_PALETTE.obsidian} strokeWidth="4" />
            <circle cx="162" cy={253 - handOffset} r="10" fill="#F4C7A1" stroke={DAY1_PALETTE.obsidian} strokeWidth="4" />
          </>
        )}

        {/* Head Group */}
        <g transform={`translate(0, ${headNod * 0.4}) rotate(${headNod} 120 118)`}>
          {/* Hair Bun */}
          <circle cx="120" cy="48" r="24" fill={DAY1_PALETTE.obsidian} />
          {/* Hair Cap */}
          <circle cx="120" cy="96" r="46" fill={DAY1_PALETTE.obsidian} />
          {/* Face */}
          <circle cx="120" cy="108" r="39" fill="#F4C7A1" stroke={DAY1_PALETTE.obsidian} strokeWidth="5" />
          {/* Hair Parting Sweep */}
          <path
            d="M80 96 C84 64 156 64 160 96 C144 82 102 82 80 96 Z"
            fill={DAY1_PALETTE.obsidian}
          />
          {/* Round Glasses */}
          <circle cx="104" cy="108" r="13" fill="#FFFFFF" fillOpacity="0.4" stroke={DAY1_PALETTE.petrolDark} strokeWidth="4.2" />
          <circle cx="136" cy="108" r="13" fill="#FFFFFF" fillOpacity="0.4" stroke={DAY1_PALETTE.petrolDark} strokeWidth="4.2" />
          <line x1="117" y1="108" x2="123" y2="108" stroke={DAY1_PALETTE.petrolDark} strokeWidth="4.2" />
          {/* Eyes */}
          <circle cx="104" cy="108" r={pose === "flinch" ? 5 : 4} fill={DAY1_PALETTE.obsidian} />
          <circle cx="136" cy="108" r={pose === "flinch" ? 5 : 4} fill={DAY1_PALETTE.obsidian} />
          {/* Mouth */}
          {pose === "flinch" ? (
            <ellipse cx="120" cy="130" rx="7" ry="9" fill={DAY1_PALETTE.obsidian} />
          ) : (
            <path d="M110 128 Q120 137 130 128" fill="none" stroke={DAY1_PALETTE.obsidian} strokeWidth="4" strokeLinecap="round" />
          )}
        </g>
      </g>
    </svg>
  );
};

/**
 * Fictional flat-vector character: Mr. Mehta (firm owner, neat moustache, collared shirt).
 */
export const MrMehtaCharacter: React.FC<{ pose?: MehtaPose; size?: number }> = ({
  pose = "flinch",
  size = 290,
}) => {
  const frame = useCurrentFrame();

  const bodyTilt = pose === "flinch" ? 8 + Math.sin(frame * 0.9) * 2.5 : Math.sin(frame * 0.18) * 1.5;
  const thumbPop = pose === "thumbsUp" ? Math.sin(frame * 0.3) * 4 : 0;

  return (
    <svg width={size} height={Math.round(size * 1.15)} viewBox="0 0 240 276">
      <g transform={`rotate(${bodyTilt} 120 240)`}>
        {/* Collared Light-Aqua Shirt */}
        <path
          d="M52 268 C52 188 76 160 120 160 C164 160 188 188 188 268 Z"
          fill={DAY1_PALETTE.cardTint}
          stroke={DAY1_PALETTE.obsidian}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Petrol Waistcoat / Vest Side Panels */}
        <path
          d="M64 268 L74 176 L104 196 L104 268 Z"
          fill={DAY1_PALETTE.petrol}
          stroke={DAY1_PALETTE.obsidian}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M176 268 L166 176 L136 196 L136 268 Z"
          fill={DAY1_PALETTE.petrol}
          stroke={DAY1_PALETTE.obsidian}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Collar & Tie */}
        <polygon points="100,162 120,188 140,162" fill="#FFFFFF" stroke={DAY1_PALETTE.obsidian} strokeWidth="4" />
        <polygon points="114,186 126,186 130,248 120,260 110,248" fill={DAY1_PALETTE.tealMid} stroke={DAY1_PALETTE.obsidian} strokeWidth="3.5" />

        {/* Pose Arms */}
        {pose === "thumbsUp" ? (
          <>
            {/* Dark outer sleeve stroke + light shirt fill */}
            <path
              d={`M182 210 C206 198 214 174 206 ${150 + thumbPop}`}
              fill="none"
              stroke={DAY1_PALETTE.obsidian}
              strokeWidth="25"
              strokeLinecap="round"
            />
            <path
              d={`M182 210 C206 198 214 174 206 ${150 + thumbPop}`}
              fill="none"
              stroke={DAY1_PALETTE.cardTint}
              strokeWidth="15"
              strokeLinecap="round"
            />
            {/* Unmistakable side-profile Thumbs-Up Fist */}
            <g transform={`translate(186, ${114 + thumbPop})`}>
              {/* Vertical Thumb on left side of palm */}
              <path
                d="M14 22 L14 7 C14 1 24 1 24 7 L24 22"
                fill="#E8B892"
                stroke={DAY1_PALETTE.obsidian}
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Wide Rounded Palm / Folded Knuckles */}
              <rect x="10" y="20" width="28" height="26" rx="8" fill="#E8B892" stroke={DAY1_PALETTE.obsidian} strokeWidth="4" />
              {/* Three horizontal finger-curl dividers */}
              <line x1="22" y1="27" x2="36" y2="27" stroke={DAY1_PALETTE.obsidian} strokeWidth="3" strokeLinecap="round" />
              <line x1="22" y1="33" x2="36" y2="33" stroke={DAY1_PALETTE.obsidian} strokeWidth="3" strokeLinecap="round" />
              <line x1="22" y1="39" x2="36" y2="39" stroke={DAY1_PALETTE.obsidian} strokeWidth="3" strokeLinecap="round" />
            </g>
          </>
        ) : (
          <>
            <path
              d="M60 198 C34 176 30 144 42 126"
              fill="none"
              stroke={DAY1_PALETTE.obsidian}
              strokeWidth="24"
              strokeLinecap="round"
            />
            <path
              d="M60 198 C34 176 30 144 42 126"
              fill="none"
              stroke={DAY1_PALETTE.cardTint}
              strokeWidth="14"
              strokeLinecap="round"
            />
            <circle cx="44" cy="122" r="11" fill="#E8B892" stroke={DAY1_PALETTE.obsidian} strokeWidth="4" />
          </>
        )}

        {/* Head */}
        <circle cx="120" cy="102" r="41" fill="#E8B892" stroke={DAY1_PALETTE.obsidian} strokeWidth="5" />
        {/* Side-parted Grey-Black Hair */}
        <path
          d="M78 96 C78 58 162 58 162 96 C144 74 96 74 78 96 Z"
          fill={DAY1_PALETTE.midnight}
          stroke={DAY1_PALETTE.obsidian}
          strokeWidth="4"
        />
        {/* Eyebrows & Eyes */}
        <line x1="94" y1="88" x2="110" y2={pose === "flinch" ? 84 : 88} stroke={DAY1_PALETTE.obsidian} strokeWidth="4" strokeLinecap="round" />
        <line x1="130" y1={pose === "flinch" ? 84 : 88} x2="146" y2="88" stroke={DAY1_PALETTE.obsidian} strokeWidth="4" strokeLinecap="round" />
        <circle cx="102" cy="100" r={pose === "flinch" ? 5.5 : 4.2} fill={DAY1_PALETTE.obsidian} />
        <circle cx="138" cy="100" r={pose === "flinch" ? 5.5 : 4.2} fill={DAY1_PALETTE.obsidian} />
        {/* Distinct Neat Handlebar Moustache */}
        <path
          d="M96 122 Q108 112 120 119 Q132 112 144 122 Q132 128 120 124 Q108 128 96 122 Z"
          fill={DAY1_PALETTE.midnight}
        />
        {pose === "thumbsUp" && (
          <path d="M108 131 Q120 139 132 131" fill="none" stroke={DAY1_PALETTE.obsidian} strokeWidth="3.8" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
};

/**
 * Sampled-palette vector Teal Shield with optional radial pulse halo.
 */
export const TealShieldSvg: React.FC<{ size?: number; glow?: boolean }> = ({
  size = 180,
  glow = false,
}) => {
  const frame = useCurrentFrame();
  const haloScale = glow ? 1 + Math.sin(frame * 0.25) * 0.08 : 1;
  const haloOpacity = glow ? interpolate(Math.sin(frame * 0.25), [-1, 1], [0.22, 0.55]) : 0;

  return (
    <div style={{ position: "relative", width: size, height: size, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
      {glow && (
        <div
          style={{
            position: "absolute",
            inset: -24,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${DAY1_PALETTE.aqua} 0%, rgba(2,171,177,0) 70%)`,
            opacity: haloOpacity,
            transform: `scale(${haloScale})`,
            pointerEvents: "none",
          }}
        />
      )}
      <svg width={size} height={size} viewBox="0 0 180 180" style={{ position: "relative", zIndex: 2 }}>
        <path
          d="M90 14 L154 38 V88 C154 128 126 154 90 168 C54 154 26 128 26 88 V38 Z"
          fill={DAY1_PALETTE.teal}
          stroke={DAY1_PALETTE.obsidian}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path
          d="M90 28 L140 47 V88 C140 119 117 141 90 152 C63 141 40 119 40 88 V47 Z"
          fill={DAY1_PALETTE.petrol}
        />
        <path
          d="M90 28 L140 47 V88 C140 119 117 141 90 152 Z"
          fill={DAY1_PALETTE.tealMid}
          opacity="0.65"
        />
        <path
          d="M64 90 L82 108 L118 70"
          fill="none"
          stroke={DAY1_PALETTE.aqua}
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
