import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BeeMark } from "../components/BrandMark";
import { PhoneFrame } from "../components/PhoneFrame";
import { FONT_SANS, THEME } from "../theme";

type SceneProps = {
  durationInFrames: number;
};

/* -------------------------------------------------------------------------- */
/* R03 Scene 01: Hook — Crowded WhatsApp Inbox + ₹3 Lakh Lead Buried          */
/* -------------------------------------------------------------------------- */
export const R03Scene01Inbox: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneIn = spring({ frame, fps, config: { damping: 18, stiffness: 160 } });
  const pushY = interpolate(frame, [16, Math.max(40, durationInFrames - 22)], [0, 185], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const stampIn = spring({ frame: frame - 42, fps, config: { damping: 12, stiffness: 210 } });

  const noiseChats = [
    { name: "Family Group", msg: "Good Morning 🙏", time: "Now", badge: "14" },
    { name: "Supplier Courier", msg: "Tracking sent", time: "2m", badge: "2" },
    { name: "Brochure Enquiry", msg: "Price bhejo", time: "5m", badge: "1" },
  ];

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <div style={{ position: "relative" }}>
        <PhoneFrame
          width={470}
          height={820}
          transform={`translateY(${interpolate(phoneIn, [0, 1], [55, 0])}px)`}
        >
          {/* WhatsApp Header */}
          <div
            style={{
              padding: "14px 20px",
              borderBottom: "1px solid #E2E8F0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#FFFFFF",
            }}
          >
            <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
              WhatsApp Chats
            </span>
            <span
              style={{
                background: "#FEE2E2",
                color: THEME.red,
                fontFamily: FONT_SANS,
                fontSize: 13,
                fontWeight: 800,
                padding: "4px 10px",
                borderRadius: 999,
              }}
            >
              42 Unread
            </span>
          </div>

          <div style={{ flex: 1, padding: "14px 16px", background: "#F8FAFC", overflow: "hidden", position: "relative" }}>
            {/* Incoming noise pushing hot lead down */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {noiseChats.map((c, idx) => {
                const rowAlpha = interpolate(frame, [10 + idx * 10, 22 + idx * 10], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return (
                  <div
                    key={c.name}
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: 16,
                      padding: "12px 14px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      opacity: rowAlpha,
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 700, color: THEME.ink }}>
                        {c.name}
                      </div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 14, color: THEME.muted }}>{c.msg}</div>
                    </div>
                    <div
                      style={{
                        background: THEME.green,
                        color: "#FFF",
                        fontFamily: FONT_SANS,
                        fontSize: 12,
                        fontWeight: 800,
                        padding: "3px 9px",
                        borderRadius: 999,
                      }}
                    >
                      {c.badge}
                    </div>
                  </div>
                );
              })}

              {/* Highlighted Hot Lead sinking down */}
              <div
                style={{
                  background: "#FFF7ED",
                  border: "2px solid #FB923C",
                  borderRadius: 18,
                  padding: "14px 16px",
                  transform: `translateY(${pushY}px)`,
                  opacity: interpolate(pushY, [0, 185], [1, 0.32]),
                  boxShadow: "0 10px 26px rgba(249, 115, 22, 0.16)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 800, color: "#9A3412" }}>
                    🔥 ₹3 Lakh Order Lead
                  </span>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 13, fontWeight: 700, color: "#EA580C" }}>
                    2 days ago
                  </span>
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 600, color: "#7C2D12", marginTop: 4 }}>
                  “Brochure & final quotation bhejo…”
                </div>
              </div>
            </div>
          </div>
        </PhoneFrame>

        {/* Tilted Red Buried Stamp */}
        <div
          style={{
            position: "absolute",
            top: 290,
            right: -135,
            background: "#FFF1F2",
            border: `3.5px solid ${THEME.red}`,
            borderRadius: 24,
            padding: "16px 26px",
            boxShadow: "0 20px 44px rgba(239, 68, 68, 0.24)",
            transform: `rotate(6deg) scale(${interpolate(stampIn, [0, 1], [1.45, 1])})`,
            opacity: interpolate(stampIn, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: "#B91C1C", letterSpacing: 1.2 }}>
            NO FOLLOW-UP
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 800, color: THEME.red, lineHeight: 1.1 }}>
            DEAL LOST 📉
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* R03 Scene 02: Stat — 70% Lost Sales / 60% Never Get 2nd Follow-Up          */
/* -------------------------------------------------------------------------- */
export const R03Scene02Stat: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 18, stiffness: 175 } });
  const stampIn = spring({ frame: frame - 18, fps, config: { damping: 11, stiffness: 215 } });
  const pct = Math.round(
    interpolate(frame, [2, 18], [10, 60], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    })
  );

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <div
        style={{
          width: 800,
          padding: "70px 56px 84px",
          borderRadius: 40,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          boxShadow: "0 28px 70px rgba(20, 33, 87, 0.11)",
          textAlign: "center",
          position: "relative",
          transform: `scale(${interpolate(cardIn, [0, 1], [0.91, 1])})`,
        }}
      >
        <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 700, color: THEME.muted, letterSpacing: 3 }}>
          LEADS WITH ZERO 2ND FOLLOW-UP
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 160, fontWeight: 800, color: THEME.red, lineHeight: 1.05, marginTop: 14 }}>
          {pct}%
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 700, color: THEME.inkSoft, marginTop: 10 }}>
          70%+ lost sales happen after the 1st reply
        </div>

        <div
          style={{
            position: "absolute",
            right: 40,
            bottom: -24,
            border: `5px solid ${THEME.green}`,
            background: THEME.greenBg,
            borderRadius: 20,
            padding: "10px 30px",
            boxShadow: "0 14px 32px rgba(22, 163, 74, 0.20)",
            transform: `rotate(-9deg) scale(${interpolate(stampIn, [0, 1], [1.6, 1])})`,
            opacity: interpolate(stampIn, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <span style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 800, color: THEME.green, letterSpacing: 1.5 }}>
            AUTO FOLLOW-UP ✓
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* R03 Scene 03: Simple Fix Receipt (No Fake Client Claims)                   */
/* -------------------------------------------------------------------------- */
export const R03Scene03FixReceipt: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideDown = spring({ frame, fps, config: { damping: 18, stiffness: 135 } });
  const savePill = spring({ frame: frame - 14, fps, config: { damping: 12, stiffness: 200 } });

  const rows = [
    { day: "Day 0", desc: "Instant Quote & Brochure", tag: "< 2 sec", dot: "#16A34A" },
    { day: "Day 2", desc: "Polite Nudge + Reviews", tag: "48 hrs", dot: "#2563EB" },
    { day: "Day 5", desc: "Quick Call Check-In", tag: "1-Tap", dot: "#0891B2" },
    { day: "Hot Reply", desc: "Instant Bell on Your Phone", tag: "ALERT 🔔", dot: "#F97316" },
  ];

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 999,
          padding: "10px 24px",
          marginBottom: 26,
          boxShadow: "0 10px 28px rgba(20, 33, 87, 0.08)",
        }}
      >
        <BeeMark size={26} color={THEME.ink} accent={THEME.cyan} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          DeveloperBee Follow-Up Engine
        </span>
      </div>

      <div style={{ position: "relative", width: 800, display: "flex", flexDirection: "column", alignItems: "center" }}>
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

        <div
          style={{
            position: "absolute",
            top: -48,
            right: -10,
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

        <div style={{ width: 710, overflow: "hidden", marginTop: -6 }}>
          <div
            style={{
              background: THEME.card,
              borderRadius: "0 0 28px 28px",
              border: "1.5px solid #E2E8F0",
              borderTop: "none",
              padding: "36px 42px 42px",
              boxShadow: "0 28px 64px rgba(20, 33, 87, 0.12)",
              transform: `translateY(${interpolate(slideDown, [0, 1], [-420, 0])}px)`,
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 700, color: THEME.muted, letterSpacing: 3, textAlign: "center" }}>
              5-STEP WHATSAPP SYSTEM
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 44, fontWeight: 800, color: THEME.ink, textAlign: "center", letterSpacing: -1.3, marginTop: 4, marginBottom: 22 }}>
              Auto Follow-Up Flow
            </div>

            {rows.map((r, idx) => {
              const rowAlpha = interpolate(frame, [8 + idx * 6, 18 + idx * 6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={r.day}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "18px 0",
                    borderTop: "1.5px dashed #E2E8F0",
                    opacity: rowAlpha,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 16, height: 16, borderRadius: 8, background: r.dot }} />
                    <div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 800, color: THEME.ink }}>
                        {r.day}
                      </div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 500, color: THEME.muted }}>
                        {r.desc}
                      </div>
                    </div>
                  </div>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: THEME.cyan }}>
                    {r.tag}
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

