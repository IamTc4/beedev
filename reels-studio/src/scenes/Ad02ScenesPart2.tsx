import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BeeMark, DeveloperBeeLockup } from "../components/BrandMark";
import { FONT_SANS, THEME } from "../theme";

type SceneProps = {
  durationInFrames: number;
};

const useSceneEnvelope = (frame: number, durationInFrames: number, fps: number, skipExit = false) => {
  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 180 },
  });
  const exitStart = Math.max(10, durationInFrames - 5);
  const exit = skipExit
    ? 1
    : interpolate(frame, [exitStart, durationInFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const opacity = Math.min(interpolate(enter, [0, 0.45], [0, 1], { extrapolateRight: "clamp" }), exit);
  const scale = interpolate(enter, [0, 1], [0.95, 1]) * interpolate(exit, [0, 1], [0.985, 1]);
  return { enter, opacity, scale };
};

/* -------------------------------------------------------------------------- */
/* Ad02 Scene 04: 2D Clean Context Filter -> Accurate Draft Ready (81 f)      */
/* -------------------------------------------------------------------------- */
export const Ad02Scene04Fix2: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);

  const flowProg = interpolate(frame, [6, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const shieldPulse = 1 + Math.sin(frame * 0.25) * 0.04;
  const outputPop = spring({
    frame: frame - 26,
    fps,
    config: { damping: 12, stiffness: 210 },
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
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.cyan }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink }}>
          02 · Clean Context to AI
        </span>
      </div>

      {/* Stage Card */}
      <div
        style={{
          width: 860,
          height: 500,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          padding: "36px 38px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top Pipeline: Prompt -> DLP Shield -> AI Model */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          {/* Left: Example Masked Prompt */}
          <div
            style={{
              width: 280,
              background: "#F8FAFC",
              border: "2px solid #CBD5E1",
              borderRadius: 24,
              padding: "22px 20px",
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: THEME.muted, letterSpacing: 1 }}>
              EXAMPLE PROMPT
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 700, color: THEME.ink, marginTop: 10, lineHeight: 1.45 }}>
              &ldquo;Draft GST reply for{" "}
              <span
                style={{
                  background: "#DBEAFE",
                  color: THEME.navy,
                  borderRadius: 8,
                  padding: "2px 8px",
                  fontWeight: 800,
                }}
              >
                [CLIENT_1]
              </span>
              &rdquo;
            </div>
          </div>

          {/* Center: DLP Shield Gate */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div
                style={{
                  width: interpolate(flowProg, [0, 0.5], [8, 34], { extrapolateRight: "clamp" }),
                  height: 4,
                  borderRadius: 2,
                  background: THEME.blue,
                }}
              />
              <div
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: 28,
                  background: "linear-gradient(135deg, #2563EB 0%, #0891B2 100%)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  boxShadow: "0 18px 40px rgba(37, 99, 235, 0.28)",
                  transform: `scale(${shieldPulse})`,
                }}
              >
                <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2L4 5.5V11.5C4 16.8 7.4 21.4 12 22.8C16.6 21.4 20 16.8 20 11.5V5.5L12 2Z"
                    fill="#FFFFFF"
                    fillOpacity="0.22"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                  />
                  <path d="M8.5 12.2L10.8 14.5L15.8 9.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span style={{ fontFamily: FONT_SANS, fontSize: 13, fontWeight: 800, marginTop: 4 }}>
                  DLP SHIELD
                </span>
              </div>
              <div
                style={{
                  width: interpolate(flowProg, [0.4, 1], [8, 34], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  height: 4,
                  borderRadius: 2,
                  background: THEME.cyan,
                }}
              />
            </div>
          </div>

          {/* Right: AI Model Box */}
          <div
            style={{
              width: 240,
              background: "#EFF6FF",
              border: `2px solid ${THEME.blue}`,
              borderRadius: 24,
              padding: "24px 20px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: THEME.blue, letterSpacing: 1 }}>
              WORKSPACE AI
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: THEME.ink, marginTop: 8 }}>
              Work Context Only
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 700, color: THEME.inkSoft, marginTop: 6 }}>
              Zero Raw PAN / Phone
            </div>
          </div>
        </div>

        {/* Bottom Output Card: Accurate Draft Ready */}
        <div
          style={{
            background: THEME.greenBg,
            border: `2.5px solid ${THEME.green}`,
            borderRadius: 24,
            padding: "22px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateY(${interpolate(outputPop, [0, 1], [18, 0])}px) scale(${interpolate(
              outputPop,
              [0, 1],
              [0.94, 1]
            )})`,
            opacity: outputPop,
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 800, color: THEME.green, letterSpacing: 1 }}>
              SAME WORK OUTPUT · EXAMPLE
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: THEME.ink, marginTop: 4 }}>
              ✓ Accurate Draft Ready
            </div>
          </div>
          <div
            style={{
              background: "#FFFFFF",
              border: `1.5px solid ${THEME.green}`,
              borderRadius: 999,
              padding: "10px 22px",
              fontFamily: FONT_SANS,
              fontSize: 18,
              fontWeight: 800,
              color: THEME.green,
            }}
          >
            Work Speed Intact
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad02 Scene 05: 2D Animated Masking Audit Ledger (69 f)                     */
/* -------------------------------------------------------------------------- */
export const Ad02Scene05Fix3: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const sealFrame = Math.round(durationInFrames * 0.55); // ~38
  const sealPop = spring({
    frame: frame - sealFrame,
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  const logs = [
    { time: "10:14 AM", field: "PAN", token: "[PAN_1]", delay: 4 },
    { time: "10:16 AM", field: "Phone", token: "[PHONE_1]", delay: 12 },
    { time: "10:19 AM", field: "Aadhaar", token: "[AADHAAR_1]", delay: 20 },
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
          03 · Full Masking Record
        </span>
      </div>

      {/* Ledger Card */}
      <div
        style={{
          width: 860,
          height: 520,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          padding: "30px 36px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
            Example · DLP Masking Log
          </span>
          <div
            style={{
              background: THEME.greenBg,
              border: `1.5px solid ${THEME.green}`,
              borderRadius: 999,
              padding: "7px 18px",
              fontFamily: FONT_SANS,
              fontSize: 16,
              fontWeight: 800,
              color: THEME.green,
            }}
          >
            Owner Visible ✓
          </div>
        </div>

        {/* 3 Log Rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {logs.map((row) => {
            const rowIn = spring({
              frame: frame - row.delay,
              fps,
              config: { damping: 15, stiffness: 210 },
            });
            return (
              <div
                key={row.time}
                style={{
                  background: "#F8FAFC",
                  border: "1.5px solid #CBD5E1",
                  borderRadius: 20,
                  padding: "18px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transform: `translateY(${interpolate(rowIn, [0, 1], [16, 0])}px)`,
                  opacity: rowIn,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 700, color: THEME.muted }}>
                    {row.time}
                  </span>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
                    {row.field} →
                  </span>
                  <span
                    style={{
                      background: "#DBEAFE",
                      color: THEME.navy,
                      borderRadius: 10,
                      padding: "6px 14px",
                      fontFamily: FONT_SANS,
                      fontSize: 19,
                      fontWeight: 800,
                    }}
                  >
                    {row.token}
                  </span>
                </div>
                <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 800, color: THEME.green }}>
                  Masked ✓
                </span>
              </div>
            );
          })}
        </div>

        {/* Footer Seal */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 700, color: THEME.inkSoft }}>
            Every masked field logged with timestamp
          </span>
          {frame >= sealFrame && (
            <div
              style={{
                background: THEME.blue,
                color: "#FFFFFF",
                borderRadius: 999,
                padding: "8px 20px",
                fontFamily: FONT_SANS,
                fontSize: 16,
                fontWeight: 800,
                transform: `scale(${sealPop})`,
              }}
            >
              ✓ Audit Trail Saved
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad02 Scene 06: Side-by-Side Before vs After · Example Data (129 f)         */
/* -------------------------------------------------------------------------- */
export const Ad02Scene06Payoff: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);

  const afterFrame = Math.round(durationInFrames * 0.42); // ~54
  const sparkleFrame = Math.round(durationInFrames * 0.58); // ~75

  const leftIn = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 180 } });
  const afterIn = spring({ frame: frame - afterFrame, fps, config: { damping: 13, stiffness: 190 } });
  const burstIn = spring({ frame: frame - sparkleFrame, fps, config: { damping: 14, stiffness: 160 } });

  const arrowPulse = 1 + Math.sin(frame * 0.3) * 0.08;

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
          marginBottom: 24,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.green }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          Example data · Pattern-Based Masking
        </span>
      </div>

      {/* Side-by-Side Comparison Stage */}
      <div
        style={{
          width: 900,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
          position: "relative",
        }}
      >
        {/* Left Card: BEFORE (Red) */}
        <div
          style={{
            flex: 1,
            minHeight: 410,
            background: THEME.redBg,
            border: `3px solid ${THEME.red}`,
            borderRadius: 32,
            padding: "28px 26px",
            boxShadow: "0 22px 52px rgba(239, 68, 68, 0.14)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${leftIn})`,
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 800, color: THEME.red, letterSpacing: 1.5 }}>
              ✕ BEFORE · RAW PROMPT
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 700, color: THEME.ink, marginTop: 18, lineHeight: 1.65 }}>
              &ldquo;GST reply for Mehta,
              <div style={{ marginTop: 10 }}>
                PAN{" "}
                <span
                  style={{
                    background: "#FEE2E2",
                    border: `2px solid ${THEME.red}`,
                    color: "#991B1B",
                    borderRadius: 10,
                    padding: "3px 12px",
                    fontWeight: 800,
                    fontSize: 22,
                  }}
                >
                  ABCDE1234F
                </span>
              </div>
              <div style={{ marginTop: 10 }}>
                Ph{" "}
                <span
                  style={{
                    background: "#FEE2E2",
                    border: `2px solid ${THEME.red}`,
                    color: "#991B1B",
                    borderRadius: 10,
                    padding: "3px 12px",
                    fontWeight: 800,
                    fontSize: 22,
                  }}
                >
                  98200-00123
                </span>
                &rdquo;
              </div>
            </div>
          </div>

          <div style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 800, color: "#B91C1C" }}>
            Example · Raw IDs Exposed
          </div>
        </div>

        {/* Center Blue Shield Arrow */}
        <div
          style={{
            width: 66,
            height: 66,
            borderRadius: 33,
            background: THEME.blue,
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_SANS,
            fontSize: 32,
            fontWeight: 800,
            boxShadow: "0 14px 30px rgba(37, 99, 235, 0.3)",
            transform: `scale(${arrowPulse})`,
            flexShrink: 0,
          }}
        >
          →
        </div>

        {/* Right Card: AFTER (Green) */}
        <div
          style={{
            flex: 1,
            minHeight: 410,
            background: THEME.greenBg,
            border: `3px solid ${THEME.green}`,
            borderRadius: 32,
            padding: "28px 26px",
            boxShadow: "0 22px 52px rgba(22, 163, 74, 0.16)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            transform: `scale(${interpolate(afterIn, [0, 1], [0.88, 1])})`,
            opacity: interpolate(afterIn, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          {/* Subtle 2D Sparkle Ticks after sparkleFrame */}
          {frame >= sparkleFrame && (
            <svg
              width="440"
              height="450"
              viewBox="-220 -225 440 450"
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
                opacity: burstIn,
              }}
            >
              {[
                { x: -195, y: -195 },
                { x: 195, y: -190 },
                { x: 198, y: 192 },
                { x: -190, y: 195 },
              ].map((pt, idx) => (
                <polygon
                  key={idx}
                  points="0,-9 9,0 0,9 -9,0"
                  transform={`translate(${pt.x}, ${pt.y + Math.sin(frame * 0.2 + idx) * 4})`}
                  fill={THEME.green}
                />
              ))}
            </svg>
          )}

          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 800, color: THEME.green, letterSpacing: 1.5 }}>
              AFTER · MASKED PROMPT ✓
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 700, color: THEME.ink, marginTop: 18, lineHeight: 1.65 }}>
              &ldquo;GST reply for [CLIENT_1],
              <div style={{ marginTop: 10 }}>
                PAN{" "}
                <span
                  style={{
                    background: "#DCFCE7",
                    border: `2px solid ${THEME.green}`,
                    color: THEME.ink,
                    borderRadius: 10,
                    padding: "3px 12px",
                    fontWeight: 800,
                    fontSize: 22,
                  }}
                >
                  [PAN_1]
                </span>
              </div>
              <div style={{ marginTop: 10 }}>
                Ph{" "}
                <span
                  style={{
                    background: "#DCFCE7",
                    border: `2px solid ${THEME.green}`,
                    color: THEME.ink,
                    borderRadius: 10,
                    padding: "3px 12px",
                    fontWeight: 800,
                    fontSize: 22,
                  }}
                >
                  [PHONE_1]
                </span>
                &rdquo;
              </div>
            </div>
          </div>

          <div style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 800, color: THEME.green }}>
            Example · Patterns Hidden
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad02 Scene 07: Shield + Scanner + Comment MASK -> Brand Outro (181 f)      */
/* -------------------------------------------------------------------------- */
export const Ad02Scene07Cta: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroStart = Math.max(55, durationInFrames - 40); // 141
  const showOutro = frame >= outroStart;

  if (showOutro) {
    const logoIn = spring({
      frame: frame - outroStart,
      fps,
      config: { damping: 15, stiffness: 180 },
    });
    const pillPulse = 1 + Math.sin((frame - outroStart) * 0.25) * 0.03;

    return (
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 140 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `scale(${interpolate(logoIn, [0, 1], [0.88, 1])})`,
            opacity: logoIn,
          }}
        >
          <DeveloperBeeLockup />
          <div
            style={{
              marginTop: 34,
              background: THEME.blue,
              color: "#FFFFFF",
              fontFamily: FONT_SANS,
              fontSize: 34,
              fontWeight: 800,
              padding: "16px 46px",
              borderRadius: 999,
              boxShadow: "0 18px 42px rgba(37, 99, 235, 0.28)",
              transform: `scale(${pillPulse})`,
            }}
          >
            Comment MASK 👇
          </div>
          <div style={{ marginTop: 22, fontFamily: FONT_SANS, fontSize: 24, fontWeight: 600, color: THEME.muted }}>
            developerbee.online
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps, true);
  const cardIn = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
  const barIn = spring({ frame: frame - 12, fps, config: { damping: 18, stiffness: 180 } });

  const wave1 = (frame % 42) / 42;
  const wave2 = ((frame + 21) % 42) / 42;
  const scanLineY = 56 + Math.sin(frame * 0.16) * 22;

  // Typewriter aligned to generate_audio_ad02.py key SFX: typeStart + 0, 4, 8, 12
  const keyword = "MASK";
  const typeStart = Math.max(18, outroStart - 34); // 107
  const chars =
    frame < typeStart
      ? 0
      : Math.min(keyword.length, Math.floor((frame - typeStart) / 4) + 1);
  const showCaret = frame >= typeStart && Math.floor(frame / 6) % 2 === 0;

  const pointerSlide = interpolate(frame, [typeStart + 8, typeStart + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const pointerVisible = frame >= typeStart + 8;
  const postPress =
    frame >= typeStart + 18 && frame <= typeStart + 26
      ? interpolate(frame, [typeStart + 18, typeStart + 22, typeStart + 26], [1, 0.9, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const postRing = interpolate(frame, [typeStart + 20, outroStart - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pills = ["PAN / Aadhaar Mask", "Live Prompt Test", "Masking Log"];

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 340,
        gap: 30,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {/* Top Card: 2D Shield + Prompt Scanner Icon */}
      <div
        style={{
          width: 740,
          height: 420,
          borderRadius: 36,
          background: "linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 55%, #ECFEFF 100%)",
          border: "2px solid #E2E8F0",
          boxShadow: "0 28px 68px rgba(20, 33, 87, 0.14)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "28px 34px",
          textAlign: "center",
          transform: `scale(${cardIn})`,
        }}
      >
        <svg width="144" height="144" viewBox="0 0 144 144">
          <circle
            cx="72"
            cy="72"
            r={interpolate(wave1, [0, 1], [34, 68])}
            fill="none"
            stroke={THEME.cyan}
            strokeWidth="2.5"
            opacity={interpolate(wave1, [0, 1], [0.7, 0])}
          />
          <circle
            cx="72"
            cy="72"
            r={interpolate(wave2, [0, 1], [34, 68])}
            fill="none"
            stroke={THEME.blue}
            strokeWidth="2.5"
            opacity={interpolate(wave2, [0, 1], [0.7, 0])}
          />
          {/* 2D Shield */}
          <path
            d="M72 22 L34 38 V68 C34 95 50 116 72 124 C94 116 110 95 110 68 V38 L72 22 Z"
            fill="#FFFFFF"
            stroke={THEME.ink}
            strokeWidth="4"
          />
          {/* Prompt bars inside shield */}
          <rect x="52" y="54" width="40" height="7" rx="3.5" fill="#CBD5E1" />
          <rect x="52" y="68" width="40" height="7" rx="3.5" fill={THEME.blue} />
          <rect x="52" y="82" width="28" height="7" rx="3.5" fill={THEME.green} />
          {/* Animated horizontal scanner line */}
          <line x1="44" y1={scanLineY} x2="100" y2={scanLineY} stroke={THEME.cyan} strokeWidth="3.5" strokeLinecap="round" />
        </svg>

        <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 800, color: THEME.ink, marginTop: 12 }}>
          Free 30-Min AI Exposure Check
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
          {pills.map((label, idx) => {
            const pIn = spring({
              frame: frame - (14 + idx * 8),
              fps,
              config: { damping: 15, stiffness: 200 },
            });
            return (
              <div
                key={label}
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid #CBD5E1",
                  borderRadius: 999,
                  padding: "8px 16px",
                  fontFamily: FONT_SANS,
                  fontSize: 16,
                  fontWeight: 800,
                  color: THEME.navy,
                  boxShadow: "0 6px 16px rgba(20, 33, 87, 0.06)",
                  transform: `translateY(${interpolate(pIn, [0, 1], [12, 0])}px) scale(${pIn})`,
                  opacity: pIn,
                }}
              >
                ✓ {label}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Comment Bar */}
      <div
        style={{
          width: 740,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 999,
          padding: "14px 16px 14px 26px",
          boxShadow: "0 20px 50px rgba(20, 33, 87, 0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          transform: `translateY(${interpolate(barIn, [0, 1], [28, 0])}px)`,
          opacity: barIn,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <BeeMark size={40} color={THEME.ink} accent={THEME.cyan} />
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 34,
              fontWeight: 800,
              color: chars > 0 ? THEME.ink : THEME.muted,
              letterSpacing: chars > 0 ? 3 : 0,
            }}
          >
            {chars > 0 ? `${keyword.slice(0, chars)}${showCaret ? "|" : ""}` : "Add a comment..."}
          </span>
        </div>

        <div style={{ position: "relative" }}>
          {postRing > 0 && postRing < 1 && (
            <div
              style={{
                position: "absolute",
                inset: -interpolate(postRing, [0, 1], [2, 22]),
                borderRadius: 999,
                border: `3px solid ${THEME.blue}`,
                opacity: interpolate(postRing, [0, 1], [0.8, 0]),
                pointerEvents: "none",
              }}
            />
          )}

          <div
            style={{
              background: THEME.blue,
              color: "#FFFFFF",
              fontFamily: FONT_SANS,
              fontSize: 26,
              fontWeight: 800,
              padding: "14px 38px",
              borderRadius: 999,
              transform: `scale(${postPress})`,
            }}
          >
            Post
          </div>

          {pointerVisible && (
            <svg
              width="40"
              height="44"
              viewBox="0 0 36 40"
              style={{
                position: "absolute",
                right: 12,
                bottom: -16,
                transform: `translate(${interpolate(pointerSlide, [0, 1], [46, 0])}px, ${interpolate(
                  pointerSlide,
                  [0, 1],
                  [34, 0]
                )}px) scale(${postPress})`,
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
    </AbsoluteFill>
  );
};
