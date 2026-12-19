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
/* Ad03 Scene 04: No-Guessing Rule ("Is document mein nahi hai") (98 f)      */
/* -------------------------------------------------------------------------- */
export const Ad03Scene04Fix2: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);

  const magX = interpolate(frame, [8, 42], [110, 290], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const magY = 74 + Math.sin(frame * 0.25) * 14;
  const replyPop = spring({
    frame: frame - 38,
    fps,
    config: { damping: 13, stiffness: 200 },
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
          02 · No-Guessing Rule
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
          padding: "30px 38px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top Query */}
        <div
          style={{
            background: "#EFF6FF",
            border: "1.5px solid #BFDBFE",
            borderRadius: 20,
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
            Example · &ldquo;Litigation discount milega?&rdquo;
          </span>
          <span style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 800, color: THEME.blue }}>
            Searching approved docs...
          </span>
        </div>

        {/* Middle: Animated 2D Magnifier scanning Fee_Sheet.pdf */}
        <div
          style={{
            height: 164,
            background: "#F8FAFC",
            border: "1.5px solid #CBD5E1",
            borderRadius: 24,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 32px",
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 800, color: THEME.ink }}>
              📄 Fee_Sheet.pdf (Example)
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 700, color: THEME.muted, marginTop: 6 }}>
              Checking GST Audit, Return Filing, Advisory...
            </div>
          </div>

          <div
            style={{
              background: "#FFF1F2",
              border: "1.5px solid #FCA5A5",
              color: "#B91C1C",
              borderRadius: 999,
              padding: "8px 18px",
              fontFamily: FONT_SANS,
              fontSize: 16,
              fontWeight: 800,
            }}
          >
            0 matches in sheet
          </div>

          {/* 2D Vector Magnifier */}
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            style={{
              position: "absolute",
              left: magX,
              top: magY - 38,
              pointerEvents: "none",
            }}
          >
            <circle cx="34" cy="34" r="22" fill="#DBEAFE" fillOpacity="0.45" stroke={THEME.blue} strokeWidth="4.5" />
            <line x1="50" y1="50" x2="68" y2="68" stroke={THEME.ink} strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>

        {/* Bottom Honest Reply */}
        <div
          style={{
            background: THEME.greenBg,
            border: `2.5px solid ${THEME.green}`,
            borderRadius: 24,
            padding: "22px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(replyPop, [0, 1], [0.92, 1])})`,
            opacity: replyPop,
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: THEME.green, letterSpacing: 1 }}>
              HONEST FALLBACK · NO HALLUCINATION
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 27, fontWeight: 800, color: THEME.ink, marginTop: 4 }}>
              &ldquo;Is document mein nahi hai.&rdquo;
            </div>
          </div>
          <div
            style={{
              background: "#FFFFFF",
              border: `1.5px solid ${THEME.green}`,
              borderRadius: 999,
              padding: "10px 20px",
              fontFamily: FONT_SANS,
              fontSize: 18,
              fontWeight: 800,
              color: THEME.green,
            }}
          >
            ✓ No Guesswork
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad03 Scene 05: Source Document Citation Link (100 f)                       */
/* -------------------------------------------------------------------------- */
export const Ad03Scene05Fix3: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const popFrame = Math.round(durationInFrames * 0.55); // ~55

  const citePop = spring({
    frame: frame - 16,
    fps,
    config: { damping: 14, stiffness: 200 },
  });
  const docPop = spring({
    frame: frame - (popFrame - 12),
    fps,
    config: { damping: 14, stiffness: 190 },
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
          03 · Source Document Citation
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
          padding: "30px 38px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        {/* Top AI Answer Bubble + Citation Tag */}
        <div
          style={{
            background: "#EFF6FF",
            border: `2px solid ${THEME.blue}`,
            borderRadius: 24,
            padding: "22px 28px",
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: THEME.blue, letterSpacing: 1 }}>
            WORKSPACE AI ANSWER · EXAMPLE
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
            <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: THEME.ink }}>
              GST Audit Fee: ₹25,000
            </span>
            <div
              style={{
                background: THEME.blue,
                color: "#FFFFFF",
                borderRadius: 999,
                padding: "8px 18px",
                fontFamily: FONT_SANS,
                fontSize: 16,
                fontWeight: 800,
                transform: `scale(${citePop})`,
              }}
            >
              📄 Fee_Sheet.pdf · Page 2
            </div>
          </div>
        </div>

        {/* Center Connector Arrow */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: 42 }}>
          <svg width="60" height="42" viewBox="0 0 60 42">
            <line x1="30" y1="2" x2="30" y2="34" stroke={THEME.blue} strokeWidth="4" strokeDasharray="6 4" />
            <polygon points="22,28 38,28 30,40" fill={THEME.blue} />
          </svg>
        </div>

        {/* Bottom Document Excerpt Preview */}
        <div
          style={{
            background: "#F8FAFC",
            border: `2px solid ${THEME.green}`,
            borderRadius: 24,
            padding: "22px 28px",
            transform: `translateY(${interpolate(docPop, [0, 1], [16, 0])}px)`,
            opacity: docPop,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 800, color: THEME.ink }}>
              📄 Fee_Sheet_2026.pdf · Page 2 (Example)
            </span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 800, color: THEME.green }}>
              ✓ Exact Match
            </span>
          </div>
          <div
            style={{
              background: "#DCFCE7",
              borderLeft: `5px solid ${THEME.green}`,
              borderRadius: "0 12px 12px 0",
              padding: "14px 18px",
              fontFamily: FONT_SANS,
              fontSize: 20,
              fontWeight: 800,
              color: THEME.ink,
            }}
          >
            Row 4 · GST Audit Annual Retainer — ₹25,000 (Approved)
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad03 Scene 06: Hero Verified Card (Aap Jaanoge Jawab Kahan Se Aaya) (69 f) */
/* -------------------------------------------------------------------------- */
export const Ad03Scene06Payoff: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const stampGood = spring({ frame: frame - 6, fps, config: { damping: 14, stiffness: 190 } });
  const sparkleFrame = Math.round(durationInFrames * 0.58); // ~40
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
          Example data · Grounded Retrieval
        </span>
      </div>

      {/* Hero Green Card */}
      <div style={{ position: "relative" }}>
        {frame >= sparkleFrame && (
          <svg
            width="920"
            height="470"
            viewBox="-460 -235 920 470"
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
              { x: -395, y: -175 },
              { x: 398, y: -172 },
              { x: -415, y: 175 },
              { x: 412, y: 172 },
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
            width: 820,
            height: 390,
            borderRadius: 40,
            background: THEME.greenBg,
            border: `4px solid ${THEME.green}`,
            boxShadow: "0 28px 70px rgba(22, 163, 74, 0.20)",
            padding: "40px 48px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            transform: `scale(${interpolate(stampGood, [0, 1], [0.9, 1])})`,
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: THEME.green, letterSpacing: 2.2 }}>
            VERIFIED FROM YOUR DOCS ✓
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 42, fontWeight: 800, color: THEME.ink, marginTop: 16 }}>
            GST Audit Retainer: ₹25,000 <span style={{ fontSize: 24, color: THEME.inkSoft }}>(Example)</span>
          </div>
          <div
            style={{
              marginTop: 26,
              background: "#FFFFFF",
              border: `2px solid ${THEME.green}`,
              borderRadius: 999,
              padding: "12px 28px",
              fontFamily: FONT_SANS,
              fontSize: 21,
              fontWeight: 800,
              color: THEME.navy,
              boxShadow: "0 10px 26px rgba(20, 33, 87, 0.08)",
            }}
          >
            📄 Fee_Sheet_2026.pdf · Row 4 · Approved ✓
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad03 Scene 07: Doc + Magnifier + Comment RULES -> Brand Outro (160 f)      */
/* -------------------------------------------------------------------------- */
export const Ad03Scene07Cta: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroStart = Math.max(55, durationInFrames - 40); // 120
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
            Comment RULES 👇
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
  const magOffset = Math.sin(frame * 0.14) * 6;

  // Typewriter aligned to generate_audio_ad03.py: 5 key hits for RULES at typeStart + 0,4,8,12,16
  const keyword = "RULES";
  const typeStart = Math.max(18, outroStart - 38); // 82
  const chars =
    frame < typeStart
      ? 0
      : Math.min(keyword.length, Math.floor((frame - typeStart) / 4) + 1);
  const showCaret = frame >= typeStart && Math.floor(frame / 6) % 2 === 0;

  // Pointer glides & clicks Post at typeStart + 22..30 (104..112)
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

  const pills = ["Approved Docs Only", "No-Guess Rule", "Source Citations"];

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
      {/* Top Card: Document + Magnifier Checkmark SVG */}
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
          {/* Document Page */}
          <rect x="42" y="26" width="54" height="74" rx="10" fill="#FFFFFF" stroke={THEME.ink} strokeWidth="3.5" />
          <line x1="54" y1="46" x2="84" y2="46" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
          <line x1="54" y1="60" x2="84" y2="60" stroke={THEME.blue} strokeWidth="5" strokeLinecap="round" />
          <line x1="54" y1="74" x2="72" y2="74" stroke={THEME.green} strokeWidth="5" strokeLinecap="round" />
          {/* Magnifier + Checkmark */}
          <g transform={`translate(${magOffset}, ${-magOffset * 0.5})`}>
            <circle cx="88" cy="84" r="20" fill="#EFF6FF" stroke={THEME.blue} strokeWidth="4" />
            <line x1="102" y1="98" x2="114" y2="110" stroke={THEME.ink} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M80 84 L86 90 L96 78" fill="none" stroke={THEME.green} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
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
