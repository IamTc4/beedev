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
/* Ad10 Scene 01: 9:15 PM WhatsApp Enquiry -> NEXT DAY WAIT Stamp (74 f)      */
/* -------------------------------------------------------------------------- */
export const Ad10Scene01Hook: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const dotPulse = 0.65 + 0.35 * Math.sin(frame * 0.25);

  const stampFrame = Math.round(durationInFrames * 0.62); // ~46
  const qIn = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 200 } });
  const rIn = spring({ frame: frame - 18, fps, config: { damping: 14, stiffness: 195 } });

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
          9:15 PM · WhatsApp Enquiry (Example)
        </span>
      </div>

      {/* WhatsApp Chat Card */}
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
            height: 68,
            background: "#F0FDF4",
            borderBottom: "1.5px solid #DCFCE7",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                background: THEME.green,
                color: "#FFFFFF",
                fontFamily: FONT_SANS,
                fontSize: 16,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              A
            </div>
            <span style={{ fontFamily: FONT_SANS, fontSize: 19, fontWeight: 800, color: THEME.ink }}>
              Accounts Team · WhatsApp (Example)
            </span>
          </div>
          <span style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 800, color: THEME.inkSoft }}>
            9:15 PM
          </span>
        </div>

        {/* Messages */}
        <div style={{ padding: "34px 36px", display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Owner Question */}
          <div
            style={{
              alignSelf: "flex-end",
              background: "#DCFCE7",
              border: "1.5px solid #86EFAC",
              borderRadius: "24px 24px 6px 24px",
              padding: "18px 26px",
              maxWidth: 620,
              transform: `translateY(${interpolate(qIn, [0, 1], [16, 0])}px)`,
              opacity: qIn,
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 13, fontWeight: 800, color: THEME.green, marginBottom: 4 }}>
              OWNER · 9:15 PM (EXAMPLE)
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: THEME.ink }}>
              &ldquo;Aaj ka sales aur pending payment?&rdquo;
            </div>
          </div>

          {/* Accountant Reply */}
          <div
            style={{
              alignSelf: "flex-start",
              background: "#F8FAFC",
              border: "2px solid #CBD5E1",
              borderRadius: "24px 24px 24px 6px",
              padding: "20px 28px",
              maxWidth: 620,
              transform: `translateY(${interpolate(rIn, [0, 1], [16, 0])}px)`,
              opacity: rIn,
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 13, fontWeight: 800, color: THEME.muted, marginBottom: 4 }}>
              ACCOUNTANT · 9:22 PM
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 27, fontWeight: 800, color: "#475569" }}>
              &ldquo;Sir, kal Excel bhejta hoon.&rdquo;
            </div>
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
              NEXT DAY WAIT
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 29, fontWeight: 800, color: THEME.red }}>
              NO LIVE NUMBERS
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad10 Scene 02: Disconnected Tally, Excel, WhatsApp (78 f)                  */
/* -------------------------------------------------------------------------- */
export const Ad10Scene02Problem: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const popFrame = Math.round(durationInFrames * 0.56); // ~44

  const popBadge = spring({
    frame: frame - popFrame,
    fps,
    config: { damping: 11, stiffness: 225 },
  });

  const nodes = [
    { label: "Tally ERP", sub: "Office PC", x: 52, color: THEME.blue, bg: "#EFF6FF", delay: 2 },
    { label: "Excel Sheets", sub: "Manual Export", x: 326, color: THEME.cyan, bg: "#ECFEFF", delay: 8 },
    { label: "WhatsApp", sub: "Owner Phone", x: 600, color: THEME.green, bg: "#F0FDF4", delay: 14 },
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
          Disconnected Business Data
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
          {/* Broken Dashed Connectors + Red X badges */}
          {[292, 566].map((cx) => (
            <g key={cx}>
              <line
                x1={cx - 32}
                y1="230"
                x2={cx + 32}
                y2="230"
                stroke={THEME.red}
                strokeWidth="4.5"
                strokeDasharray="8 8"
              />
              <circle cx={cx} cy="230" r="22" fill="#FFF1F2" stroke={THEME.red} strokeWidth="3" />
              <path
                d={`M ${cx - 7} 223 L ${cx + 7} 237 M ${cx + 7} 223 L ${cx - 7} 237`}
                stroke={THEME.red}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </g>
          ))}
        </svg>

        {/* 3 Separate Tool Cards */}
        {nodes.map((n) => {
          const nIn = spring({
            frame: frame - n.delay,
            fps,
            config: { damping: 15, stiffness: 200 },
          });
          return (
            <div
              key={n.label}
              style={{
                position: "absolute",
                left: n.x,
                top: 136,
                width: 208,
                height: 188,
                background: n.bg,
                border: `2.5px solid ${n.color}`,
                borderRadius: 26,
                padding: "24px 18px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                transform: `scale(${nIn})`,
              }}
            >
              <div style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 800, color: THEME.ink }}>
                {n.label}
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 700, color: THEME.inkSoft, marginTop: 8 }}>
                {n.sub}
              </div>
            </div>
          );
        })}

        {/* Bottom Red Pill */}
        {frame >= popFrame && (
          <div
            style={{
              position: "absolute",
              bottom: 36,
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
            ✕ TEENO ALAG JAGAH
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad10 Scene 03: Tally & Excel Connected to Live BI Sync Hub (67 f)          */
/* -------------------------------------------------------------------------- */
export const Ad10Scene03Fix1: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const chimeFrame = Math.round(durationInFrames * 0.58); // ~39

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
  const ringRot = frame * 1.2;

  const sources = [
    { label: "Tally ERP", sub: "Vouchers & Ledgers", d: "M 304 176 C 390 176 420 250 508 262", y: 122 },
    { label: "Excel Sheets", sub: "Sales & Dues", d: "M 304 364 C 390 364 420 290 508 278", y: 310 },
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
          01 · Tally &amp; Excel Connected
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
          {/* Rotating Dashed Ring behind Live BI Sync Hub */}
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

          {/* 2 Curved Sync Conduits */}
          {sources.map((src) => {
            const stroke = evolvePath(flowProg, src.d);
            const pathLen = getLength(src.d);
            const pt = getPointAtLength(src.d, flowProg * pathLen);
            return (
              <g key={src.label}>
                <path d={src.d} fill="none" stroke="#E2E8F0" strokeWidth="3.5" strokeDasharray="8 8" />
                <path d={src.d} fill="none" stroke={THEME.blue} strokeWidth="4" strokeLinecap="round" {...stroke} />
                {pt && flowProg > 0.05 && flowProg < 0.94 && (
                  <circle cx={pt.x} cy={pt.y} r="7.5" fill={THEME.cyan} />
                )}
              </g>
            );
          })}
        </svg>

        {/* Left 2 Source Cards */}
        {sources.map((src, idx) => {
          const cardIn = spring({
            frame: frame - idx * 6,
            fps,
            config: { damping: 16, stiffness: 200 },
          });
          return (
            <div
              key={src.label}
              style={{
                position: "absolute",
                left: 40,
                top: src.y,
                width: 266,
                height: 108,
                background: "#F8FAFC",
                border: `2px solid ${THEME.blue}`,
                borderRadius: 22,
                padding: "18px 22px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                transform: `scale(${cardIn})`,
              }}
            >
              <div style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 800, color: THEME.ink }}>
                {src.label}
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 700, color: THEME.muted, marginTop: 4 }}>
                {src.sub}
              </div>
            </div>
          );
        })}

        {/* Right Live BI Sync Hub */}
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
            LIVE SYNC GATEWAY
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: THEME.ink, marginTop: 8 }}>
            Live BI Sync Hub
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
            ✓ Connected to Your Data
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
