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
/* Ad02 Scene 01: 2D Prompt Composer + Click Send -> NO DLP FILTER Stamp      */
/* -------------------------------------------------------------------------- */
export const Ad02Scene01Hook: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const dotPulse = 0.65 + 0.35 * Math.sin(frame * 0.25);

  const stampFrame = Math.round(durationInFrames * 0.66); // ~80
  const clickFrame = stampFrame - 12; // ~68

  // Highlighted sensitive chips pop in early
  const panChipIn = spring({ frame: frame - 14, fps, config: { damping: 14, stiffness: 200 } });
  const phoneChipIn = spring({ frame: frame - 26, fps, config: { damping: 14, stiffness: 200 } });

  // Pointer glides to Send button before clickFrame
  const pointerProg = interpolate(frame, [38, clickFrame - 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const sendPress =
    frame >= clickFrame - 2 && frame <= clickFrame + 6
      ? interpolate(frame, [clickFrame - 2, clickFrame + 2, clickFrame + 6], [1, 0.88, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const sentFlash = frame >= clickFrame;

  // Stamp slams down at stampFrame with 5-frame dampened micro-shake
  const stampIn = spring({
    frame: frame - stampFrame,
    fps,
    config: { damping: 11, stiffness: 230 },
  });
  const shakeOffset =
    frame >= stampFrame && frame <= stampFrame + 6
      ? Math.sin((frame - stampFrame) * 2.4) *
        interpolate(frame, [stampFrame, stampFrame + 6], [6, 0], { extrapolateRight: "clamp" })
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
          Example · Client Tax Prompt
        </span>
      </div>

      {/* Prompt Composer Stage Card */}
      <div
        style={{
          width: 860,
          height: 580,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          boxShadow: "0 28px 66px rgba(20, 33, 87, 0.12)",
          position: "relative",
          overflow: "hidden",
          transform: `translate(${shakeOffset}px, ${shakeOffset * 0.5}px)`,
        }}
      >
        {/* Window Header */}
        <div
          style={{
            height: 64,
            background: "#F8FAFC",
            borderBottom: "1.5px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: "#EF4444" }} />
            <div style={{ width: 12, height: 12, borderRadius: 6, background: "#F59E0B" }} />
            <div style={{ width: 12, height: 12, borderRadius: 6, background: "#10B981" }} />
            <span style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 800, color: THEME.inkSoft, marginLeft: 10 }}>
              FREE PUBLIC AI CHAT · EXAMPLE
            </span>
          </div>

          {/* 1s Stopwatch Badge */}
          <div
            style={{
              background: sentFlash ? "#FEE2E2" : "#EFF6FF",
              border: `1.5px solid ${sentFlash ? THEME.red : "#93C5FD"}`,
              color: sentFlash ? THEME.red : THEME.blue,
              borderRadius: 999,
              padding: "6px 16px",
              fontFamily: FONT_SANS,
              fontSize: 15,
              fontWeight: 800,
              transform: `scale(${sentFlash ? 1 + 0.04 * Math.sin(frame * 0.45) : 1})`,
            }}
          >
            ⏱ {sentFlash ? "Sent in 1 sec" : "Ready to send"}
          </div>
        </div>

        {/* Prompt Message Box */}
        <div style={{ padding: "36px 40px" }}>
          <div
            style={{
              background: "#F8FAFC",
              border: "2px solid #CBD5E1",
              borderRadius: 24,
              padding: "30px 32px",
              fontFamily: FONT_SANS,
              fontSize: 28,
              fontWeight: 600,
              color: THEME.ink,
              lineHeight: 1.65,
            }}
          >
            <div>&ldquo;Draft GST reply for Mehta Associates.</div>
            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 12, marginTop: 12 }}>
              <span>Client ID:</span>
              <span
                style={{
                  background: "#FEE2E2",
                  border: `2px solid ${THEME.red}`,
                  color: "#991B1B",
                  borderRadius: 12,
                  padding: "4px 16px",
                  fontWeight: 800,
                  fontSize: 25,
                  transform: `scale(${panChipIn})`,
                  display: "inline-block",
                }}
              >
                PAN: ABCDE1234F (Example)
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 12, marginTop: 12 }}>
              <span>Call on:</span>
              <span
                style={{
                  background: "#FEE2E2",
                  border: `2px solid ${THEME.red}`,
                  color: "#991B1B",
                  borderRadius: 12,
                  padding: "4px 16px",
                  fontWeight: 800,
                  fontSize: 25,
                  transform: `scale(${phoneChipIn})`,
                  display: "inline-block",
                }}
              >
                Phone: 98200-00123 (Example)
              </span>
              <span>&rdquo;</span>
            </div>
          </div>

          {/* Bottom Bar + Send Button */}
          <div
            style={{
              marginTop: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                background: "#FFF1F2",
                border: "1.5px solid #FECACA",
                borderRadius: 14,
                padding: "12px 20px",
                fontFamily: FONT_SANS,
                fontSize: 18,
                fontWeight: 800,
                color: "#B91C1C",
              }}
            >
              ⚠ Exposed raw client identifiers
            </div>

            <div style={{ position: "relative" }}>
              <div
                style={{
                  background: sentFlash ? THEME.red : THEME.blue,
                  color: "#FFFFFF",
                  fontFamily: FONT_SANS,
                  fontSize: 24,
                  fontWeight: 800,
                  padding: "16px 38px",
                  borderRadius: 18,
                  boxShadow: sentFlash
                    ? "0 14px 32px rgba(239, 68, 68, 0.28)"
                    : "0 14px 32px rgba(37, 99, 235, 0.25)",
                  transform: `scale(${sendPress})`,
                }}
              >
                {sentFlash ? "SENT ➤" : "Send ➤"}
              </div>

              {/* 2D Vector Pointer Cursor */}
              {frame >= 38 && (
                <svg
                  width="42"
                  height="46"
                  viewBox="0 0 36 40"
                  style={{
                    position: "absolute",
                    right: 16,
                    bottom: -22,
                    transform: `translate(${interpolate(pointerProg, [0, 1], [-120, 0])}px, ${interpolate(
                      pointerProg,
                      [0, 1],
                      [-64, 0]
                    )}px) scale(${sendPress})`,
                    pointerEvents: "none",
                  }}
                >
                  <polygon
                    points="4,4 4,32 12,25 19,37 25,34 18,22 28,20"
                    fill={THEME.ink}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                </svg>
              )}
            </div>
          </div>
        </div>

        {/* Tilted Red Stamp at stampFrame (placed cleanly at bottom-left, zero overlap with prompt text) */}
        {frame >= stampFrame && (
          <div
            style={{
              position: "absolute",
              left: 44,
              bottom: 34,
              background: "#FFF1F2",
              border: `4px solid ${THEME.red}`,
              borderRadius: 20,
              padding: "14px 26px",
              boxShadow: "0 18px 42px rgba(239, 68, 68, 0.26)",
              transform: `rotate(-4deg) scale(${interpolate(stampIn, [0, 1], [1.45, 1])})`,
              opacity: interpolate(stampIn, [0, 0.28], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: "#B91C1C", letterSpacing: 1.5 }}>
              NO DLP FILTER
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: THEME.red }}>
              SENT TO PUBLIC AI
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad02 Scene 02: 2D One-Way Cloud Exit (Ek Baar Bahar Gaya -> No Recall)     */
/* -------------------------------------------------------------------------- */
export const Ad02Scene02Problem: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const popFrame = Math.round(durationInFrames * 0.56); // ~56

  const conduitPath = "M 225 265 C 345 190 475 335 615 245";
  const conduitLen = getLength(conduitPath);
  const pathProg = interpolate(frame, [6, popFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const pathStroke = evolvePath(pathProg, conduitPath);

  const capsules = [
    { label: "PAN", offset: 0 },
    { label: "PHONE", offset: 0.28 },
    { label: "AADHAAR", offset: 0.56 },
  ];

  const gatePop = spring({
    frame: frame - popFrame,
    fps,
    config: { damping: 11, stiffness: 225 },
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
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.red }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink }}>
          No Undo · No Recall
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
          boxShadow: "0 28px 66px rgba(20, 33, 87, 0.12)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <svg width="860" height="540" viewBox="0 0 860 540" style={{ position: "absolute", inset: 0 }}>
          {/* Left: Example Prompt Card */}
          <rect x="44" y="165" width="196" height="196" rx="24" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
          <text x="142" y="205" textAnchor="middle" fill={THEME.ink} fontFamily={FONT_SANS} fontSize="16" fontWeight="800">
            EXAMPLE PROMPT
          </text>
          <rect x="68" y="228" width="148" height="28" rx="8" fill="#FEE2E2" stroke={THEME.red} strokeWidth="1.8" />
          <text x="142" y="247" textAnchor="middle" fill="#991B1B" fontFamily={FONT_SANS} fontSize="13" fontWeight="800">
            PAN · ABCDE1234F
          </text>
          <rect x="68" y="268" width="148" height="28" rx="8" fill="#FEE2E2" stroke={THEME.red} strokeWidth="1.8" />
          <text x="142" y="287" textAnchor="middle" fill="#991B1B" fontFamily={FONT_SANS} fontSize="13" fontWeight="800">
            Ph · 98200-00123
          </text>
          <rect x="68" y="308" width="148" height="28" rx="8" fill="#FEE2E2" stroke={THEME.red} strokeWidth="1.8" />
          <text x="142" y="327" textAnchor="middle" fill="#991B1B" fontFamily={FONT_SANS} fontSize="13" fontWeight="800">
            Aadhaar · 1234...
          </text>

          {/* Curved One-Way Conduit */}
          <path d={conduitPath} fill="none" stroke="#FEE2E2" strokeWidth="6" strokeDasharray="10 8" />
          <path d={conduitPath} fill="none" stroke={THEME.red} strokeWidth="5" strokeLinecap="round" {...pathStroke} />

          {/* Moving Data Capsules along Conduit */}
          {capsules.map((cap) => {
            const t = Math.min(1, Math.max(0, (frame / Math.max(24, durationInFrames - 18) + cap.offset) % 1));
            const pt = getPointAtLength(conduitPath, t * conduitLen);
            if (!pt || t > 0.84) {
              return null;
            }
            const capOp = interpolate(t, [0, 0.08, 0.68, 0.84], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <g key={cap.label} transform={`translate(${pt.x - 45}, ${pt.y - 16})`} opacity={capOp}>
                <rect width="90" height="32" rx="10" fill={THEME.red} stroke="#FFFFFF" strokeWidth="2" />
                <text x="45" y="21" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_SANS} fontSize="12.5" fontWeight="800">
                  {cap.label}
                </text>
              </g>
            );
          })}

          {/* Right: Looming External Cloud */}
          <g transform="translate(698, 250)">
            <path
              d="M -94 46 C -118 46 -136 28 -136 4 C -136 -18 -120 -36 -98 -39 C -86 -68 -56 -88 -22 -88 C 16 -88 48 -62 54 -25 C 74 -23 90 -6 90 14 C 90 34 74 46 54 46 Z"
              fill="#FFF1F2"
              stroke={THEME.red}
              strokeWidth="3.5"
            />
            <text x="-22" y="-12" textAnchor="middle" fill={THEME.red} fontFamily={FONT_SANS} fontSize="18" fontWeight="800">
              EXTERNAL
            </text>
            <text x="-22" y="14" textAnchor="middle" fill={THEME.red} fontFamily={FONT_SANS} fontSize="18" fontWeight="800">
              CLOUD
            </text>
          </g>

          {/* One-Way Lock Gate snapping across conduit at popFrame */}
          {frame >= popFrame && (
            <g transform={`translate(430, 260) scale(${gatePop})`}>
              <line x1="0" y1="-88" x2="0" y2="88" stroke={THEME.ink} strokeWidth="5" strokeDasharray="8 6" />
              <circle cx="0" cy="0" r="32" fill="#FFFFFF" stroke={THEME.red} strokeWidth="4" />
              {/* One-way blocked arrow symbol */}
              <path d="M 10 -10 L -10 10 M -10 -10 L 10 10" stroke={THEME.red} strokeWidth="5" strokeLinecap="round" />
            </g>
          )}
        </svg>

        {/* Bottom Red Badge at popFrame */}
        {frame >= popFrame && (
          <div
            style={{
              position: "absolute",
              bottom: 34,
              left: "50%",
              transform: `translateX(-50%) scale(${gatePop})`,
              background: "#FFF1F2",
              border: `3px solid ${THEME.red}`,
              borderRadius: 999,
              padding: "12px 32px",
              fontFamily: FONT_SANS,
              fontSize: 22,
              fontWeight: 800,
              color: THEME.red,
              whiteSpace: "nowrap",
              boxShadow: "0 14px 32px rgba(239, 68, 68, 0.22)",
            }}
          >
            ✕ NO RECALL · GONE FOREVER
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad02 Scene 03: 2D DLP Laser Scanner Masking 4 Identifier Rows (209 f)      */
/* -------------------------------------------------------------------------- */
export const Ad02Scene03Fix1: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);

  // Laser beam sweeps across the 4 rows between f 26 and f 136 (chime_soft at ~125)
  const scanProg = interpolate(frame, [26, 136], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const scanActive = frame >= 24 && frame <= 146;
  const beamY = interpolate(scanProg, [0, 1], [84, 466]);

  const rows = [
    { field: "PAN", raw: "ABCDE1234F", token: "[PAN_1]", trigger: 0.14 },
    { field: "Aadhaar", raw: "1234 5678 9012", token: "[AADHAAR_1]", trigger: 0.38 },
    { field: "Phone", raw: "98200 00123", token: "[PHONE_1]", trigger: 0.62 },
    { field: "Account", raw: "0041 8820 1190", token: "[ACC_1]", trigger: 0.86 },
  ];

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
          01 · DLP Pattern Guardrail
        </span>
      </div>

      {/* Scanner Card */}
      <div
        style={{
          width: 860,
          height: 550,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          boxShadow: "0 28px 66px rgba(20, 33, 87, 0.12)",
          position: "relative",
          overflow: "hidden",
          padding: "28px 36px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: THEME.ink }}>
            Example data · Pre-Prompt Scanner
          </span>
          <span
            style={{
              background: "#EFF6FF",
              border: "1.5px solid #93C5FD",
              color: THEME.blue,
              borderRadius: 999,
              padding: "6px 16px",
              fontFamily: FONT_SANS,
              fontSize: 15,
              fontWeight: 800,
            }}
          >
            Pattern Masking Active
          </span>
        </div>

        {/* 4 Sensitive Field Rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, position: "relative" }}>
          {rows.map((row, idx) => {
            const masked = scanProg >= row.trigger;
            const flipIn = spring({
              frame: frame - Math.round(26 + row.trigger * 110),
              fps,
              config: { damping: 14, stiffness: 220 },
            });

            return (
              <div
                key={row.field}
                style={{
                  height: 94,
                  background: masked ? "#F0FDF4" : "#F8FAFC",
                  border: `2px solid ${masked ? THEME.green : "#E2E8F0"}`,
                  borderRadius: 22,
                  padding: "0 26px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <div
                    style={{
                      width: 112,
                      fontFamily: FONT_SANS,
                      fontSize: 21,
                      fontWeight: 800,
                      color: THEME.ink,
                    }}
                  >
                    {row.field}
                  </div>

                  {/* Raw vs Masked Token Pill */}
                  <div
                    style={{
                      background: masked ? "#DBEAFE" : "#FEE2E2",
                      border: `2px solid ${masked ? THEME.blue : THEME.red}`,
                      color: masked ? THEME.navy : "#991B1B",
                      borderRadius: 14,
                      padding: "10px 20px",
                      fontFamily: FONT_SANS,
                      fontSize: 22,
                      fontWeight: 800,
                      transform: masked ? `scale(${interpolate(flipIn, [0, 1], [0.92, 1])})` : "scale(1)",
                    }}
                  >
                    {masked ? row.token : row.raw}
                  </div>
                </div>

                {/* Status Badge */}
                <div
                  style={{
                    background: masked ? THEME.greenBg : "#FFF1F2",
                    border: `1.5px solid ${masked ? THEME.green : "#FCA5A5"}`,
                    color: masked ? THEME.green : THEME.red,
                    borderRadius: 999,
                    padding: "8px 18px",
                    fontFamily: FONT_SANS,
                    fontSize: 17,
                    fontWeight: 800,
                    minWidth: 132,
                    textAlign: "center",
                  }}
                >
                  {masked ? "✓ Hidden" : "Exposed"}
                </div>
              </div>
            );
          })}
        </div>

        {/* Glowing 2D Cyan/Blue Scan Beam */}
        {scanActive && (
          <div
            style={{
              position: "absolute",
              left: 24,
              right: 24,
              top: beamY,
              height: 6,
              borderRadius: 3,
              background: `linear-gradient(90deg, transparent 0%, ${THEME.cyan} 20%, ${THEME.blue} 50%, ${THEME.cyan} 80%, transparent 100%)`,
              boxShadow: "0 0 22px rgba(8, 145, 178, 0.75)",
              pointerEvents: "none",
            }}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};
