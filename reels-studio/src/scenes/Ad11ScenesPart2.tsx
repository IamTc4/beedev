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
/* Ad11 Scene 04: Update 2 · Bank Account Change Separate Lock (103 f)        */
/* -------------------------------------------------------------------------- */
export const Ad11Scene04Fix2: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const cardIn = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 195 } });
  const warnIn = spring({ frame: frame - 22, fps, config: { damping: 12, stiffness: 220 } });
  const gateIn = spring({ frame: frame - 42, fps, config: { damping: 14, stiffness: 195 } });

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
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.orange }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          02 · Bank Change Lock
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
          padding: "30px 36px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Vendor Bank Update Strip */}
        <div
          style={{
            background: "#F8FAFC",
            border: "1.5px solid #CBD5E1",
            borderRadius: 24,
            padding: "20px 26px",
            transform: `translateY(${interpolate(cardIn, [0, 1], [14, 0])}px)`,
            opacity: cardIn,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 800, color: THEME.inkSoft }}>
              EXAMPLE · VENDOR BANK UPDATE
            </span>
            <span
              style={{
                background: "#FFF7ED",
                border: `1.5px solid ${THEME.orange}`,
                color: THEME.orange,
                borderRadius: 999,
                padding: "5px 16px",
                fontFamily: FONT_SANS,
                fontSize: 15,
                fontWeight: 800,
                transform: `scale(${warnIn})`,
                opacity: warnIn,
              }}
            >
              ⚠ New Bank Account Detected
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div
              style={{
                flex: 1,
                background: "#FFFFFF",
                border: "1.5px solid #E2E8F0",
                borderRadius: 16,
                padding: "14px 18px",
                fontFamily: FONT_SANS,
                fontSize: 21,
                fontWeight: 700,
                color: THEME.muted,
                textDecoration: "line-through",
              }}
            >
              Old A/C ···4821
            </div>
            <span style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: THEME.orange }}>→</span>
            <div
              style={{
                flex: 1.15,
                background: "#FFF7ED",
                border: `2px solid ${THEME.orange}`,
                borderRadius: 16,
                padding: "14px 18px",
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 800,
                color: THEME.ink,
              }}
            >
              NEW A/C ···9934
            </div>
          </div>
        </div>

        {/* Separate Owner Approval Lock Box */}
        <div
          style={{
            background: "linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 55%, #F0FDF4 100%)",
            border: `3px solid ${THEME.green}`,
            borderRadius: 26,
            padding: "24px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(gateIn, [0, 1], [0.92, 1])})`,
            opacity: gateIn,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="58" height="58" viewBox="0 0 58 58">
              <circle cx="29" cy="29" r="27" fill={THEME.greenBg} stroke={THEME.green} strokeWidth="2.5" />
              <rect x="19" y="26" width="20" height="16" rx="4" fill={THEME.green} />
              <path
                d="M23 26 V21 C23 17 35 17 35 21 V26"
                fill="none"
                stroke={THEME.green}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 800, color: THEME.ink }}>
                Separate Owner Approval Required
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 700, color: THEME.inkSoft, marginTop: 4 }}>
                Payout held until partner verifies new bank details
              </div>
            </div>
          </div>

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
            LOCKED ✓
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad11 Scene 05: Update 3 · Full Approval Audit Log (99 f)                   */
/* -------------------------------------------------------------------------- */
export const Ad11Scene05Fix3: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const popFrame = Math.round(durationInFrames * 0.55); // ~54
  const badgePop = spring({ frame: frame - popFrame, fps, config: { damping: 12, stiffness: 220 } });

  const rows = [
    { id: "TXN-402", who: "Approved by Partner A", time: "18:14 IST", status: "✓ Logged", highlight: true, delay: 6 },
    { id: "TXN-403", who: "Approved by Partner B", time: "18:42 IST", status: "✓ Logged", highlight: false, delay: 18 },
    { id: "TXN-404", who: "New A/C · Dual Check", time: "19:05 IST", status: "✓ Logged", highlight: false, delay: 30 },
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
          03 · Full Approval Log
        </span>
      </div>

      {/* Audit Log Card */}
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
            APPROVAL AUDIT LOG · EXAMPLE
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

        {/* Rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {rows.map((r) => {
            const rIn = spring({ frame: frame - r.delay, fps, config: { damping: 15, stiffness: 205 } });
            return (
              <div
                key={r.id}
                style={{
                  background: r.highlight ? "#EFF6FF" : "#F8FAFC",
                  border: r.highlight ? `2.5px solid ${THEME.blue}` : "1.5px solid #E2E8F0",
                  borderRadius: 20,
                  padding: "16px 22px",
                  display: "grid",
                  gridTemplateColumns: "130px 1fr 130px 130px",
                  alignItems: "center",
                  gap: 12,
                  transform: `translateY(${interpolate(rIn, [0, 1], [14, 0])}px)`,
                  opacity: rIn,
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: THEME.ink }}>
                  {r.id}
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 700, color: THEME.ink }}>
                  {r.who}
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 700, color: THEME.inkSoft }}>
                  {r.time}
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

        {/* Bottom Kisne · Kab Badge */}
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
            ✓ Kisne · Kab · Permanent Record
          </div>
        ) : (
          <div style={{ height: 48 }} />
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad11 Scene 06: Payment Rule Payoff · WHATSAPP CHAT ≠ APPROVAL (132 f)      */
/* -------------------------------------------------------------------------- */
export const Ad11Scene06Payoff: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const stampGood = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 190 } });
  const sparkleFrame = Math.round(durationInFrames * 0.58); // ~77
  const burstIn = spring({ frame: frame - sparkleFrame, fps, config: { damping: 14, stiffness: 170 } });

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
          Payment Rule
        </span>
      </div>

      {/* Hero Green Card */}
      <div style={{ position: "relative" }}>
        {frame >= sparkleFrame && (
          <svg
            width="920"
            height="540"
            viewBox="-460 -270 920 540"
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
              { x: -420, y: -210 },
              { x: 420, y: -206 },
              { x: -422, y: 210 },
              { x: 418, y: 206 },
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
            padding: "30px 42px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            textAlign: "center",
            transform: `scale(${interpolate(stampGood, [0, 1], [0.92, 1])})`,
          }}
        >
          {/* Top Crossed-Out Fake Boss Chat */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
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
              &ldquo;Boss DP: Urgent transfer&rdquo;
            </span>
          </div>

          {/* Bold Verified Banner */}
          <div style={{ fontFamily: FONT_SANS, fontSize: 40, fontWeight: 800, color: THEME.ink }}>
            WHATSAPP CHAT ≠ APPROVAL ✓
          </div>

          {/* Owner 1-Tap Approve / Reject Card */}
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
            }}
          >
            <div style={{ textAlign: "left" }}>
              <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: THEME.inkSoft }}>
                EXAMPLE · OWNER 1-TAP CONTROL
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink, marginTop: 4 }}>
                Vendor Payout · ₹4.2L
              </div>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <span
                style={{
                  background: THEME.green,
                  color: "#FFFFFF",
                  borderRadius: 999,
                  padding: "10px 24px",
                  fontFamily: FONT_SANS,
                  fontSize: 18,
                  fontWeight: 800,
                }}
              >
                Approve ✓
              </span>
              <span
                style={{
                  background: THEME.redBg,
                  border: `1.5px solid ${THEME.red}`,
                  color: THEME.red,
                  borderRadius: 999,
                  padding: "10px 22px",
                  fontFamily: FONT_SANS,
                  fontSize: 18,
                  fontWeight: 800,
                }}
              >
                Reject ✕
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad11 Scene 07: CTA Shield + Comment PAY -> Lockup Outro (153 f)            */
/* -------------------------------------------------------------------------- */
export const Ad11Scene07Cta: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroStart = Math.max(55, durationInFrames - 40); // 113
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
            Comment PAY 👇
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

  // Typewriter aligned to generate_audio_ad11.py: 3 key hits for PAY at typeStart + 0,4,8
  const keyword = "PAY";
  const typeStart = Math.max(18, outroStart - 30); // 83
  const chars =
    frame < typeStart
      ? 0
      : Math.min(keyword.length, Math.floor((frame - typeStart) / 4) + 1);
  const showCaret = frame >= typeStart && Math.floor(frame / 6) % 2 === 0;

  const pointerSlide = interpolate(frame, [typeStart + 6, typeStart + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const pointerVisible = frame >= typeStart + 6;
  const postPress =
    frame >= typeStart + 14 && frame <= typeStart + 22
      ? interpolate(frame, [typeStart + 14, typeStart + 18, typeStart + 22], [1, 0.9, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const postRing = interpolate(frame, [typeStart + 16, outroStart - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pills = ["Approval Flow", "Bank-Change Gate", "Audit Log"];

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
      {/* Top Card: Shield + Approval Check SVG */}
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
          {/* Vector Shield + Checkmark */}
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
          Free 30-Min AI &amp; Approval Check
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
                  padding: "8px 18px",
                  fontFamily: FONT_SANS,
                  fontSize: 17,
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
