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
/* Ad12 Scene 04: Update 2 · Separate Approval Channel (58 f)                 */
/* -------------------------------------------------------------------------- */
export const Ad12Scene04Fix2: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const lane1 = spring({ frame: frame - 2, fps, config: { damping: 15, stiffness: 210 } });
  const shield = spring({ frame: frame - 10, fps, config: { damping: 13, stiffness: 220 } });
  const lane2 = spring({ frame: frame - 16, fps, config: { damping: 15, stiffness: 210 } });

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
          opacity: enter,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.cyan }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          02 · Separate Approval Channel
        </span>
      </div>

      {/* Main Card */}
      <div
        style={{
          width: 860,
          height: 520,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          padding: "30px 34px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 18 }}>
          {/* Lane 1: Request Channel */}
          <div
            style={{
              flex: 1,
              height: 330,
              background: "#FFF7ED",
              border: `2px solid ${THEME.orange}`,
              borderRadius: 26,
              padding: "24px 22px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: lane1,
              transform: `translateY(${interpolate(lane1, [0, 1], [14, 0])}px)`,
            }}
          >
            <span
              style={{
                alignSelf: "flex-start",
                background: THEME.orange,
                color: "#FFFFFF",
                borderRadius: 999,
                padding: "6px 16px",
                fontFamily: FONT_SANS,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              CHANNEL 1 · CALL / CHAT
            </span>
            <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: THEME.ink }}>
              Request Only
            </div>
            <div
              style={{
                background: "#FFFFFF",
                border: "1.5px solid #FED7AA",
                borderRadius: 16,
                padding: "12px 16px",
                fontFamily: FONT_SANS,
                fontSize: 18,
                fontWeight: 800,
                color: THEME.red,
              }}
            >
              ✕ Cannot Release Funds
            </div>
          </div>

          {/* Center Shield Divider */}
          <div style={{ transform: `scale(${shield})`, flexShrink: 0 }}>
            <svg width="64" height="64" viewBox="0 0 64 64">
              <path
                d="M32 6 L54 14 V33 C54 46 44 55 32 59 C20 55 10 46 10 33 V14 Z"
                fill="#EFF6FF"
                stroke={THEME.blue}
                strokeWidth="3.5"
              />
              <line x1="32" y1="18" x2="32" y2="46" stroke={THEME.blue} strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </div>

          {/* Lane 2: Separate Approval Channel */}
          <div
            style={{
              flex: 1.08,
              height: 330,
              background: "linear-gradient(150deg, #EFF6FF 0%, #FFFFFF 60%, #F0FDF4 100%)",
              border: `3px solid ${THEME.blue}`,
              borderRadius: 26,
              padding: "24px 22px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: lane2,
              transform: `translateY(${interpolate(lane2, [0, 1], [14, 0])}px)`,
            }}
          >
            <span
              style={{
                alignSelf: "flex-start",
                background: THEME.blue,
                color: "#FFFFFF",
                borderRadius: 999,
                padding: "6px 16px",
                fontFamily: FONT_SANS,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              CHANNEL 2 · APPROVAL FLOW
            </span>
            <div style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink }}>
              Owner 1-Tap Sign-Off ✓
            </div>
            <div
              style={{
                background: THEME.greenBg,
                border: `1.5px solid ${THEME.green}`,
                borderRadius: 16,
                padding: "12px 16px",
                fontFamily: FONT_SANS,
                fontSize: 18,
                fontWeight: 800,
                color: THEME.green,
              }}
            >
              ✓ Separate Verified Release
            </div>
          </div>
        </div>

        {/* Bottom Rule Strip */}
        <div
          style={{
            alignSelf: "center",
            background: THEME.navy,
            color: "#FFFFFF",
            borderRadius: 999,
            padding: "12px 34px",
            fontFamily: FONT_SANS,
            fontSize: 21,
            fontWeight: 800,
          }}
        >
          ✓ No Single-Channel Payout
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad12 Scene 05: Update 3 · Callback + Approval Record (73 f)                */
/* -------------------------------------------------------------------------- */
export const Ad12Scene05Fix3: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const popFrame = Math.round(durationInFrames * 0.55); // ~40
  const badgePop = spring({ frame: frame - popFrame, fps, config: { damping: 12, stiffness: 220 } });

  const rows = [
    { id: "CB-108", action: "Callback on Registered #", who: "14:22 IST", status: "✓ Logged", highlight: true, delay: 4 },
    { id: "AP-108", action: "Separate Channel Sign-Off", who: "Partner A", status: "✓ Logged", highlight: false, delay: 14 },
    { id: "PAY-108", action: "Payout Released", who: "Dual Trail", status: "✓ Locked", highlight: false, delay: 24 },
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
          opacity: enter,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.green }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          03 · Callback + Approval Record
        </span>
      </div>

      {/* Audit Card */}
      <div
        style={{
          width: 860,
          height: 520,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          padding: "28px 34px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 800, color: THEME.blue, letterSpacing: 1 }}>
            VERIFICATION LOG · EXAMPLE
          </span>
          <span
            style={{
              background: "#EFF6FF",
              border: "1.5px solid #BFDBFE",
              color: THEME.blue,
              borderRadius: 999,
              padding: "5px 16px",
              fontFamily: FONT_SANS,
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            Example
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {rows.map((r) => {
            const rIn = spring({ frame: frame - r.delay, fps, config: { damping: 15, stiffness: 210 } });
            return (
              <div
                key={r.id}
                style={{
                  background: r.highlight ? "#EFF6FF" : "#F8FAFC",
                  border: r.highlight ? `2.5px solid ${THEME.blue}` : "1.5px solid #E2E8F0",
                  borderRadius: 20,
                  padding: "16px 22px",
                  display: "grid",
                  gridTemplateColumns: "120px 1fr 130px 130px",
                  alignItems: "center",
                  gap: 12,
                  transform: `translateY(${interpolate(rIn, [0, 1], [12, 0])}px)`,
                  opacity: rIn,
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: THEME.ink }}>
                  {r.id}
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 700, color: THEME.ink }}>
                  {r.action}
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 700, color: THEME.inkSoft }}>
                  {r.who}
                </span>
                <span
                  style={{
                    justifySelf: "end",
                    background: THEME.greenBg,
                    border: `1.5px solid ${THEME.green}`,
                    color: THEME.green,
                    borderRadius: 999,
                    padding: "6px 14px",
                    fontFamily: FONT_SANS,
                    fontSize: 16,
                    fontWeight: 800,
                  }}
                >
                  {r.status}
                </span>
              </div>
            );
          })}
        </div>

        {frame >= popFrame ? (
          <div
            style={{
              alignSelf: "center",
              background: THEME.green,
              color: "#FFFFFF",
              borderRadius: 999,
              padding: "12px 34px",
              fontFamily: FONT_SANS,
              fontSize: 22,
              fontWeight: 800,
              boxShadow: "0 14px 30px rgba(22, 163, 74, 0.25)",
              transform: `scale(${badgePop})`,
            }}
          >
            ✓ Callback + Approval Trail Saved
          </div>
        ) : (
          <div style={{ height: 48 }} />
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad12 Scene 06: Deepfake-Era Rule · LOOKS REAL ≠ VERIFIED (53 f)            */
/* -------------------------------------------------------------------------- */
export const Ad12Scene06Payoff: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const stampGood = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 205 } });
  const sparkleFrame = Math.round(durationInFrames * 0.58); // ~31
  const burstIn = spring({ frame: frame - sparkleFrame, fps, config: { damping: 14, stiffness: 185 } });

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
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.green }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          Deepfake-Era Rule
        </span>
      </div>

      <div style={{ position: "relative" }}>
        {frame >= sparkleFrame && (
          <svg
            width="960"
            height="540"
            viewBox="-480 -270 960 540"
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
              { x: -454, y: -232 },
              { x: 454, y: -228 },
              { x: -454, y: 232 },
              { x: 454, y: 228 },
            ].map((pt, idx) => (
              <polygon
                key={idx}
                points="0,-10 10,0 0,10 -10,0"
                transform={`translate(${pt.x}, ${pt.y + Math.sin(frame * 0.25 + idx) * 5})`}
                fill={THEME.green}
              />
            ))}
          </svg>
        )}

        <div
          style={{
            width: 860,
            height: 490,
            borderRadius: 40,
            background: THEME.greenBg,
            border: `4px solid ${THEME.green}`,
            boxShadow: "0 28px 70px rgba(22, 163, 74, 0.20)",
            padding: "32px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            textAlign: "center",
            transform: `scale(${interpolate(stampGood, [0, 1], [0.92, 1])})`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: "#FFFFFF",
              border: "1.5px solid #FECACA",
              borderRadius: 999,
              padding: "10px 26px",
              fontFamily: FONT_SANS,
              fontSize: 19,
              fontWeight: 800,
              color: THEME.red,
            }}
          >
            <span>✕</span>
            <span style={{ textDecoration: "line-through", color: THEME.inkSoft }}>
              &ldquo;Looks real on video = Approved&rdquo;
            </span>
          </div>

          <div style={{ fontFamily: FONT_SANS, fontSize: 44, fontWeight: 800, color: THEME.ink }}>
            LOOKS REAL ≠ VERIFIED ✓
          </div>

          <div
            style={{
              width: "100%",
              background: "#FFFFFF",
              border: "1.5px solid #BBF7D0",
              borderRadius: 24,
              padding: "18px 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <span
              style={{
                background: "#EFF6FF",
                border: `1.5px solid ${THEME.blue}`,
                color: THEME.navy,
                borderRadius: 999,
                padding: "10px 22px",
                fontFamily: FONT_SANS,
                fontSize: 18,
                fontWeight: 800,
              }}
            >
              1. Registered Callback ✓
            </span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: THEME.green }}>→</span>
            <span
              style={{
                background: THEME.green,
                color: "#FFFFFF",
                borderRadius: 999,
                padding: "10px 22px",
                fontFamily: FONT_SANS,
                fontSize: 18,
                fontWeight: 800,
              }}
            >
              2. Separate Channel Approval ✓
            </span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 700, color: THEME.inkSoft }}>
              Example
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad12 Scene 07: CTA Shield + Comment VERIFY -> Lockup Outro (120 f)         */
/* -------------------------------------------------------------------------- */
export const Ad12Scene07Cta: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroStart = Math.max(68, durationInFrames - 40); // 80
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
            Comment VERIFY 👇
          </div>
          <div style={{ marginTop: 22, fontFamily: FONT_SANS, fontSize: 24, fontWeight: 600, color: THEME.muted }}>
            developerbee.online
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps, true);
  const cardIn = spring({ frame, fps, config: { damping: 18, stiffness: 180 } });
  const barIn = spring({ frame: frame - 10, fps, config: { damping: 18, stiffness: 185 } });

  const wave1 = (frame % 38) / 38;
  const wave2 = ((frame + 19) % 38) / 38;

  // Typewriter aligned to generate_audio_ad12.py: 6 key hits for VERIFY at typeStart + 0,3,6,9,12,15
  const keyword = "VERIFY";
  const typeStart = Math.max(16, outroStart - 38); // 42
  const chars =
    frame < typeStart
      ? 0
      : Math.min(keyword.length, Math.floor((frame - typeStart) / 3) + 1);
  const showCaret = frame >= typeStart && Math.floor(frame / 6) % 2 === 0;

  const pointerSlide = interpolate(frame, [typeStart + 12, typeStart + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const pointerVisible = frame >= typeStart + 12;
  const postPress =
    frame >= typeStart + 20 && frame <= typeStart + 28
      ? interpolate(frame, [typeStart + 20, typeStart + 24, typeStart + 28], [1, 0.9, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const postRing = interpolate(frame, [typeStart + 22, outroStart - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pills = ["Registered Callback", "Separate Channel", "Audit Record"];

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
      {/* Top Card: Shield + Phone Callback SVG */}
      <div
        style={{
          width: 760,
          height: 420,
          borderRadius: 36,
          background: "linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 55%, #F0FDF4 100%)",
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
          <path
            d="M72 30 L104 42 V72 C104 92 89 106 72 114 C55 106 40 92 40 72 V42 Z"
            fill="#FFFFFF"
            stroke={THEME.blue}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M57 73 L68 84 L90 61"
            fill="none"
            stroke={THEME.green}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 800, color: THEME.ink, marginTop: 12 }}>
          Free 30-Min Verification Check
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
          {pills.map((label, idx) => {
            const pIn = spring({
              frame: frame - (10 + idx * 6),
              fps,
              config: { damping: 15, stiffness: 205 },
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
          width: 760,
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
