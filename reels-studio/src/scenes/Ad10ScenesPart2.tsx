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
/* Ad10 Scene 04: Ask on WhatsApp -> Instant Summary (96 f)                   */
/* -------------------------------------------------------------------------- */
export const Ad10Scene04Fix2: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);

  const qIn = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 200 } });
  const sumIn = spring({ frame: frame - 22, fps, config: { damping: 14, stiffness: 195 } });

  const metrics = [
    { label: "Today Sales", value: "₹4.8L", delay: 26 },
    { label: "Pending Dues", value: "₹1.9L", delay: 32 },
    { label: "Overdue Parties", value: "3", delay: 38 },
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
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.cyan }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink }}>
          02 · Ask on WhatsApp
        </span>
      </div>

      {/* Stage Card */}
      <div
        style={{
          width: 860,
          height: 520,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          padding: "32px 38px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Owner WhatsApp Query */}
        <div
          style={{
            alignSelf: "flex-end",
            background: "#DCFCE7",
            border: "1.5px solid #86EFAC",
            borderRadius: "22px 22px 6px 22px",
            padding: "16px 26px",
            transform: `translateY(${interpolate(qIn, [0, 1], [14, 0])}px)`,
            opacity: qIn,
          }}
        >
          <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: THEME.ink }}>
            Example · &ldquo;Aaj ka pending payment?&rdquo;
          </span>
        </div>

        {/* Instant Summary Card */}
        <div
          style={{
            background: "#F8FAFC",
            border: `2.5px solid ${THEME.blue}`,
            borderRadius: 28,
            padding: "24px 28px",
            transform: `translateY(${interpolate(sumIn, [0, 1], [18, 0])}px)`,
            opacity: sumIn,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <span style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 800, color: THEME.blue, letterSpacing: 1 }}>
              WHATSAPP SUMMARY · EXAMPLE DATA
            </span>
            <span
              style={{
                background: THEME.greenBg,
                border: `1.5px solid ${THEME.green}`,
                color: THEME.green,
                borderRadius: 999,
                padding: "5px 14px",
                fontFamily: FONT_SANS,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              ✓ Instant Summary
            </span>
          </div>

          <div style={{ display: "flex", gap: 16 }}>
            {metrics.map((m) => {
              const mIn = spring({ frame: frame - m.delay, fps, config: { damping: 14, stiffness: 210 } });
              return (
                <div
                  key={m.label}
                  style={{
                    flex: 1,
                    background: "#FFFFFF",
                    border: "1.5px solid #CBD5E1",
                    borderRadius: 20,
                    padding: "18px 16px",
                    textAlign: "center",
                    transform: `scale(${mIn})`,
                  }}
                >
                  <div style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 700, color: THEME.muted }}>
                    {m.label}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 800, color: THEME.ink, marginTop: 6 }}>
                    {m.value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ textAlign: "center", fontFamily: FONT_SANS, fontSize: 18, fontWeight: 700, color: THEME.inkSoft }}>
          Example data · Live Tally &amp; Excel sync
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad10 Scene 05: Owner-Only Verified Number (57 f)                           */
/* -------------------------------------------------------------------------- */
export const Ad10Scene05Fix3: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const popFrame = Math.round(durationInFrames * 0.55); // ~31

  const row1In = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 210 } });
  const row2In = spring({ frame: frame - (popFrame - 8), fps, config: { damping: 12, stiffness: 220 } });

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
          03 · Owner-Only Verified Number
        </span>
      </div>

      {/* Stage Card */}
      <div
        style={{
          width: 860,
          height: 520,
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
        <div style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: THEME.ink }}>
          Number Verification Gate · Example
        </div>

        {/* Row 1: Verified Owner */}
        <div
          style={{
            background: THEME.greenBg,
            border: `2.5px solid ${THEME.green}`,
            borderRadius: 24,
            padding: "26px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${row1In})`,
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: THEME.ink }}>
              Verified Owner Number
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 700, color: THEME.green, marginTop: 4 }}>
              Phone Auth ✓
            </div>
          </div>
          <div
            style={{
              background: "#FFFFFF",
              border: `2px solid ${THEME.green}`,
              borderRadius: 999,
              padding: "10px 22px",
              fontFamily: FONT_SANS,
              fontSize: 18,
              fontWeight: 800,
              color: THEME.green,
            }}
          >
            ✓ Summary Unlocked
          </div>
        </div>

        {/* Row 2: Unverified / Staff Number */}
        <div
          style={{
            background: THEME.redBg,
            border: `2.5px solid ${THEME.red}`,
            borderRadius: 24,
            padding: "26px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(row2In, [0, 1], [0.9, 1])})`,
            opacity: interpolate(row2In, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: "#991B1B" }}>
              Unverified / Staff Number
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 700, color: THEME.red, marginTop: 4 }}>
              Blocked ✕
            </div>
          </div>
          <div
            style={{
              background: "#FFFFFF",
              border: `2px solid ${THEME.red}`,
              borderRadius: 999,
              padding: "10px 22px",
              fontFamily: FONT_SANS,
              fontSize: 18,
              fontWeight: 800,
              color: THEME.red,
            }}
          >
            ✕ Access Denied
          </div>
        </div>

        <div style={{ textAlign: "center", fontFamily: FONT_SANS, fontSize: 17, fontWeight: 700, color: THEME.muted }}>
          Replies sent only to whitelisted owner numbers
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad10 Scene 06: Executive BI Summary + 3-Bar Chart (72 f)                   */
/* -------------------------------------------------------------------------- */
export const Ad10Scene06Payoff: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const stampGood = spring({ frame: frame - 6, fps, config: { damping: 14, stiffness: 190 } });
  const sparkleFrame = Math.round(durationInFrames * 0.58); // ~42
  const burstIn = spring({ frame: frame - sparkleFrame, fps, config: { damping: 14, stiffness: 170 } });

  const bars = [
    { label: "Sales", val: "₹4.8L", h: 150, color: THEME.blue },
    { label: "Cash In", val: "₹2.9L", h: 98, color: THEME.green },
    { label: "Pending", val: "₹1.9L", h: 68, color: THEME.orange },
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
          marginBottom: 24,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.green }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          Example data · Executive BI Summary
        </span>
      </div>

      {/* Hero Green Card */}
      <div style={{ position: "relative" }}>
        {frame >= sparkleFrame && (
          <svg
            width="920"
            height="490"
            viewBox="-460 -245 920 490"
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
              { x: -410, y: -190 },
              { x: 412, y: -188 },
              { x: -415, y: 190 },
              { x: 410, y: 188 },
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
            width: 840,
            height: 430,
            borderRadius: 40,
            background: THEME.greenBg,
            border: `4px solid ${THEME.green}`,
            boxShadow: "0 28px 70px rgba(22, 163, 74, 0.20)",
            padding: "30px 44px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(stampGood, [0, 1], [0.92, 1])})`,
          }}
        >
          {/* Animated 3-Bar Chart */}
          <div
            style={{
              height: 250,
              background: "#FFFFFF",
              border: "1.5px solid #BBF7D0",
              borderRadius: 26,
              padding: "20px 44px 18px",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-around",
            }}
          >
            {bars.map((b, idx) => {
              const barGrow = spring({
                frame: frame - (8 + idx * 6),
                fps,
                config: { damping: 14, stiffness: 180 },
              });
              const curH = b.h * barGrow;
              return (
                <div key={b.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
                    {b.val}
                  </span>
                  <div
                    style={{
                      width: 96,
                      height: curH,
                      borderRadius: "14px 14px 6px 6px",
                      background: b.color,
                    }}
                  />
                  <span style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 800, color: THEME.inkSoft }}>
                    {b.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Bottom Payoff Pill */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 800, color: THEME.green }}>
              Example data · Tally + Excel
            </span>
            <div
              style={{
                background: "#FFFFFF",
                border: `2px solid ${THEME.green}`,
                borderRadius: 999,
                padding: "10px 26px",
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 800,
                color: THEME.ink,
              }}
            >
              Poora Hisaab · Ek Sawaal Door ✓
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad10 Scene 07: Ledger Chart + WhatsApp + Comment HISAB -> Outro (125 f)    */
/* -------------------------------------------------------------------------- */
export const Ad10Scene07Cta: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroStart = Math.max(55, durationInFrames - 40); // 85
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
            Comment HISAB 👇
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
  const barIn = spring({ frame: frame - 10, fps, config: { damping: 18, stiffness: 180 } });

  const wave1 = (frame % 42) / 42;
  const wave2 = ((frame + 21) % 42) / 42;

  // Typewriter aligned to generate_audio_ad10.py: 5 key hits for HISAB at typeStart + 0,4,8,12,16
  const keyword = "HISAB";
  const typeStart = Math.max(18, outroStart - 38); // 47
  const chars =
    frame < typeStart
      ? 0
      : Math.min(keyword.length, Math.floor((frame - typeStart) / 4) + 1);
  const showCaret = frame >= typeStart && Math.floor(frame / 6) % 2 === 0;

  const pointerSlide = interpolate(frame, [typeStart + 12, typeStart + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const pointerVisible = frame >= typeStart + 12;
  const postPress =
    frame >= typeStart + 22 && frame <= typeStart + 30
      ? interpolate(frame, [typeStart + 22, typeStart + 26, typeStart + 30], [1, 0.9, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const postRing = interpolate(frame, [typeStart + 24, outroStart - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pills = ["Tally + Excel Sync", "WhatsApp Summary", "Owner-Only Access"];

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
      {/* Top Card: Ledger Chart + WhatsApp Bubble SVG */}
      <div
        style={{
          width: 740,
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
            stroke={THEME.green}
            strokeWidth="2.5"
            opacity={interpolate(wave1, [0, 1], [0.65, 0])}
          />
          <circle
            cx="72"
            cy="72"
            r={interpolate(wave2, [0, 1], [34, 68])}
            fill="none"
            stroke={THEME.blue}
            strokeWidth="2.5"
            opacity={interpolate(wave2, [0, 1], [0.65, 0])}
          />
          {/* WhatsApp-style Speech Bubble + Mini Bar Chart */}
          <path
            d="M36 42 C36 33 43 26 52 26 H92 C101 26 108 33 108 42 V84 C108 93 101 100 92 100 H60 L42 114 V100 C38 97 36 91 36 84 Z"
            fill="#FFFFFF"
            stroke={THEME.ink}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <rect x="52" y="68" width="10" height="18" rx="3" fill={THEME.blue} />
          <rect x="67" y="54" width="10" height="32" rx="3" fill={THEME.cyan} />
          <rect x="82" y="44" width="10" height="42" rx="3" fill={THEME.green} />
        </svg>

        <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 800, color: THEME.ink, marginTop: 12 }}>
          Free 30-Min Tally + AI Check
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
          {pills.map((label, idx) => {
            const pIn = spring({
              frame: frame - (10 + idx * 7),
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
