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
/* Ad03 Scene 01: AI Quotes Wrong Fee -> NOT IN SHEET / GALAT RATE Stamp      */
/* -------------------------------------------------------------------------- */
export const Ad03Scene01Hook: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const dotPulse = 0.65 + 0.35 * Math.sin(frame * 0.25);

  const stampFrame = Math.round(durationInFrames * 0.62); // ~51
  const qIn = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 200 } });
  const botIn = spring({ frame: frame - 18, fps, config: { damping: 14, stiffness: 200 } });
  const refIn = spring({ frame: frame - 30, fps, config: { damping: 15, stiffness: 190 } });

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
          Example · Client Fee Enquiry
        </span>
      </div>

      {/* Chat Stage Card */}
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
        {/* Chat Header */}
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
          <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 800, color: THEME.ink }}>
            GENERIC AI ASSISTANT · EXAMPLE
          </span>
          <span
            style={{
              background: "#FFF1F2",
              border: "1.5px solid #FCA5A5",
              color: THEME.red,
              borderRadius: 999,
              padding: "5px 14px",
              fontFamily: FONT_SANS,
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            Ungrounded Reply
          </span>
        </div>

        {/* Messages */}
        <div style={{ padding: "30px 36px", display: "flex", flexDirection: "column", gap: 22 }}>
          {/* Client Question Bubble */}
          <div
            style={{
              alignSelf: "flex-end",
              background: "#EFF6FF",
              border: "1.5px solid #BFDBFE",
              borderRadius: "24px 24px 6px 24px",
              padding: "18px 26px",
              maxWidth: 580,
              transform: `translateY(${interpolate(qIn, [0, 1], [16, 0])}px)`,
              opacity: qIn,
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 13, fontWeight: 800, color: THEME.blue, marginBottom: 4 }}>
              CLIENT MESSAGE · EXAMPLE
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 700, color: THEME.ink }}>
              &ldquo;GST audit fee kitni hai?&rdquo;
            </div>
          </div>

          {/* Bot Hallucinated Price Bubble */}
          <div
            style={{
              alignSelf: "flex-start",
              background: "#FFF1F2",
              border: `2.5px solid ${THEME.red}`,
              borderRadius: "24px 24px 24px 6px",
              padding: "20px 28px",
              maxWidth: 620,
              transform: `translateY(${interpolate(botIn, [0, 1], [16, 0])}px)`,
              opacity: botIn,
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 13, fontWeight: 800, color: THEME.red, marginBottom: 6 }}>
              AI REPLY · GUESSED
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 800, color: "#991B1B" }}>
              ₹12,000 <span style={{ fontSize: 20, fontWeight: 700 }}>(Example)</span>
            </div>
          </div>

          {/* Comparison Pill: Approved Fee Sheet */}
          <div
            style={{
              alignSelf: "flex-end",
              background: THEME.greenBg,
              border: `2px solid ${THEME.green}`,
              borderRadius: 18,
              padding: "14px 24px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              transform: `scale(${refIn})`,
              opacity: refIn,
            }}
          >
            <span style={{ fontFamily: FONT_SANS, fontSize: 19, fontWeight: 800, color: THEME.green }}>
              ✓ Approved Fee Sheet (Example):
            </span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
              ₹25,000
            </span>
          </div>
        </div>

        {/* Tilted Red Stamp at bottom-left */}
        {frame >= stampFrame && (
          <div
            style={{
              position: "absolute",
              left: 38,
              bottom: 34,
              background: "#FFF1F2",
              border: `4px solid ${THEME.red}`,
              borderRadius: 20,
              padding: "14px 28px",
              boxShadow: "0 18px 42px rgba(239, 68, 68, 0.25)",
              transform: `rotate(-4deg) scale(${interpolate(stampIn, [0, 1], [1.45, 1])})`,
              opacity: interpolate(stampIn, [0, 0.28], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: "#B91C1C", letterSpacing: 1.5 }}>
              NOT IN SHEET
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 800, color: THEME.red }}>
              GALAT RATE
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad03 Scene 02: Generic AI Guessing Without Document Access (106 f)         */
/* -------------------------------------------------------------------------- */
export const Ad03Scene02Problem: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const popFrame = Math.round(durationInFrames * 0.56); // ~59

  const popBadge = spring({
    frame: frame - popFrame,
    fps,
    config: { damping: 11, stiffness: 225 },
  });

  const docs = [
    { label: "Example · Fee Sheet", y: 126 },
    { label: "Rate Card", y: 206 },
    { label: "SOP PDF", y: 286 },
  ];

  const guesses = [
    { text: "₹??", x: 614, y: 92, phase: 0 },
    { text: "?", x: 684, y: 74, phase: 1.4 },
    { text: "Guess", x: 754, y: 92, phase: 2.6 },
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
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.red }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink }}>
          Generic AI · No Document Access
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
          {/* Left Folder Container */}
          <rect x="44" y="84" width="246" height="290" rx="26" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
          <text x="167" y="114" textAnchor="middle" fill="#64748B" fontFamily={FONT_SANS} fontSize="14" fontWeight="800">
            YOUR FIRM FILES
          </text>

          {docs.map((d) => (
            <g key={d.label} transform={`translate(66, ${d.y})`}>
              <rect width="202" height="58" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
              <text x="101" y="35" textAnchor="middle" fill={THEME.ink} fontFamily={FONT_SANS} fontSize="16" fontWeight="800">
                {d.label}
              </text>
            </g>
          ))}

          {/* Broken Dashed Red Link */}
          <line x1="296" y1="229" x2="386" y2="229" stroke={THEME.red} strokeWidth="4.5" strokeDasharray="10 8" />
          <line x1="472" y1="229" x2="564" y2="229" stroke={THEME.red} strokeWidth="4.5" strokeDasharray="10 8" />
          <rect x="360" y="203" width="144" height="52" rx="14" fill="#FFF1F2" stroke={THEME.red} strokeWidth="2.5" />
          <text x="432" y="235" textAnchor="middle" fill={THEME.red} fontFamily={FONT_SANS} fontSize="14" fontWeight="800">
            ✕ NOT LINKED
          </text>

          {/* Right Generic AI Bot */}
          <rect x="572" y="138" width="224" height="182" rx="28" fill="#FFF1F2" stroke={THEME.red} strokeWidth="3" />
          <circle cx="684" cy="204" r="30" fill="#FFFFFF" stroke={THEME.red} strokeWidth="3" />
          <circle cx="673" cy="200" r="4" fill={THEME.red} />
          <circle cx="695" cy="200" r="4" fill={THEME.red} />
          <path d="M 672 216 Q 684 210 696 216" fill="none" stroke={THEME.red} strokeWidth="3" strokeLinecap="round" />
          <text x="684" y="270" textAnchor="middle" fill="#991B1B" fontFamily={FONT_SANS} fontSize="20" fontWeight="800">
            Generic AI
          </text>
          <text x="684" y="294" textAnchor="middle" fill="#B91C1C" fontFamily={FONT_SANS} fontSize="14" fontWeight="700">
            Cannot read your PDFs
          </text>

          {/* Floating Guess Bubbles */}
          {guesses.map((g, idx) => {
            const floatY = g.y + Math.sin(frame * 0.18 + g.phase) * 9;
            return (
              <g key={idx} transform={`translate(${g.x}, ${floatY})`}>
                <rect x="-32" y="-18" width="64" height="36" rx="12" fill="#FFFFFF" stroke={THEME.red} strokeWidth="2.2" />
                <text x="0" y="6" textAnchor="middle" fill={THEME.red} fontFamily={FONT_SANS} fontSize="16" fontWeight="800">
                  {g.text}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Bottom Red Pill at popFrame */}
        {frame >= popFrame && (
          <div
            style={{
              position: "absolute",
              bottom: 34,
              left: "50%",
              transform: `translateX(-50%) scale(${popBadge})`,
              background: "#FFF1F2",
              border: `3px solid ${THEME.red}`,
              borderRadius: 999,
              padding: "12px 34px",
              fontFamily: FONT_SANS,
              fontSize: 22,
              fontWeight: 800,
              color: THEME.red,
              whiteSpace: "nowrap",
              boxShadow: "0 14px 32px rgba(239, 68, 68, 0.22)",
            }}
          >
            ✕ GUESSWORK · NO SOURCE
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad03 Scene 03: Approved Documents Connected to Company AI Hub (103 f)      */
/* -------------------------------------------------------------------------- */
export const Ad03Scene03Fix1: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const chimeFrame = Math.round(durationInFrames * 0.58); // ~60

  const flowProg = interpolate(frame, [8, chimeFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const hubIn = spring({
    frame: frame - (chimeFrame - 12),
    fps,
    config: { damping: 14, stiffness: 185 },
  });
  const ringRot = frame * 1.1;

  const docs = [
    { label: "Example · Fee_Sheet.pdf", d: "M 304 128 C 390 128 420 242 508 258", y: 94 },
    { label: "Example · Retainer_SOP.pdf", d: "M 304 270 C 390 270 420 270 508 270", y: 236 },
    { label: "Example · Tax_Rates.xlsx", d: "M 304 412 C 390 412 420 298 508 282", y: 378 },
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
          01 · Approved Documents Only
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
          {/* Rotating Blueprint Orbit Ring behind right Hub */}
          <g transform={`translate(660, 270) rotate(${ringRot})`} opacity={hubIn}>
            <circle
              cx="0"
              cy="0"
              r="158"
              fill="#EFF6FF"
              fillOpacity="0.35"
              stroke={THEME.cyan}
              strokeWidth="2.5"
              strokeDasharray="14 10"
            />
          </g>

          {/* 3 Curved Document Connection Lines + Packets */}
          {docs.map((doc) => {
            const stroke = evolvePath(flowProg, doc.d);
            const pathLen = getLength(doc.d);
            const pt = getPointAtLength(doc.d, flowProg * pathLen);
            return (
              <g key={doc.label}>
                <path d={doc.d} fill="none" stroke="#E2E8F0" strokeWidth="3.5" strokeDasharray="8 8" />
                <path d={doc.d} fill="none" stroke={THEME.blue} strokeWidth="4" strokeLinecap="round" {...stroke} />
                {pt && flowProg > 0.05 && flowProg < 0.94 && (
                  <circle cx={pt.x} cy={pt.y} r="7.5" fill={THEME.cyan} />
                )}
              </g>
            );
          })}
        </svg>

        {/* Left 3 Approved Document Cards */}
        {docs.map((doc, idx) => {
          const cardIn = spring({
            frame: frame - idx * 6,
            fps,
            config: { damping: 16, stiffness: 200 },
          });
          return (
            <div
              key={doc.label}
              style={{
                position: "absolute",
                left: 40,
                top: doc.y,
                width: 266,
                height: 68,
                background: "#F8FAFC",
                border: `2px solid ${THEME.blue}`,
                borderRadius: 18,
                padding: "0 18px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: FONT_SANS,
                fontSize: 16,
                fontWeight: 800,
                color: THEME.ink,
                transform: `scale(${cardIn})`,
              }}
            >
              <span>📄</span>
              <span>{doc.label}</span>
            </div>
          );
        })}

        {/* Right Company AI Hub */}
        <div
          style={{
            position: "absolute",
            right: 44,
            top: "50%",
            transform: `translateY(-50%) scale(${interpolate(hubIn, [0, 1], [0.8, 1])})`,
            opacity: interpolate(hubIn, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
            width: 312,
            padding: "28px 24px",
            borderRadius: 30,
            background: "linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 100%)",
            border: `3px solid ${THEME.blue}`,
            boxShadow: "0 22px 54px rgba(37, 99, 235, 0.20)",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: THEME.blue, letterSpacing: 1.2 }}>
            APPROVED DOCS ONLY
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: THEME.ink, marginTop: 8 }}>
            Company AI Hub
          </div>
          <div
            style={{
              marginTop: 14,
              display: "inline-block",
              background: THEME.greenBg,
              color: THEME.green,
              border: `1.5px solid ${THEME.green}`,
              fontFamily: FONT_SANS,
              fontSize: 15,
              fontWeight: 800,
              padding: "7px 16px",
              borderRadius: 999,
            }}
          >
            ✓ Grounded in Your Files
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
