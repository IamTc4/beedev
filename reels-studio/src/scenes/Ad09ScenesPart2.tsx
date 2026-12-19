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
/* Ad09 Scene 04: New Staff Learns by Asking (58 f)                           */
/* -------------------------------------------------------------------------- */
export const Ad09Scene04Fix2: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);

  const qIn = spring({ frame: frame - 3, fps, config: { damping: 16, stiffness: 205 } });
  const aIn = spring({ frame: frame - 16, fps, config: { damping: 14, stiffness: 200 } });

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
          02 · New Staff Learns by Asking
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
        <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 800, color: THEME.blue }}>
          Example · Day 1 Onboarding
        </div>

        {/* New Associate Question */}
        <div
          style={{
            alignSelf: "flex-end",
            background: "#EFF6FF",
            border: "1.5px solid #BFDBFE",
            borderRadius: "22px 22px 6px 22px",
            padding: "18px 26px",
            maxWidth: 680,
            transform: `translateY(${interpolate(qIn, [0, 1], [14, 0])}px)`,
            opacity: qIn,
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 13, fontWeight: 800, color: THEME.blue, marginBottom: 4 }}>
            NEW ASSOCIATE · EXAMPLE
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: THEME.ink }}>
            &ldquo;Mehta case ka last filing process kya tha?&rdquo;
          </div>
        </div>

        {/* Instant Grounded Answer */}
        <div
          style={{
            background: THEME.greenBg,
            border: `2.5px solid ${THEME.green}`,
            borderRadius: 24,
            padding: "22px 28px",
            transform: `translateY(${interpolate(aIn, [0, 1], [16, 0])}px)`,
            opacity: aIn,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 800, color: THEME.green }}>
              COMPANY AI ANSWER · EXAMPLE
            </span>
            <span
              style={{
                background: "#FFFFFF",
                border: `1.5px solid ${THEME.green}`,
                borderRadius: 999,
                padding: "5px 14px",
                fontFamily: FONT_SANS,
                fontSize: 15,
                fontWeight: 800,
                color: THEME.green,
              }}
            >
              ✓ Fast Onboarding
            </span>
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink, lineHeight: 1.4 }}>
            Step-by-step GST reconciliation + Annexure B checklist ready.
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 700, color: THEME.navy, marginTop: 10 }}>
            📄 Source: Client_SOPs.pdf · Page 4
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad09 Scene 05: Full Code & Data Ownership (141 f)                          */
/* -------------------------------------------------------------------------- */
export const Ad09Scene05Fix3: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const popFrame = Math.round(durationInFrames * 0.55); // ~78
  const badgePop = spring({ frame: frame - popFrame, fps, config: { damping: 12, stiffness: 220 } });

  const items = [
    { label: "System In Your Name", sub: "Your firm domain & accounts", delay: 8 },
    { label: "Code Ownership: Yours", sub: "Private repo under your org", delay: 32 },
    { label: "Data Ownership: Yours", sub: "Client files stay inside your control", delay: 56 },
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
          03 · Full Code &amp; Data Ownership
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
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {items.map((item) => {
            const rIn = spring({ frame: frame - item.delay, fps, config: { damping: 14, stiffness: 200 } });
            return (
              <div
                key={item.label}
                style={{
                  background: "#F8FAFC",
                  border: `2px solid ${THEME.green}`,
                  borderRadius: 22,
                  padding: "20px 26px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transform: `translateY(${interpolate(rIn, [0, 1], [16, 0])}px)`,
                  opacity: rIn,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: THEME.ink }}>
                    {item.label}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 700, color: THEME.inkSoft, marginTop: 4 }}>
                    {item.sub}
                  </div>
                </div>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    background: THEME.green,
                    color: "#FFFFFF",
                    fontFamily: FONT_SANS,
                    fontSize: 24,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  ✓
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Zero Vendor Lock-In Badge */}
        {frame >= popFrame && (
          <div
            style={{
              alignSelf: "center",
              background: THEME.blue,
              color: "#FFFFFF",
              borderRadius: 999,
              padding: "12px 32px",
              fontFamily: FONT_SANS,
              fontSize: 21,
              fontWeight: 800,
              boxShadow: "0 14px 30px rgba(37, 99, 235, 0.25)",
              transform: `scale(${badgePop})`,
            }}
          >
            ✓ Zero Vendor Lock-In
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad09 Scene 06: Company-Owned Knowledge Asset (104 f)                       */
/* -------------------------------------------------------------------------- */
export const Ad09Scene06Payoff: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const stampGood = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 190 } });
  const sparkleFrame = Math.round(durationInFrames * 0.58); // ~60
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
          marginBottom: 24,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.green }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          Company-Owned Knowledge Asset
        </span>
      </div>

      {/* Hero Green Card */}
      <div style={{ position: "relative" }}>
        {frame >= sparkleFrame && (
          <svg
            width="920"
            height="480"
            viewBox="-460 -240 920 480"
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
              { x: -410, y: -185 },
              { x: 412, y: -182 },
              { x: -415, y: 185 },
              { x: 410, y: 182 },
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
            height: 420,
            borderRadius: 40,
            background: THEME.greenBg,
            border: `4px solid ${THEME.green}`,
            boxShadow: "0 28px 70px rgba(22, 163, 74, 0.20)",
            padding: "36px 46px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            textAlign: "center",
            transform: `scale(${interpolate(stampGood, [0, 1], [0.92, 1])})`,
          }}
        >
          {/* Subtle Staff Rotation Strip */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              background: "#FFFFFF",
              border: "1.5px solid #BBF7D0",
              borderRadius: 999,
              padding: "10px 24px",
              fontFamily: FONT_SANS,
              fontSize: 18,
              fontWeight: 800,
              color: THEME.inkSoft,
            }}
          >
            <span>👤 Staff A</span>
            <span style={{ color: THEME.blue }}>→</span>
            <span>👤 Staff B</span>
            <span style={{ color: THEME.green }}>· Knowledge Stays Here</span>
          </div>

          <div style={{ fontFamily: FONT_SANS, fontSize: 44, fontWeight: 800, color: THEME.ink }}>
            KNOWLEDGE: COMPANY OWNED ✓
          </div>

          <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 700, color: THEME.green }}>
            Staff aate-jaate rahenge, knowledge rehta hai
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad09 Scene 07: Vault + Knowledge Book + Comment OWN -> Outro (166 f)       */
/* -------------------------------------------------------------------------- */
export const Ad09Scene07Cta: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroStart = Math.max(55, durationInFrames - 40); // 126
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
            Comment OWN 👇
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

  // Typewriter aligned to generate_audio_ad09.py: 3 key hits for OWN at typeStart + 0,4,8
  const keyword = "OWN";
  const typeStart = Math.max(18, outroStart - 30); // 96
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

  const pills = ["Company Knowledge Base", "New Staff Q&A", "Full Ownership"];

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
      {/* Top Card: Vault + Knowledge Book SVG */}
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
          {/* Open Knowledge Book */}
          <path
            d="M72 46 C58 38 40 40 34 44 V96 C40 92 58 90 72 98 C86 90 104 92 110 96 V44 C104 40 86 38 72 46 Z"
            fill="#FFFFFF"
            stroke={THEME.ink}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <line x1="72" y1="46" x2="72" y2="98" stroke={THEME.blue} strokeWidth="3" />
          <line x1="44" y1="58" x2="62" y2="58" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          <line x1="44" y1="70" x2="62" y2="70" stroke={THEME.blue} strokeWidth="4" strokeLinecap="round" />
          <line x1="82" y1="58" x2="100" y2="58" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          <line x1="82" y1="70" x2="100" y2="70" stroke={THEME.green} strokeWidth="4" strokeLinecap="round" />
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
