import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BeeMark } from "../components/BrandMark";
import { PhoneFrame } from "../components/PhoneFrame";
import { FONT_SANS, THEME } from "../theme";

type SceneProps = {
  durationInFrames: number;
};

/* -------------------------------------------------------------------------- */
/* Scene 01: High Hook — iPhone WhatsApp + Red Tilted Cost Stamp              */
/* -------------------------------------------------------------------------- */
export const Scene01Hook: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneIn = spring({ frame, fps, config: { damping: 18, stiffness: 150 } });
  const msg1 = spring({ frame: frame - 8, fps, config: { damping: 20, stiffness: 200 } });
  const msg2 = spring({ frame: frame - 32, fps, config: { damping: 18, stiffness: 190 } });
  const stamp = spring({ frame: frame - 54, fps, config: { damping: 12, stiffness: 210 } });

  const billValue = Math.round(
    interpolate(frame, [54, Math.min(durationInFrames - 8, 108)], [18400, 45000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    })
  );

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <div style={{ position: "relative" }}>
        <PhoneFrame
          width={470}
          height={820}
          transform={`translateY(${interpolate(phoneIn, [0, 1], [65, 0])}px) scale(${interpolate(
            phoneIn,
            [0, 1],
            [0.94, 1]
          )})`}
        >
          {/* WhatsApp-style header */}
          <div
            style={{
              padding: "14px 22px",
              borderBottom: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: "#FFFFFF",
            }}
          >
            <span style={{ fontFamily: FONT_SANS, fontSize: 24, color: THEME.inkSoft }}>←</span>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                background: "#FFEDD5",
                color: "#EA580C",
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              CF
            </div>
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 700, color: THEME.ink }}>
                Client · Founder
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 600, color: THEME.green }}>
                ● online · 11:42 PM
              </div>
            </div>
          </div>

          {/* Chat body */}
          <div
            style={{
              flex: 1,
              padding: "24px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 18,
              background: "#F8FAFC",
            }}
          >
            <div
              style={{
                alignSelf: "flex-start",
                maxWidth: "88%",
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "20px 20px 20px 6px",
                padding: "16px 20px",
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 600,
                lineHeight: 1.38,
                color: THEME.ink,
                boxShadow: "0 4px 14px rgba(15, 23, 42, 0.04)",
                opacity: msg1,
                transform: `translateY(${interpolate(msg1, [0, 1], [18, 0])}px)`,
              }}
            >
              3BHK Andheri East lead aaya hai — ₹2.4 Cr 🚀
            </div>

            <div
              style={{
                alignSelf: "flex-start",
                maxWidth: "90%",
                background: "#FFF5F5",
                border: "2px solid #FCA5A5",
                borderRadius: "20px 20px 20px 6px",
                padding: "18px 20px",
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 700,
                lineHeight: 1.38,
                color: "#991B1B",
                boxShadow: "0 6px 18px rgba(239, 68, 68, 0.08)",
                opacity: msg2,
                transform: `translateY(${interpolate(msg2, [0, 1], [22, 0])}px) scale(${interpolate(
                  msg2,
                  [0, 1],
                  [0.92, 1]
                )})`,
              }}
            >
              Par 24/7 sales team ka monthly bill kitna aayega? 😬
            </div>
          </div>
        </PhoneFrame>

        {/* Tilted Red Cost Stamp */}
        <div
          style={{
            position: "absolute",
            top: 250,
            right: -145,
            background: "#FFF1F2",
            border: `3.5px solid ${THEME.red}`,
            borderRadius: 24,
            padding: "18px 28px",
            boxShadow: "0 20px 44px rgba(239, 68, 68, 0.24)",
            transform: `rotate(6deg) scale(${interpolate(stamp, [0, 1], [1.45, 1])})`,
            opacity: interpolate(stamp, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 15,
              fontWeight: 800,
              color: "#B91C1C",
              letterSpacing: 1.3,
              marginBottom: 4,
            }}
          >
            24/7 SALES BILL / MO
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 48,
              fontWeight: 800,
              color: THEME.red,
              letterSpacing: -1.5,
              lineHeight: 1.05,
            }}
          >
            ₹{billValue.toLocaleString("en-IN")}?
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 02: Shock Payoff — ₹0 Card + Tilted Green ZERO Stamp                 */
/* -------------------------------------------------------------------------- */
export const Scene02Zero: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 20, stiffness: 180 } });
  const stamp = spring({ frame: frame - 18, fps, config: { damping: 11, stiffness: 220 } });

  const countdown = Math.max(
    0,
    Math.round(
      interpolate(frame, [2, 18], [45000, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.exp),
      })
    )
  );

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <div
        style={{
          width: 800,
          padding: "76px 56px 86px",
          borderRadius: 40,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          boxShadow: "0 28px 70px rgba(20, 33, 87, 0.11)",
          textAlign: "center",
          position: "relative",
          transform: `scale(${interpolate(cardIn, [0, 1], [0.9, 1])})`,
          opacity: cardIn,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 22,
            fontWeight: 700,
            color: THEME.muted,
            letterSpacing: 3,
          }}
        >
          EXTRA NIGHT-SHIFT STAFF BILL
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 168,
            fontWeight: 800,
            color: countdown === 0 ? THEME.ink : "#94A3B8",
            letterSpacing: -5,
            lineHeight: 1.05,
            marginTop: 18,
          }}
        >
          ₹{countdown.toLocaleString("en-IN")}
        </div>

        {/* Tilted Green ZERO Stamp */}
        <div
          style={{
            position: "absolute",
            right: 46,
            bottom: -24,
            border: `5px solid ${THEME.green}`,
            background: THEME.greenBg,
            borderRadius: 20,
            padding: "8px 34px",
            boxShadow: "0 14px 32px rgba(22, 163, 74, 0.18)",
            transform: `rotate(-11deg) scale(${interpolate(stamp, [0, 1], [1.65, 1])})`,
            opacity: interpolate(stamp, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 44,
              fontWeight: 800,
              color: THEME.green,
              letterSpacing: 3,
            }}
          >
            ZERO
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 03: Scale Grid — 12x6 User Icons + 10,000 Leads Card                 */
/* -------------------------------------------------------------------------- */
const UserGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8" r="3.6" stroke={color} strokeWidth="2.1" />
    <path
      d="M5.5 19.5C5.5 16.2 8.4 14 12 14C15.6 14 18.5 16.2 18.5 19.5"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

export const Scene03ScaleGrid: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalIcons = 72;
  const activeCount = Math.floor(
    interpolate(frame, [2, Math.max(24, durationInFrames - 30)], [8, totalIcons], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    })
  );

  const leadsCount = Math.round(
    interpolate(frame, [4, Math.max(28, durationInFrames - 22)], [420, 10000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.exp),
    })
  );

  const badgeIn = spring({
    frame: frame - Math.max(18, Math.floor(durationInFrames * 0.35)),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <div
        style={{
          position: "relative",
          width: 820,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "18px 22px",
            width: 780,
          }}
        >
          {Array.from({ length: totalIcons }).map((_, idx) => {
            const isLit = idx < activeCount;
            const isCoral = (idx * 7 + Math.floor(idx / 12)) % 5 === 0;
            const color = !isLit ? "#CBD5E1" : isCoral ? THEME.orange : THEME.navy;
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: isLit ? 1 : 0.45,
                }}
              >
                <UserGlyph color={color} />
              </div>
            );
          })}
        </div>

        {/* Center Counter Card */}
        <div
          style={{
            marginTop: -64,
            background: THEME.card,
            borderRadius: 30,
            border: "1.5px solid #E2E8F0",
            padding: "28px 64px 34px",
            boxShadow: "0 26px 64px rgba(20, 33, 87, 0.14)",
            textAlign: "center",
            position: "relative",
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 72, fontWeight: 800, color: THEME.blue, lineHeight: 1 }}>
            {leadsCount.toLocaleString("en-IN")}{" "}
            <span style={{ fontSize: 42, color: THEME.ink, fontWeight: 700 }}>leads</span>
          </div>

          <div
            style={{
              marginTop: 14,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: THEME.green,
              color: "#FFFFFF",
              fontFamily: FONT_SANS,
              fontSize: 24,
              fontWeight: 800,
              padding: "10px 28px",
              borderRadius: 999,
              boxShadow: "0 10px 24px rgba(22, 163, 74, 0.28)",
              transform: `scale(${badgeIn})`,
            }}
          >
            ✓ 140 ms reply · ₹0 extra
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 04: Proof — Built by DeveloperBee Live App Card                      */
/* -------------------------------------------------------------------------- */
export const Scene04Proof: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillIn = spring({ frame, fps, config: { damping: 20, stiffness: 180 } });
  const phoneIn = spring({ frame: frame - 4, fps, config: { damping: 18, stiffness: 160 } });
  const liveBadge = spring({ frame: frame - 26, fps, config: { damping: 12, stiffness: 200 } });

  const leads = [
    { name: "Andheri 3BHK", price: "₹2.4 Cr", color: "#DBEAFE", dot: THEME.blue },
    { name: "BKC Office Suite", price: "₹1.8 Cr", color: "#DCFCE7", dot: THEME.green },
    { name: "Powai Penthouse", price: "₹3.1 Cr", color: "#FFEDD5", dot: THEME.orange },
  ];

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 330 }}>
      {/* Built by DeveloperBee pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 999,
          padding: "10px 24px",
          marginBottom: 22,
          boxShadow: "0 10px 28px rgba(20, 33, 87, 0.08)",
          transform: `translateY(${interpolate(pillIn, [0, 1], [-18, 0])}px)`,
          opacity: pillIn,
        }}
      >
        <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 600, color: THEME.inkSoft }}>
          Built by
        </span>
        <BeeMark size={26} color={THEME.ink} accent={THEME.cyan} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          DeveloperBee
        </span>
      </div>

      <div style={{ position: "relative" }}>
        <PhoneFrame
          width={450}
          height={760}
          transform={`translateY(${interpolate(phoneIn, [0, 1], [50, 0])}px)`}
        >
          {/* App header */}
          <div
            style={{
              padding: "14px 20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #F1F5F9",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <BeeMark size={24} color={THEME.ink} accent={THEME.cyan} />
              <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 800, color: THEME.ink }}>
                IntelliOps CRM
              </span>
            </div>
            <span style={{ fontFamily: FONT_SANS, fontSize: 13, fontWeight: 800, color: THEME.green }}>
              ● LIVE
            </span>
          </div>

          <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 14 }}>
            {/* Hero gradient banner */}
            <div
              style={{
                borderRadius: 22,
                padding: "20px 18px",
                background: "linear-gradient(135deg, #2563EB 0%, #0891B2 100%)",
                color: "#FFFFFF",
              }}
            >
              <div style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 800 }}>
                WhatsApp AI Closer ⚡
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 14, opacity: 0.9, marginTop: 4 }}>
                Qualify · Live Price · Cal.com Book
              </div>
            </div>

            {/* Live lead rows */}
            {leads.map((lead, idx) => {
              const rowIn = spring({
                frame: frame - (14 + idx * 10),
                fps,
                config: { damping: 20, stiffness: 190 },
              });
              return (
                <div
                  key={lead.name}
                  style={{
                    borderRadius: 18,
                    border: "1px solid #E2E8F0",
                    padding: "14px 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "#FFFFFF",
                    opacity: rowIn,
                    transform: `translateX(${interpolate(rowIn, [0, 1], [24, 0])}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        background: lead.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <div style={{ width: 12, height: 12, borderRadius: 6, background: lead.dot }} />
                    </div>
                    <div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 700, color: THEME.ink }}>
                        {lead.name}
                      </div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 13, fontWeight: 600, color: THEME.muted }}>
                        Replied in 140 ms
                      </div>
                    </div>
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 800, color: THEME.green }}>
                    {lead.price}
                  </div>
                </div>
              );
            })}
          </div>
        </PhoneFrame>

        {/* Floating green LIVE pill */}
        <div
          style={{
            position: "absolute",
            right: -95,
            bottom: 42,
            background: THEME.green,
            color: "#FFFFFF",
            fontFamily: FONT_SANS,
            fontSize: 22,
            fontWeight: 800,
            padding: "10px 26px",
            borderRadius: 999,
            boxShadow: "0 14px 32px rgba(22, 163, 74, 0.30)",
            transform: `rotate(-7deg) scale(${liveBadge})`,
          }}
        >
          ● LIVE
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 05: Receipt — Printing Stack + "Save karo" Pill                      */
/* -------------------------------------------------------------------------- */
export const Scene05Receipt: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideDown = spring({ frame, fps, config: { damping: 19, stiffness: 130 } });
  const savePill = spring({ frame: frame - 14, fps, config: { damping: 12, stiffness: 200 } });

  const rows = [
    { role: "Trigger", tool: "WhatsApp API", val: "140 ms", dot: "#16A34A" },
    { role: "Brain", tool: "Scoped MCP", val: "0 Errors", dot: "#2563EB" },
    { role: "Shield", tool: "DPDP + HITL", val: "Locked", dot: "#0891B2" },
    { role: "Closer", tool: "Cal.com Sync", val: "24/7", dot: "#F97316" },
  ];

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <div style={{ position: "relative", width: 800, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* Thermal printer slot bar */}
        <div
          style={{
            width: 790,
            height: 24,
            borderRadius: 12,
            background: "#1E293B",
            boxShadow: "0 10px 24px rgba(15, 23, 42, 0.25)",
            zIndex: 3,
          }}
        />

        {/* Tilted Blue Save karo badge */}
        <div
          style={{
            position: "absolute",
            top: -54,
            right: -12,
            background: THEME.blue,
            color: "#FFFFFF",
            fontFamily: FONT_SANS,
            fontSize: 26,
            fontWeight: 800,
            padding: "14px 30px",
            borderRadius: 20,
            boxShadow: "0 16px 36px rgba(37, 99, 235, 0.30)",
            transform: `rotate(8deg) scale(${savePill})`,
            zIndex: 4,
          }}
        >
          🔖 Save karo
        </div>

        {/* Printing receipt sheet */}
        <div style={{ width: 710, overflow: "hidden", marginTop: -6 }}>
          <div
            style={{
              background: THEME.card,
              borderRadius: "0 0 28px 28px",
              border: "1.5px solid #E2E8F0",
              borderTop: "none",
              padding: "42px 46px 46px",
              boxShadow: "0 28px 64px rgba(20, 33, 87, 0.12)",
              transform: `translateY(${interpolate(slideDown, [0, 1], [-420, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 18,
                fontWeight: 700,
                color: THEME.muted,
                letterSpacing: 3,
                textAlign: "center",
              }}
            >
              AI AGENT STACK
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 52,
                fontWeight: 800,
                color: THEME.ink,
                textAlign: "center",
                letterSpacing: -1.5,
                marginTop: 4,
                marginBottom: 28,
              }}
            >
              Live Architecture
            </div>

            {rows.map((r, idx) => {
              const rowAlpha = interpolate(frame, [8 + idx * 5, 16 + idx * 5], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={r.role}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "22px 0",
                    borderTop: "1.5px dashed #E2E8F0",
                    opacity: rowAlpha,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 9,
                        background: r.dot,
                      }}
                    />
                    <span style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 800, color: THEME.ink }}>
                      {r.role}
                    </span>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 500, color: THEME.muted }}>
                      · {r.tool}
                    </span>
                  </div>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: THEME.cyan }}>
                    {r.val}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