/* -------------------------------------------------------------------------- */
/* R03 Scene 04: Day 0 — Instant Quote & Brochure                             */
/* -------------------------------------------------------------------------- */
export const R03Scene04Day0: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneIn = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
  const replyIn = spring({ frame: frame - 14, fps, config: { damping: 16, stiffness: 195 } });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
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
          marginBottom: 26,
        }}
      >
        <div style={{ width: 14, height: 14, borderRadius: 7, background: THEME.green }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: THEME.ink }}>
          Day 0 · Instant Quote
        </span>
      </div>

      <PhoneFrame
        width={470}
        height={670}
        transform={`translateY(${interpolate(phoneIn, [0, 1], [44, 0])}px)`}
      >
        <div style={{ padding: "22px 20px", display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              alignSelf: "flex-start",
              background: "#F1F5F9",
              borderRadius: 18,
              padding: "14px 18px",
              fontFamily: FONT_SANS,
              fontSize: 19,
              fontWeight: 600,
              color: THEME.ink,
            }}
          >
            “Price list aur brochure bhejo please?”
          </div>

          <div
            style={{
              background: "#ECFDF5",
              border: "1.5px solid #86EFAC",
              borderRadius: 20,
              padding: "16px 18px",
              opacity: replyIn,
              transform: `translateY(${interpolate(replyIn, [0, 1], [16, 0])}px)`,
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 700, color: "#065F46" }}>
              Ji bilkul! Ye raha hamara latest quote & brochure 👇
            </div>
            <div
              style={{
                marginTop: 12,
                background: "#FFFFFF",
                border: "1px solid #BBF7D0",
                borderRadius: 14,
                padding: "12px 14px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 800, color: THEME.ink }}>
                📄 Official_Quotation.pdf
              </span>
              <span style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: THEME.green }}>
                SENT ✓
              </span>
            </div>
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
            <span>Delivered In</span>
            <span style={{ color: "#5FF7FF" }}>Under 2 Seconds</span>
          </div>
        </div>
      </PhoneFrame>
    </AbsoluteFill>
  );
};
