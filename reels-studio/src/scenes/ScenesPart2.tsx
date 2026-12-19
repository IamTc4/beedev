import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { evolvePath } from "@remotion/paths";
import { BeeMark, DeveloperBeeLockup } from "../components/BrandMark";
import { PhoneFrame } from "../components/PhoneFrame";
import { FONT_SANS, THEME } from "../theme";

type SceneProps = {
  durationInFrames: number;
};

const TopToolPill: React.FC<{ label: string; dotColor: string }> = ({ label, dotColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 20, stiffness: 190 } });
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        background: THEME.card,
        border: "1.5px solid #E2E8F0",
        borderRadius: 999,
        padding: "12px 28px",
        boxShadow: "0 12px 30px rgba(20, 33, 87, 0.08)",
        marginBottom: 28,
        transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px)`,
        opacity: enter,
      }}
    >
      <div style={{ width: 14, height: 14, borderRadius: 7, background: dotColor }} />
      <span style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: THEME.ink }}>
        {label}
      </span>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 06: Card 01 — WhatsApp Cloud API (140 ms Trigger)                    */
/* -------------------------------------------------------------------------- */
export const Scene06Trigger: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneIn = spring({ frame, fps, config: { damping: 19, stiffness: 160 } });
  const replyIn = spring({ frame: frame - 18, fps, config: { damping: 16, stiffness: 190 } });
  const statIn = spring({ frame: frame - 26, fps, config: { damping: 14, stiffness: 200 } });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <TopToolPill label="WhatsApp Cloud API" dotColor={THEME.green} />

      <div style={{ position: "relative" }}>
        <PhoneFrame
          width={450}
          height={680}
          transform={`translateY(${interpolate(phoneIn, [0, 1], [45, 0])}px)`}
        >
          <div style={{ padding: "20px 20px", display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 800, color: THEME.ink, textAlign: "center" }}>
              24/7 Instant Lead Capture
            </div>

            <div
              style={{
                background: "#F1F5F9",
                borderRadius: 18,
                padding: "14px 16px",
                fontFamily: FONT_SANS,
                fontSize: 18,
                fontWeight: 600,
                color: THEME.ink,
              }}
            >
              “Site visit possible tomorrow 11 AM? Also final 3BHK price?”
            </div>

            <div
              style={{
                background: "#ECFDF5",
                border: "1.5px solid #86EFAC",
                borderRadius: 18,
                padding: "14px 16px",
                fontFamily: FONT_SANS,
                fontSize: 18,
                fontWeight: 700,
                color: "#065F46",
                opacity: replyIn,
                transform: `translateY(${interpolate(replyIn, [0, 1], [16, 0])}px)`,
              }}
            >
              ✓ Wing B · 12th Floor is available at ₹2.40 Cr. Confirming 11 AM slot now!
            </div>

            <div
              style={{
                marginTop: 8,
                borderRadius: 16,
                background: "#1E293B",
                color: "#FFFFFF",
                padding: "14px 18px",
                fontFamily: FONT_SANS,
                fontSize: 16,
                fontWeight: 700,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>Webhook Latency</span>
              <span style={{ color: "#5FF7FF" }}>140 ms</span>
            </div>
          </div>
        </PhoneFrame>

        {/* Bottom floating metric bar */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: -34,
            transform: `translateX(-50%) scale(${statIn})`,
            background: THEME.card,
            border: "1.5px solid #E2E8F0",
            borderRadius: 24,
            padding: "18px 34px",
            boxShadow: "0 20px 50px rgba(20, 33, 87, 0.14)",
            display: "flex",
            alignItems: "center",
            gap: 18,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ fontFamily: FONT_SANS, fontSize: 42, fontWeight: 800, color: THEME.ink }}>
            140 ms
          </span>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 700, color: THEME.inkSoft }}>
              avg reply
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 800, color: THEME.green }}>
              24/7 LIVE
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 07: Card 02 — Scoped CRM MCP Orbital Hub                             */
/* -------------------------------------------------------------------------- */
export const Scene07Mcp: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hubIn = spring({ frame, fps, config: { damping: 16, stiffness: 180 } });
  const chips = [
    { label: "GET /units", x: -240, y: -110, bg: "#0F172A", fg: "#FFFFFF" },
    { label: "GET /price", x: 240, y: -110, bg: "#FFFFFF", fg: THEME.ink },
    { label: "POST /qualify", x: -240, y: 110, bg: "#FFFFFF", fg: THEME.ink },
    { label: "PUT /stage", x: 240, y: 110, bg: "#2563EB", fg: "#FFFFFF" },
  ];

  const pulse = (Math.sin(frame / 6) + 1) * 0.5;
  const counterIn = spring({ frame: frame - 18, fps, config: { damping: 15, stiffness: 190 } });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <TopToolPill label="Scoped CRM MCP" dotColor={THEME.blue} />

      {/* Orbital hub */}
      <div
        style={{
          position: "relative",
          width: 780,
          height: 520,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Connecting lines */}
        <svg
          width="780"
          height="520"
          viewBox="-390 -260 780 520"
          style={{ position: "absolute", inset: 0 }}
        >
          {chips.map((c, idx) => (
            <line
              key={idx}
              x1={0}
              y1={0}
              x2={c.x}
              y2={c.y}
              stroke="#CBD5E1"
              strokeWidth="3"
              strokeDasharray="8 8"
            />
          ))}
        </svg>

        {/* Center glowing MCP node */}
        <div
          style={{
            width: 170,
            height: 170,
            borderRadius: 42,
            background: "linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 100%)",
            border: "2.5px solid #93C5FD",
            boxShadow: `0 22px 54px rgba(37, 99, 235, ${0.18 + pulse * 0.14})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            transform: `scale(${hubIn})`,
            zIndex: 2,
          }}
        >
          <BeeMark size={52} color={THEME.blue} accent={THEME.cyan} />
          <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: THEME.ink }}>
            CRM MCP
          </span>
        </div>

        {/* 4 Orbiting API chips */}
        {chips.map((c, idx) => {
          const travel = interpolate(
            (frame + idx * 14) % Math.max(40, durationInFrames),
            [0, 36],
            [0.85, 1],
            { extrapolateRight: "clamp" }
          );
          const chipIn = spring({ frame: frame - idx * 5, fps, config: { damping: 16, stiffness: 200 } });
          return (
            <div
              key={c.label}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate(calc(-50% + ${c.x * travel}px), calc(-50% + ${c.y * travel}px)) scale(${chipIn})`,
                background: c.bg,
                color: c.fg,
                border: "1.5px solid #CBD5E1",
                borderRadius: 18,
                padding: "16px 24px",
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 800,
                boxShadow: "0 14px 30px rgba(15, 23, 42, 0.10)",
              }}
            >
              {c.label}
            </div>
          );
        })}
      </div>

      {/* Bottom Metric Pill */}
      <div
        style={{
          marginTop: 12,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 24,
          padding: "18px 36px",
          boxShadow: "0 18px 46px rgba(20, 33, 87, 0.11)",
          display: "flex",
          alignItems: "center",
          gap: 18,
          transform: `scale(${counterIn})`,
        }}
      >
        <span style={{ fontFamily: FONT_SANS, fontSize: 40, fontWeight: 800, color: THEME.blue }}>
          0 Hallucinations
        </span>
        <span
          style={{
            background: "#DBEAFE",
            color: THEME.blue,
            fontFamily: FONT_SANS,
            fontSize: 18,
            fontWeight: 800,
            padding: "6px 14px",
            borderRadius: 999,
          }}
        >
          READ-ONLY PRICE
        </span>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 08: Card 03 — DPDP PII Shield + RBAC Table                           */
/* -------------------------------------------------------------------------- */
export const Scene08Shield: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
  const barPct = interpolate(frame, [10, Math.max(30, durationInFrames - 20)], [24, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const rules = [
    { key: "pii_masking", val: "ACTIVE", color: THEME.green },
    { key: "discount_cap", val: "HITL GATE", color: THEME.blue },
    { key: "prompt_shield", val: "BLOCKED", color: THEME.cyan },
    { key: "audit_logs", val: "LOCKED", color: THEME.ink },
  ];

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <TopToolPill label="DPDP PII Shield" dotColor={THEME.cyan} />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 28,
          width: 820,
          justifyContent: "center",
          transform: `translateY(${interpolate(cardIn, [0, 1], [35, 0])}px)`,
        }}
      >
        {/* Left 3D Shield Cylinder */}
        <div
          style={{
            width: 210,
            height: 290,
            borderRadius: 34,
            background: "linear-gradient(180deg, #0891B2 0%, #1E3A8A 100%)",
            boxShadow: "0 24px 50px rgba(8, 145, 178, 0.28)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
            padding: 20,
          }}
        >
          <svg width="84" height="84" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3L19 6V11.5C19 16.2 15.9 20.1 12 21.5C8.1 20.1 5 16.2 5 11.5V6L12 3Z"
              fill="#5FF7FF"
              fillOpacity="0.22"
              stroke="#5FF7FF"
              strokeWidth="2"
            />
            <path d="M9 12.2L11.2 14.4L15.4 9.8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, marginTop: 12 }}>
            DPDP
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 700, opacity: 0.85 }}>
            RBAC GUARD
          </div>
        </div>

        {/* Right Policy Table */}
        <div
          style={{
            flex: 1,
            background: THEME.card,
            border: "1.5px solid #E2E8F0",
            borderRadius: 28,
            padding: "24px 28px",
            boxShadow: "0 22px 54px rgba(20, 33, 87, 0.10)",
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 15,
              fontWeight: 800,
              color: THEME.muted,
              letterSpacing: 1.5,
              marginBottom: 14,
            }}
          >
            GUARDRAIL · POLICIES
          </div>
          {rules.map((r, idx) => {
            const rowIn = spring({ frame: frame - idx * 7, fps, config: { damping: 20, stiffness: 200 } });
            return (
              <div
                key={r.key}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "14px 0",
                  borderTop: "1px solid #F1F5F9",
                  opacity: rowIn,
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 700, color: THEME.ink }}>
                  {r.key}
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: r.color }}>
                  {r.val}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: 760,
          marginTop: 34,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 22,
          padding: "20px 26px",
          boxShadow: "0 14px 36px rgba(20, 33, 87, 0.08)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 700, color: THEME.inkSoft }}>
            Compliance & Safety
          </span>
          <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.green }}>
            {Math.round(barPct)}% DPDP SAFE
          </span>
        </div>
        <div style={{ width: "100%", height: 14, borderRadius: 999, background: "#E2E8F0", overflow: "hidden" }}>
          <div
            style={{
              width: `${barPct}%`,
              height: "100%",
              borderRadius: 999,
              background: "linear-gradient(90deg, #0891B2 0%, #16A34A 100%)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 09: Card 04 — Cal.com + Closer Alert Fan-Out                         */
/* -------------------------------------------------------------------------- */
export const Scene09Booking: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const topIn = spring({ frame, fps, config: { damping: 16, stiffness: 180 } });
  const nodes = [
    { label: "WhatsApp\nConfirm", x: -255 },
    { label: "Cal.com\n11 AM Slot", x: -85 },
    { label: "CRM\nUpdated", x: 85 },
    { label: "Closer\nAlerted", x: 255 },
  ];

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <TopToolPill label="Cal.com + Closer Sync" dotColor={THEME.orange} />

      <div
        style={{
          position: "relative",
          width: 780,
          height: 440,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Top Cal.com hub */}
        <div
          style={{
            width: 148,
            height: 148,
            borderRadius: 34,
            background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
            color: "#FFFFFF",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 22px 48px rgba(249, 115, 22, 0.30)",
            transform: `scale(${topIn})`,
            zIndex: 2,
          }}
        >
          <span style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 800 }}>Cal</span>
          <span style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 700, opacity: 0.9 }}>
            AUTO-BOOK
          </span>
        </div>

        {/* Dashed fan-out SVG */}
        <svg width="700" height="190" viewBox="-350 0 700 190" style={{ marginTop: -8 }}>
          {nodes.map((n, idx) => (
            <line
              key={idx}
              x1={0}
              y1={8}
              x2={n.x}
              y2={175}
              stroke="#93C5FD"
              strokeWidth="4"
              strokeDasharray="10 10"
            />
          ))}
        </svg>

        {/* 4 target nodes */}
        <div style={{ display: "flex", justifyContent: "space-between", width: 680, marginTop: -12 }}>
          {nodes.map((n, idx) => {
            const nodeIn = spring({
              frame: frame - (12 + idx * 7),
              fps,
              config: { damping: 14, stiffness: 200 },
            });
            return (
              <div
                key={n.label}
                style={{
                  width: 138,
                  padding: "16px 10px",
                  borderRadius: 22,
                  background: THEME.card,
                  border: "2px solid #DBEAFE",
                  boxShadow: "0 14px 32px rgba(20, 33, 87, 0.09)",
                  textAlign: "center",
                  transform: `scale(${nodeIn})`,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    background: THEME.green,
                    color: "#FFF",
                    fontSize: 16,
                    fontWeight: 800,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 8,
                  }}
                >
                  ✓
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 18,
                    fontWeight: 700,
                    color: THEME.ink,
                    whiteSpace: "pre-line",
                    lineHeight: 1.25,
                  }}
                >
                  {n.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div
        style={{
          marginTop: 18,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 24,
          padding: "18px 40px",
          boxShadow: "0 16px 40px rgba(20, 33, 87, 0.10)",
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 700, color: THEME.inkSoft }}>
          Missed leads
        </span>
        <span style={{ fontFamily: FONT_SANS, fontSize: 44, fontWeight: 800, color: THEME.green }}>
          ₹0
        </span>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 10: ROI Curve — Receipt Summary → Animated Dual Curve                */
/* -------------------------------------------------------------------------- */
export const Scene10Roi: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const splitFrame = Math.floor(durationInFrames * 0.34);
  const showChart = frame >= splitFrame;

  if (!showChart) {
    const pop = spring({ frame, fps, config: { damping: 18, stiffness: 180 } });
    return (
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
        <div
          style={{
            width: 720,
            background: THEME.card,
            border: "1.5px solid #E2E8F0",
            borderRadius: 32,
            padding: "40px 44px",
            boxShadow: "0 24px 60px rgba(20, 33, 87, 0.12)",
            transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 700, color: THEME.muted, letterSpacing: 2.5, textAlign: "center" }}>
            MONTHLY OPERATIONS COST
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "22px 0", borderBottom: "1.5px dashed #E2E8F0", marginTop: 12 }}>
            <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 700, color: THEME.muted }}>Manual Team Burn</span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 800, color: THEME.red, textDecoration: "line-through" }}>₹62,352</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 26 }}>
            <span style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 800, color: THEME.ink }}>AI OPS TOTAL</span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 56, fontWeight: 800, color: THEME.green }}>₹4,500/mo</span>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const chartFrame = frame - splitFrame;
  const chartDur = Math.max(30, durationInFrames - splitFrame - 12);
  const progress = interpolate(chartFrame, [0, chartDur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const leadsPath = "M 60 320 Q 260 285 650 56";
  const costPath = "M 60 320 L 420 320 Q 560 318 650 282";
  const leadsStroke = evolvePath(progress, leadsPath);
  const costStroke = evolvePath(progress, costPath);
  const markerIn = spring({ frame: chartFrame - 16, fps, config: { damping: 14, stiffness: 200 } });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <div
        style={{
          width: 820,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 34,
          padding: "38px 42px",
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.12)",
        }}
      >
        <div style={{ display: "flex", gap: 34, fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, marginBottom: 14 }}>
          <span style={{ color: THEME.blue }}>● Leads Closed</span>
          <span style={{ color: THEME.green }}>● AI Ops Cost</span>
        </div>

        <svg width="730" height="370" viewBox="0 0 730 370">
          {/* Axes */}
          <line x1="60" y1="336" x2="690" y2="336" stroke="#CBD5E1" strokeWidth="3" />
          <line x1="60" y1="30" x2="60" y2="336" stroke="#CBD5E1" strokeWidth="3" />

          {/* Vertical 7-Week ROI marker */}
          <line
            x1="440"
            y1="42"
            x2="440"
            y2="336"
            stroke="#FCA5A5"
            strokeWidth="3"
            strokeDasharray="8 8"
            opacity={markerIn}
          />

          <path d={leadsPath} fill="none" stroke={THEME.blue} strokeWidth="9" strokeLinecap="round" {...leadsStroke} />
          <path d={costPath} fill="none" stroke={THEME.green} strokeWidth="9" strokeLinecap="round" {...costStroke} />
        </svg>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 700, color: THEME.inkSoft }}>
            ₹62,352/mo burn eliminated
          </span>
          <span
            style={{
              background: THEME.greenBg,
              border: `2px solid ${THEME.green}`,
              color: THEME.green,
              fontFamily: FONT_SANS,
              fontSize: 22,
              fontWeight: 800,
              padding: "8px 20px",
              borderRadius: 999,
              transform: `scale(${markerIn})`,
            }}
          >
            ⚡ 7-Week ROI
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 11: Comment CTA — Blurred Blueprint Lock + LEAD Typing → Brand Outro */
/* -------------------------------------------------------------------------- */
export const Scene11Cta: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroStart = Math.max(60, durationInFrames - 42);
  const showOutro = frame >= outroStart;

  if (showOutro) {
    const logoIn = spring({ frame: frame - outroStart, fps, config: { damping: 15, stiffness: 180 } });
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
              padding: "16px 44px",
              borderRadius: 999,
              boxShadow: "0 18px 42px rgba(37, 99, 235, 0.28)",
            }}
          >
            Comment LEAD 👇
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: FONT_SANS,
              fontSize: 24,
              fontWeight: 600,
              color: THEME.muted,
            }}
          >
            developerbee.online
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const cardIn = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
  const barIn = spring({ frame: frame - 14, fps, config: { damping: 18, stiffness: 180 } });

  const keyword = "LEAD";
  const typeStart = Math.max(22, outroStart - 36);
  const chars = Math.min(
    keyword.length,
    Math.max(
      0,
      Math.floor(
        interpolate(frame, [typeStart, typeStart + 20], [0, keyword.length + 0.5], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      )
    )
  );
  const postPress = frame >= typeStart + 24 ? 0.92 : 1;

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340, gap: 34 }}>
      {/* Blurred Blueprint Card with Lock */}
      <div
        style={{
          width: 680,
          height: 410,
          borderRadius: 36,
          background: "linear-gradient(135deg, #DBEAFE 0%, #FFFFFF 55%, #ECFEFF 100%)",
          border: "2px solid #E2E8F0",
          boxShadow: "0 28px 68px rgba(20, 33, 87, 0.14)",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${cardIn})`,
        }}
      >
        {/* Soft blurred background preview lines */}
        <div
          style={{
            position: "absolute",
            inset: 32,
            opacity: 0.35,
            filter: "blur(5px)",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ height: 34, width: "68%", borderRadius: 12, background: THEME.blue }} />
          <div style={{ height: 22, width: "92%", borderRadius: 10, background: "#94A3B8" }} />
          <div style={{ height: 22, width: "80%", borderRadius: 10, background: "#94A3B8" }} />
          <div style={{ height: 120, width: "100%", borderRadius: 18, background: "#CBD5E1", marginTop: 12 }} />
        </div>

        {/* Center Navy Lock Circle */}
        <div
          style={{
            width: 108,
            height: 108,
            borderRadius: 54,
            background: THEME.ink,
            boxShadow: "0 18px 40px rgba(20, 33, 87, 0.32)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2,
          }}
        >
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
            <rect x="5" y="11" width="14" height="10" rx="2.5" stroke="#FFFFFF" strokeWidth="2.2" />
            <path d="M8 11V7.5C8 5.3 9.8 3.5 12 3.5C14.2 3.5 16 5.3 16 7.5V11" stroke="#5FF7FF" strokeWidth="2.2" />
          </svg>
        </div>

        <div
          style={{
            marginTop: 22,
            fontFamily: FONT_SANS,
            fontSize: 28,
            fontWeight: 800,
            color: THEME.ink,
            zIndex: 2,
          }}
        >
          WhatsApp AI Agent Blueprint (PDF)
        </div>
      </div>

      {/* Animated Comment Box */}
      <div
        style={{
          width: 720,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 999,
          padding: "14px 16px 14px 24px",
          boxShadow: "0 20px 50px rgba(20, 33, 87, 0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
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
            {chars > 0 ? `${keyword.slice(0, chars)}|` : "Add a comment..."}
          </span>
        </div>

        <div
          style={{
            background: THEME.blue,
            color: "#FFFFFF",
            fontFamily: FONT_SANS,
            fontSize: 26,
            fontWeight: 800,
            padding: "14px 36px",
            borderRadius: 999,
            transform: `scale(${postPress})`,
          }}
        >
          Post
        </div>
      </div>
    </AbsoluteFill>
  );
};
