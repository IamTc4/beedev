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
/* Ad09 Scene 01: Senior Staff Resignation -> Knowledge Walked Out Stamp      */
/* -------------------------------------------------------------------------- */
export const Ad09Scene01Hook: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const dotPulse = 0.65 + 0.35 * Math.sin(frame * 0.25);

  const stampFrame = Math.round(durationInFrames * 0.62); // ~96
  const msgIn = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 200 } });

  const driftProg = interpolate(frame, [26, stampFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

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

  const pills = ["Client History", "Pricing Rules", "Tax SOPs"];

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
          Example · Senior Staff Resignation
        </span>
      </div>

      {/* Stage Card */}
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
            SENIOR ASSOCIATE · PERSONAL WHATSAPP (EXAMPLE)
          </span>
          <span style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 800, color: THEME.red }}>
            Leaving Firm
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: "30px 36px", display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Resignation Bubble */}
          <div
            style={{
              alignSelf: "flex-start",
              background: "#FFF1F2",
              border: `2px solid ${THEME.red}`,
              borderRadius: "24px 24px 24px 6px",
              padding: "20px 28px",
              maxWidth: 660,
              transform: `translateY(${interpolate(msgIn, [0, 1], [14, 0])}px)`,
              opacity: msgIn,
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 13, fontWeight: 800, color: THEME.red, marginBottom: 4 }}>
              RESIGNATION MESSAGE · EXAMPLE
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 27, fontWeight: 800, color: THEME.ink }}>
              &ldquo;Sir, next week se resign kar raha hoon.&rdquo;
            </div>
          </div>

          {/* 3 Knowledge Pills Drifting Away */}
          <div
            style={{
              background: "#F8FAFC",
              border: "1.5px dashed #FCA5A5",
              borderRadius: 22,
              padding: "20px 24px",
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: THEME.muted, marginBottom: 14 }}>
              UNRECORDED KNOWLEDGE LEAVING WITH STAFF (EXAMPLE)
            </div>
            <div style={{ display: "flex", gap: 14 }}>
              {pills.map((label, idx) => (
                <div
                  key={label}
                  style={{
                    flex: 1,
                    background: "#FFFFFF",
                    border: "2px solid #FCA5A5",
                    borderRadius: 14,
                    padding: "12px 14px",
                    textAlign: "center",
                    fontFamily: FONT_SANS,
                    fontSize: 18,
                    fontWeight: 800,
                    color: "#991B1B",
                    transform: `translateX(${interpolate(driftProg, [0, 1], [0, 26 + idx * 10])}px)`,
                    opacity: interpolate(driftProg, [0, 0.7, 1], [1, 0.75, 0.48]),
                  }}
                >
                  {label} →
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tilted Red Stamp at bottom-left */}
        {frame >= stampFrame && (
          <div
            style={{
              position: "absolute",
              left: 38,
              bottom: 30,
              background: "#FFF1F2",
              border: `4px solid ${THEME.red}`,
              borderRadius: 20,
              padding: "12px 26px",
              boxShadow: "0 18px 42px rgba(239, 68, 68, 0.25)",
              transform: `rotate(-4deg) scale(${interpolate(stampIn, [0, 1], [1.45, 1])})`,
              opacity: interpolate(stampIn, [0, 0.28], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 13.5, fontWeight: 800, color: "#B91C1C", letterSpacing: 1.5 }}>
              KNOWLEDGE WALKED OUT
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: THEME.red }}>
              KISKE PAAS HAI?
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad09 Scene 02: Personal Chats vs Company Record (102 f)                    */
/* -------------------------------------------------------------------------- */
export const Ad09Scene02Problem: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const popFrame = Math.round(durationInFrames * 0.56); // ~57

  const popBadge = spring({
    frame: frame - popFrame,
    fps,
    config: { damping: 11, stiffness: 225 },
  });

  const leftItems = ["Client Notes", "Drafts", "Pricing"];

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
          Personal Chats vs Company Record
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
          {/* Left: Personal Phone & Memory Card */}
          <rect x="44" y="88" width="276" height="296" rx="26" fill="#FFF1F2" stroke={THEME.red} strokeWidth="2.8" />
          <text x="182" y="124" textAnchor="middle" fill="#991B1B" fontFamily={FONT_SANS} fontSize="15" fontWeight="800">
            PERSONAL PHONE &amp; MEMORY
          </text>
          {leftItems.map((item, idx) => (
            <g key={item} transform={`translate(74, ${150 + idx * 72})`}>
              <rect width="216" height="54" rx="14" fill="#FFFFFF" stroke="#FCA5A5" strokeWidth="2" />
              <text x="108" y="33" textAnchor="middle" fill={THEME.ink} fontFamily={FONT_SANS} fontSize="18" fontWeight="800">
                {item}
              </text>
            </g>
          ))}

          {/* Broken Link */}
          <line x1="326" y1="236" x2="534" y2="236" stroke={THEME.red} strokeWidth="4.5" strokeDasharray="10 8" />
          <rect x="360" y="210" width="140" height="52" rx="14" fill="#FFF1F2" stroke={THEME.red} strokeWidth="2.5" />
          <text x="430" y="242" textAnchor="middle" fill={THEME.red} fontFamily={FONT_SANS} fontSize="14" fontWeight="800">
            ✕ NOT SAVED
          </text>

          {/* Right: Empty Company Folder */}
          <rect x="540" y="132" width="276" height="208" rx="26" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.8" />
          <text x="678" y="198" textAnchor="middle" fill={THEME.ink} fontFamily={FONT_SANS} fontSize="22" fontWeight="800">
            Company Folder
          </text>
          <rect x="588" y="228" width="180" height="44" rx="12" fill="#E2E8F0" />
          <text x="678" y="256" textAnchor="middle" fill="#64748B" fontFamily={FONT_SANS} fontSize="15" fontWeight="800">
            0 Indexed Records
          </text>
        </svg>

        {/* Bottom Red Pill */}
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
            ✕ PERSONAL PHONE = COMPANY RISK
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad09 Scene 03: Company AI Knowledge Base (80 f)                            */
/* -------------------------------------------------------------------------- */
export const Ad09Scene03Fix1: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const chimeFrame = Math.round(durationInFrames * 0.58); // ~46

  const flowProg = interpolate(frame, [6, chimeFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const hubIn = spring({
    frame: frame - (chimeFrame - 10),
    fps,
    config: { damping: 14, stiffness: 185 },
  });
  const ringRot = frame * 1.1;

  const docs = [
    { label: "Example · Client_SOPs.pdf", d: "M 304 128 C 390 128 420 242 508 258", y: 94 },
    { label: "Example · Past_Filings.docx", d: "M 304 270 C 390 270 420 270 508 270", y: 236 },
    { label: "Example · Fee_Playbook.pdf", d: "M 304 412 C 390 412 420 298 508 282", y: 378 },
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
          01 · Company AI Knowledge Base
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
          {/* Rotating Dashed Ring behind Vault */}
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

          {/* 3 Curved Conduits */}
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

        {/* Left 3 Document Cards */}
        {docs.map((doc, idx) => {
          const cardIn = spring({
            frame: frame - idx * 5,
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
                width: 268,
                height: 68,
                background: "#F8FAFC",
                border: `2px solid ${THEME.blue}`,
                borderRadius: 18,
                padding: "0 16px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: FONT_SANS,
                fontSize: 15.5,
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

        {/* Right Company Knowledge Vault */}
        <div
          style={{
            position: "absolute",
            right: 44,
            top: "50%",
            transform: `translateY(-50%) scale(${interpolate(hubIn, [0, 1], [0.8, 1])})`,
            opacity: interpolate(hubIn, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
            width: 312,
            padding: "28px 22px",
            borderRadius: 30,
            background: "linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 100%)",
            border: `3px solid ${THEME.blue}`,
            boxShadow: "0 22px 54px rgba(37, 99, 235, 0.20)",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: THEME.blue, letterSpacing: 1.2 }}>
            COMPANY ASSET
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: THEME.ink, marginTop: 8, lineHeight: 1.2 }}>
            Company Knowledge Vault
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
            ✓ Built From Your Docs
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
