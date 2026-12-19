import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { FONT_SANS, THEME } from "../theme";

type SceneProps = {
  durationInFrames: number;
};

/** Subtle spring entrance + 5-frame exit fade/scale to keep scene cuts crisp while locked to <Series>. */
const useSceneEnvelope = (frame: number, durationInFrames: number, fps: number) => {
  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 180 },
  });
  const exitStart = Math.max(10, durationInFrames - 5);
  const exit = interpolate(frame, [exitStart, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(interpolate(enter, [0, 0.45], [0, 1], { extrapolateRight: "clamp" }), exit);
  const scale = interpolate(enter, [0, 1], [0.95, 1]) * interpolate(exit, [0, 1], [0.985, 1]);
  return { enter, opacity, scale };
};

/* -------------------------------------------------------------------------- */
/* Ad01 Scene 01: 2D Animated Paste & Data-Leak Scene (Samsung Ban Hook)      */
/* -------------------------------------------------------------------------- */
export const Ad01Scene01Hook: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);

  // Pulsing red alert dot on top pill
  const dotPulse = 0.65 + 0.35 * Math.sin(frame * 0.25);

  // Beat 1 (f 44-68): Diagonal BANNED barricade slams across ChatGPT badge on laptop
  const banProg = spring({
    frame: frame - 44,
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  // Beat 2 (f 92-136): Document lifts from laptop along curved SVG path into Free Public AI
  const pastePath = "M 195 315 Q 375 180 570 345";
  const pastePathLen = getLength(pastePath);
  const dragProg = interpolate(frame, [92, 134], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const dragPt = getPointAtLength(pastePath, dragProg * pastePathLen);
  const pasteStroke = evolvePath(dragProg, pastePath);
  const docVisible = frame >= 86;
  const docScale = interpolate(dragProg, [0, 0.5, 0.9, 1], [0.9, 1.06, 0.96, 0.82], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ctrl + V keycap squish + ripple at f 124-136
  const keySquish =
    frame >= 124 && frame <= 136
      ? interpolate(frame, [124, 130, 136], [1, 0.88, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const rippleProg = interpolate(frame, [126, 146], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 3 (f 136-226): Micro-chips siphon up into External Cloud
  const chipLabels = ["CODE", "PAN", "DOC", "₹₹", "KEY", "DATA"];
  const siphonChips = chipLabels.map((label, i) => {
    const startF = 134 + i * 11;
    const active = frame >= startF;
    const cycle = ((frame - startF) / 46) % 1;
    return {
      label,
      active,
      y: interpolate(Math.max(0, cycle), [0, 1], [272, 128]),
      x: 684 + Math.sin((frame + i * 13) * 0.16) * 22,
      op: interpolate(Math.max(0, cycle), [0, 0.18, 0.8, 1], [0, 1, 1, 0]),
    };
  });

  // Beat 4 (f 140): Impact Stamp + 5-frame dampened micro-shake on stage card
  const stampIn = spring({
    frame: frame - 140,
    fps,
    config: { damping: 11, stiffness: 230 },
  });
  const shakeOffset =
    frame >= 140 && frame <= 146
      ? Math.sin((frame - 140) * 2.4) * interpolate(frame, [140, 146], [6, 0], { extrapolateRight: "clamp" })
      : 0;

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 340,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {/* Top Pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 999,
          padding: "10px 28px",
          boxShadow: "0 12px 28px rgba(20, 33, 87, 0.08)",
          marginBottom: 22,
          opacity: enter,
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: 6,
            background: THEME.red,
            opacity: dotPulse,
            boxShadow: "0 0 10px rgba(239, 68, 68, 0.6)",
          }}
        />
        <span style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink }}>
          May 2023 · Samsung ChatGPT Ban
        </span>
      </div>

      {/* 2D Vector Canvas Card */}
      <div
        style={{
          width: 880,
          height: 600,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          boxShadow: "0 28px 66px rgba(20, 33, 87, 0.12)",
          position: "relative",
          overflow: "hidden",
          transform: `translate(${shakeOffset}px, ${shakeOffset * 0.5}px)`,
        }}
      >
        <svg width="880" height="600" viewBox="0 0 880 600" style={{ position: "absolute", inset: 0 }}>
          {/* Left Zone: Staff Laptop */}
          <rect x="44" y="196" width="292" height="356" rx="26" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
          <text x="190" y="232" textAnchor="middle" fill="#64748B" fontFamily={FONT_SANS} fontSize="16" fontWeight="800" letterSpacing="1">
            STAFF LAPTOP
          </text>

          {/* Stylized 2D Open Laptop */}
          <rect x="86" y="252" width="208" height="136" rx="14" fill="#0F172A" stroke="#334155" strokeWidth="3" />
          <rect x="98" y="264" width="184" height="106" rx="8" fill="#1E293B" />
          {/* Animated code / invoice typing bars inside laptop */}
          {[0, 1, 2].map((row) => {
            const barW = 70 + ((row * 37 + Math.floor(frame / 4) * 11) % 88);
            return (
              <rect
                key={row}
                x="112"
                y={282 + row * 20}
                width={barW}
                height="9"
                rx="4.5"
                fill={row === 0 ? "#38BDF8" : "#64748B"}
                opacity="0.85"
              />
            );
          })}
          {/* Mini ChatGPT Badge inside laptop + Diagonal BANNED Barricade */}
          <rect x="112" y="338" width="108" height="24" rx="6" fill="#334155" />
          <text x="166" y="354" textAnchor="middle" fill="#E2E8F0" fontFamily={FONT_SANS} fontSize="12" fontWeight="800">
            ChatGPT
          </text>
          {frame >= 44 && (
            <g
              transform={`translate(166, 350) rotate(-12) scale(${interpolate(banProg, [0, 1], [1.4, 1])})`}
              opacity={interpolate(banProg, [0, 0.3], [0, 1], { extrapolateRight: "clamp" })}
            >
              <rect x="-56" y="-14" width="112" height="28" rx="6" fill={THEME.red} stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="5" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_SANS} fontSize="13" fontWeight="800" letterSpacing="1.2">
                BANNED
              </text>
            </g>
          )}
          {/* Laptop Keyboard Base */}
          <path d="M66 392 H314 L328 412 H52 Z" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />
          <rect x="160" y="398" width="60" height="6" rx="3" fill="#94A3B8" />

          {/* Animated Ctrl + V Keycap */}
          {rippleProg > 0 && rippleProg < 1 && (
            <circle
              cx="190"
              cy="472"
              r={interpolate(rippleProg, [0, 1], [34, 72])}
              fill="none"
              stroke={THEME.blue}
              strokeWidth="3"
              opacity={interpolate(rippleProg, [0, 1], [0.7, 0])}
            />
          )}
          <g transform={`translate(190, 472) scale(${keySquish})`}>
            <rect x="-68" y="-26" width="136" height="52" rx="14" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            <text x="0" y="7" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_SANS} fontSize="20" fontWeight="800">
              Ctrl + V
            </text>
          </g>

          {/* Top-Right: Looming External Public Cloud */}
          <g transform="translate(108, 0)">
            <path
              d="M526 122C508 122 494 109 494 92C494 77 505 64 520 62C528 40 549 26 574 26C603 26 627 46 632 72C647 73 659 85 659 100C659 113 647 122 632 122H526Z"
              fill="#FFF1F2"
              stroke={THEME.red}
              strokeWidth="3.2"
            />
            <text x="576" y="90" textAnchor="middle" fill={THEME.red} fontFamily={FONT_SANS} fontSize="15" fontWeight="800" letterSpacing="0.8">
              EXTERNAL CLOUD
            </text>
          </g>

          {/* Siphon Pipe connecting Public AI up to External Cloud */}
          <line
            x1="684"
            y1="268"
            x2="684"
            y2="126"
            stroke={frame >= 134 ? THEME.red : "#FCA5A5"}
            strokeWidth="4"
            strokeDasharray="8 8"
          />

          {/* Right: Free Public AI Browser Window */}
          <rect x="444" y="268" width="390" height="284" rx="24" fill="#FFFFFF" stroke="#FCA5A5" strokeWidth="3" />
          <path d="M444 292 C444 278 455 268 468 268 H810 C823 268 834 278 834 292 V314 H444 Z" fill="#FEF2F2" />
          <circle cx="474" cy="291" r="6" fill="#EF4444" />
          <circle cx="494" cy="291" r="6" fill="#F59E0B" />
          <circle cx="514" cy="291" r="6" fill="#10B981" />
          <text x="652" y="297" textAnchor="middle" fill="#991B1B" fontFamily={FONT_SANS} fontSize="16" fontWeight="800" letterSpacing="0.8">
            FREE PUBLIC AI
          </text>

          {/* Browser Prompt Box */}
          <rect x="470" y="346" width="338" height="106" rx="16" fill="#FFF1F2" stroke="#FECACA" strokeWidth="2" />
          <text x="490" y="376" fill="#991B1B" fontFamily={FONT_SANS} fontSize="14" fontWeight="800">
            {frame >= 134 ? "PASTED: EXAMPLE · CLIENT CODE" : "Waiting for prompt..."}
          </text>
          <rect x="490" y="392" width="276" height="10" rx="5" fill={frame >= 134 ? "#FCA5A5" : "#FEE2E2"} />
          <rect x="490" y="412" width="214" height="10" rx="5" fill={frame >= 134 ? "#FCA5A5" : "#FEE2E2"} />

          {/* Send Bar inside Free Public AI */}
          <rect x="470" y="472" width="224" height="48" rx="12" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
          <text x="490" y="502" fill="#64748B" fontFamily={FONT_SANS} fontSize="15" fontWeight="700">
            No workspace policy
          </text>
          <rect x="706" y="472" width="102" height="48" rx="12" fill={frame >= 134 ? THEME.red : "#CBD5E1"} />
          <text x="757" y="502" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_SANS} fontSize="16" fontWeight="800">
            SENT
          </text>

          {/* Curved Paste Trajectory Path */}
          {docVisible && (
            <>
              <path d={pastePath} fill="none" stroke="#DBEAFE" strokeWidth="3.5" strokeDasharray="7 7" />
              <path d={pastePath} fill="none" stroke={THEME.blue} strokeWidth="4" strokeLinecap="round" {...pasteStroke} />
            </>
          )}

          {/* Siphoned Micro-Chips rising from Free Public AI to External Cloud */}
          {siphonChips.map(
            (chip, idx) =>
              chip.active && (
                <g key={idx} transform={`translate(${chip.x - 30}, ${chip.y - 14})`} opacity={chip.op}>
                  <rect width="60" height="28" rx="8" fill="#FFF1F2" stroke={THEME.red} strokeWidth="2" />
                  <text x="30" y="19" textAnchor="middle" fill={THEME.red} fontFamily={FONT_SANS} fontSize="12" fontWeight="800">
                    {chip.label}
                  </text>
                </g>
              )
          )}

          {/* Moving 2D Confidential Document + Pointer Hand */}
          {docVisible && dragPt && (
            <g transform={`translate(${dragPt.x - 102}, ${dragPt.y - 58}) scale(${docScale})`}>
              <rect x="0" y="0" width="214" height="118" rx="16" fill="#FFFFFF" stroke={THEME.ink} strokeWidth="2.8" />
              <rect x="14" y="14" width="150" height="22" rx="6" fill="#FEE2E2" />
              <text x="22" y="29" fill={THEME.red} fontFamily={FONT_SANS} fontSize="11.5" fontWeight="800">
                EXAMPLE · CODE / INVOICE
              </text>
              <rect x="14" y="48" width="182" height="10" rx="5" fill="#CBD5E1" />
              <rect x="14" y="68" width="144" height="10" rx="5" fill="#CBD5E1" />
              <rect x="14" y="88" width="110" height="10" rx="5" fill="#94A3B8" />
              {/* 2D Vector Pointer Cursor */}
              <polygon
                points="186,92 186,128 197,119 206,134 213,130 204,115 216,112"
                fill={THEME.blue}
                stroke="#FFFFFF"
                strokeWidth="2.2"
              />
            </g>
          )}
        </svg>

        {/* Impact Stamp at f 140 */}
        <div
          style={{
            position: "absolute",
            left: 34,
            top: 30,
            background: "#FFF1F2",
            border: `4px solid ${THEME.red}`,
            borderRadius: 20,
            padding: "12px 22px",
            boxShadow: "0 18px 40px rgba(239, 68, 68, 0.25)",
            transform: `rotate(-5deg) scale(${interpolate(stampIn, [0, 1], [1.45, 1])})`,
            opacity: interpolate(stampIn, [0, 0.28], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 13.5, fontWeight: 800, color: "#B91C1C", letterSpacing: 1.5 }}>
            NO GATEWAY · NO LOG
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 27, fontWeight: 800, color: THEME.red }}>
            CLIENT DATA KAHAN GAYA?
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad01 Scene 02: 2D Animated Donuts + 10-Person Office Floor (ISACA 2026)    */
/* -------------------------------------------------------------------------- */
export const Ad01Scene02Problem: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);

  // Left donut sweeps 0->90% during f 12-88 (Line 1)
  const ring90Prog = interpolate(frame, [12, 88], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  // Right donut sweeps 0->38% during f 104-160 (Line 2)
  const ring38Prog = interpolate(frame, [104, 160], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Policy shield canopy unfurls over first 4 workers at f 108-145
  const shieldProg = spring({
    frame: frame - 108,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const radius = 78;
  const circ = 2 * Math.PI * radius;
  const offset90 = circ * (1 - 0.9 * ring90Prog);
  const offset38 = circ * (1 - 0.38 * ring38Prog);

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 340,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {/* Top Pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 999,
          padding: "10px 28px",
          boxShadow: "0 12px 28px rgba(20, 33, 87, 0.08)",
          marginBottom: 22,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.blue }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          ISACA 2026 AI Pulse Poll · Global
        </span>
      </div>

      {/* Main Card */}
      <div
        style={{
          width: 860,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          padding: "34px 40px 28px",
          boxShadow: "0 28px 66px rgba(20, 33, 87, 0.11)",
        }}
      >
        {/* Top Half: Two Animated Donut Gauges */}
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>
            <svg width="196" height="196" viewBox="0 0 196 196">
              <circle cx="98" cy="98" r={radius} fill="none" stroke="#FEE2E2" strokeWidth="17" />
              <circle
                cx="98"
                cy="98"
                r={radius}
                fill="none"
                stroke={THEME.red}
                strokeWidth="17"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={offset90}
                transform="rotate(-90 98 98)"
              />
              <text x="98" y="112" textAnchor="middle" fill={THEME.red} fontFamily={FONT_SANS} fontSize="48" fontWeight="800">
                {Math.round(90 * ring90Prog)}%
              </text>
            </svg>
            <div style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink, marginTop: 2 }}>
              Employees Use AI
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <svg width="196" height="196" viewBox="0 0 196 196">
              <circle cx="98" cy="98" r={radius} fill="none" stroke="#DBEAFE" strokeWidth="17" />
              <circle
                cx="98"
                cy="98"
                r={radius}
                fill="none"
                stroke={THEME.blue}
                strokeWidth="17"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={offset38}
                transform="rotate(-90 98 98)"
              />
              <text x="98" y="112" textAnchor="middle" fill={THEME.blue} fontFamily={FONT_SANS} fontSize="48" fontWeight="800">
                {Math.round(38 * ring38Prog)}%
              </text>
            </svg>
            <div style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink, marginTop: 2 }}>
              Formal AI Policy
            </div>
          </div>
        </div>

        {/* Bottom Half: 2D Animated 10-Person Office Floor (2 rows x 5 workers) */}
        <div
          style={{
            marginTop: 24,
            background: "#F8FAFC",
            border: "1.5px solid #E2E8F0",
            borderRadius: 24,
            padding: "20px 24px 18px",
            position: "relative",
          }}
        >
          <svg width="730" height="240" viewBox="0 0 730 240" style={{ display: "block", margin: "0 auto" }}>
            {/* Policy Shield Canopy over first 4 workers (indices 0..3 in top row) */}
            {frame >= 108 && (
              <g opacity={interpolate(shieldProg, [0, 1], [0, 1])}>
                <rect
                  x="16"
                  y="2"
                  width={interpolate(shieldProg, [0, 1], [60, 560])}
                  height="118"
                  rx="18"
                  fill="#DBEAFE"
                  fillOpacity="0.45"
                  stroke={THEME.blue}
                  strokeWidth="2.5"
                  strokeDasharray="8 6"
                />
                <rect x="442" y="8" width="122" height="24" rx="12" fill={THEME.blue} />
                <text x="503" y="24" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_SANS} fontSize="12" fontWeight="800">
                  ✓ POLICY RULE
                </text>
              </g>
            )}

            {Array.from({ length: 10 }).map((_, idx) => {
              const col = idx % 5;
              const row = Math.floor(idx / 5);
              const cx = 75 + col * 142;
              const cy = 72 + row * 108;
              const usingAI = idx < 9;
              const hasRule = idx < 4;

              // Sequential illumination f 20..85
              const litStart = 20 + idx * 7;
              const isLit = usingAI && frame >= litStart;
              const ruleRevealed = frame >= 108;

              const strokeCol = !isLit
                ? "#CBD5E1"
                : ruleRevealed
                ? hasRule
                  ? THEME.blue
                  : THEME.red
                : "#F59E0B";

              const badgePop = spring({
                frame: frame - (112 + (idx - 4) * 5),
                fps,
                config: { damping: 10, stiffness: 220 },
              });
              const bounceY = frame >= 120 ? Math.sin((frame + idx * 7) * 0.25) * 3 : 0;

              return (
                <g key={idx} transform={`translate(${cx}, ${cy})`}>
                  {/* Worker Head + Shoulders */}
                  <circle cx="0" cy="-16" r="11" fill="#FFFFFF" stroke={strokeCol} strokeWidth="2.8" />
                  <path
                    d="M -18 14 C -18 0 18 0 18 14"
                    fill="#FFFFFF"
                    stroke={strokeCol}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  {/* Mini Laptop */}
                  <rect x="-15" y="16" width="30" height="17" rx="4" fill={isLit ? strokeCol : "#E2E8F0"} />
                  <rect x="-20" y="34" width="40" height="4" rx="2" fill="#94A3B8" />

                  {/* AI Spark above laptop when lit */}
                  {isLit && !ruleRevealed && (
                    <circle cx="20" cy="-18" r="7" fill="#F59E0B" />
                  )}

                  {/* Uncovered workers (indices 4..8) get bouncing red '?' badges */}
                  {ruleRevealed && usingAI && !hasRule && (
                    <g transform={`translate(22, ${-24 + bounceY}) scale(${badgePop})`}>
                      <circle cx="0" cy="0" r="12" fill={THEME.red} />
                      <text x="0" y="4.5" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_SANS} fontSize="14" fontWeight="800">
                        ?
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div
          style={{
            textAlign: "center",
            fontFamily: FONT_SANS,
            fontSize: 19,
            fontWeight: 600,
            color: THEME.muted,
            marginTop: 16,
          }}
        >
          25% have no AI policy · Global survey (3,400+ professionals)
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad01 Scene 03: 2D Magnetic Convergence into Company AI Workspace           */
/* -------------------------------------------------------------------------- */
export const Ad01Scene03Fix1: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);

  // Converge packets inward f 10..72
  const mergeProg = interpolate(frame, [10, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Hub peaks at chime_soft (f 81)
  const hubIn = spring({
    frame: frame - 66,
    fps,
    config: { damping: 14, stiffness: 185 },
  });
  const orbitDeg = frame * 1.1;

  const paths = [
    { label: "Personal GPT", d: "M 160 124 Q 280 150 404 250", left: 48, top: 72 },
    { label: "Free Bot", d: "M 700 124 Q 580 150 456 250", left: 618, top: 72 },
    { label: "Private Phone", d: "M 160 416 Q 280 390 404 290", left: 48, top: 392 },
    { label: "Random App", d: "M 700 416 Q 580 390 456 290", left: 618, top: 392 },
  ];

  const strikeProg = interpolate(frame, [42, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 340,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {/* Top Pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 999,
          padding: "10px 28px",
          boxShadow: "0 12px 28px rgba(20, 33, 87, 0.08)",
          marginBottom: 22,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.blue }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink }}>
          01 · Approved Model Gateway
        </span>
      </div>

      {/* Stage Card */}
      <div
        style={{
          width: 860,
          height: 540,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <svg width="860" height="540" viewBox="0 0 860 540" style={{ position: "absolute", inset: 0 }}>
          {/* Rotating Blueprint Orbit Ring behind Central Hub */}
          <g transform={`translate(430, 270) rotate(${orbitDeg})`} opacity={hubIn}>
            <circle
              cx="0"
              cy="0"
              r="186"
              fill="#EFF6FF"
              fillOpacity="0.35"
              stroke={THEME.cyan}
              strokeWidth="2.5"
              strokeDasharray="14 10"
            />
          </g>

          {/* 4 Converging Paths */}
          {paths.map((p) => {
            const stroke = evolvePath(mergeProg, p.d);
            const pathLen = getLength(p.d);
            const pt = getPointAtLength(p.d, mergeProg * pathLen);
            return (
              <g key={p.label}>
                <path d={p.d} fill="none" stroke="#E2E8F0" strokeWidth="3.5" strokeDasharray="8 8" />
                <path d={p.d} fill="none" stroke={THEME.blue} strokeWidth="4" strokeLinecap="round" {...stroke} />
                {pt && mergeProg > 0.04 && mergeProg < 0.98 && (
                  <circle cx={pt.x} cy={pt.y} r="7.5" fill={THEME.cyan} />
                )}
              </g>
            );
          })}
        </svg>

        {/* 4 Outer Rogue App Nodes with Diagonal Strikethrough */}
        {paths.map((b, idx) => {
          const warnBlink = 0.5 + 0.5 * Math.sin(frame * 0.35 + idx);
          return (
            <div
              key={b.label}
              style={{
                position: "absolute",
                left: b.left,
                top: b.top,
                width: 194,
                background: "#FFF1F2",
                border: "2px dashed #FCA5A5",
                color: "#991B1B",
                fontFamily: FONT_SANS,
                fontSize: 18,
                fontWeight: 800,
                padding: "14px 16px",
                borderRadius: 18,
                display: "flex",
                alignItems: "center",
                gap: 10,
                opacity: interpolate(mergeProg, [0.45, 1], [1, 0.35], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  background: THEME.red,
                  opacity: warnBlink,
                  flexShrink: 0,
                }}
              />
              <span>{b.label}</span>
              {/* Crisp red strikethrough bar */}
              {strikeProg > 0 && (
                <div
                  style={{
                    position: "absolute",
                    left: 12,
                    right: 12,
                    top: "50%",
                    height: 3.5,
                    background: THEME.red,
                    borderRadius: 2,
                    transform: `translateY(-50%) scaleX(${strikeProg})`,
                    transformOrigin: "left",
                  }}
                />
              )}
            </div>
          );
        })}

        {/* Central Company AI Workspace Hub */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) scale(${interpolate(hubIn, [0, 1], [0.72, 1])})`,
            opacity: interpolate(hubIn, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
            width: 344,
            padding: "26px 24px",
            borderRadius: 32,
            background: "linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 100%)",
            border: `3px solid ${THEME.blue}`,
            boxShadow: "0 24px 56px rgba(37, 99, 235, 0.22)",
            textAlign: "center",
          }}
        >
          {/* Mini SSO Pill */}
          <div
            style={{
              display: "inline-block",
              background: "#DBEAFE",
              color: THEME.navy,
              fontFamily: FONT_SANS,
              fontSize: 13,
              fontWeight: 800,
              padding: "5px 14px",
              borderRadius: 999,
              letterSpacing: 0.6,
            }}
          >
            company.ai · Approved Gateway
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 31, fontWeight: 800, color: THEME.ink, marginTop: 12, lineHeight: 1.15 }}>
            Company AI Workspace
          </div>
          <div
            style={{
              marginTop: 14,
              display: "inline-block",
              background: THEME.greenBg,
              color: THEME.green,
              border: `1.5px solid ${THEME.green}`,
              fontFamily: FONT_SANS,
              fontSize: 16,
              fontWeight: 800,
              padding: "7px 18px",
              borderRadius: 999,
            }}
          >
            ✓ Owner Controlled
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
