import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BeeMark } from "../components/BrandMark";
import { PhoneFrame } from "../components/PhoneFrame";
import { FONT_SANS, THEME } from "../theme";

type SceneProps = {
  durationInFrames: number;
};

/* -------------------------------------------------------------------------- */
/* R02 Scene 01: Hook — Client Chat ("₹45,000/mo?") + Red Bill Stamp         */
/* -------------------------------------------------------------------------- */
export const R02Scene01Hook: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneIn = spring({ frame, fps, config: { damping: 18, stiffness: 155 } });
  const msg1 = spring({ frame: frame - 8, fps, config: { damping: 20, stiffness: 200 } });
  const msg2 = spring({ frame: frame - 28, fps, config: { damping: 18, stiffness: 190 } });
  const stamp = spring({ frame: frame - 48, fps, config: { damping: 12, stiffness: 210 } });

  const billValue = Math.round(
    interpolate(frame, [48, Math.min(durationInFrames - 8, 96)], [18000, 45000], {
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
          transform={`translateY(${interpolate(phoneIn, [0, 1], [60, 0])}px) scale(${interpolate(
            phoneIn,
            [0, 1],
            [0.94, 1]
          )})`}
        >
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
                background: "#DBEAFE",
                color: THEME.blue,
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              BO
            </div>
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 700, color: THEME.ink }}>
                Business Owner
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 600, color: THEME.green }}>
                ● online
              </div>
            </div>
          </div>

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
                fontSize: 21,
                fontWeight: 600,
                lineHeight: 1.38,
                color: THEME.ink,
                boxShadow: "0 4px 14px rgba(15, 23, 42, 0.04)",
                opacity: msg1,
                transform: `translateY(${interpolate(msg1, [0, 1], [18, 0])}px)`,
              }}
            >
              24/7 WhatsApp replies aur follow-up ke liye 2 staff rakhne padenge?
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
                fontSize: 21,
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
              Har mahine salary bill ₹45,000 aayega? 😰
            </div>
          </div>
        </PhoneFrame>

        {/* Tilted Red Cost Stamp */}
        <div
          style={{
            position: "absolute",
            top: 255,
            right: -135,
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
            EXTRA STAFF / MO
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 46,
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
/* R02 Scene 02: Payoff — EXTRA STAFF SALARY ₹0 + ZERO Stamp                  */
/* -------------------------------------------------------------------------- */
export const R02Scene02Zero: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 20, stiffness: 180 } });
  const stamp = spring({ frame: frame - 16, fps, config: { damping: 11, stiffness: 220 } });

  const countdown = Math.max(
    0,
    Math.round(
      interpolate(frame, [2, 16], [45000, 0], {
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
          EXTRA STAFF SALARY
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
/* R02 Scene 03: Scale — 10,000 Enquiries Handled                             */
/* -------------------------------------------------------------------------- */
const ChatBubbleGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
    <path
      d="M4 6.5C4 5.1 5.1 4 6.5 4H17.5C18.9 4 20 5.1 20 6.5V14.5C20 15.9 18.9 17 17.5 17H9L5 20V17H6.5C5.1 17 4 15.9 4 14.5V6.5Z"
      stroke={color}
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
  </svg>
);

export const R02Scene03Scale: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalIcons = 72;
  const activeCount = Math.floor(
    interpolate(frame, [2, Math.max(20, durationInFrames - 22)], [10, totalIcons], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    })
  );

  const countVal = Math.round(
    interpolate(frame, [2, Math.max(22, durationInFrames - 18)], [500, 10000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.exp),
    })
  );

  const badgeIn = spring({
    frame: frame - Math.max(12, Math.floor(durationInFrames * 0.3)),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <div style={{ width: 820, display: "flex", flexDirection: "column", alignItems: "center" }}>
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
            const isGreen = (idx * 7 + Math.floor(idx / 12)) % 5 === 0;
            const color = !isLit ? "#CBD5E1" : isGreen ? THEME.green : THEME.blue;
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
                <ChatBubbleGlyph color={color} />
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: -62,
            background: THEME.card,
            borderRadius: 30,
            border: "1.5px solid #E2E8F0",
            padding: "28px 56px 32px",
            boxShadow: "0 26px 64px rgba(20, 33, 87, 0.14)",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 66, fontWeight: 800, color: THEME.blue, lineHeight: 1 }}>
            {countVal.toLocaleString("en-IN")}{" "}
            <span style={{ fontSize: 38, color: THEME.ink, fontWeight: 700 }}>enquiries</span>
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
            ✓ Handled 24/7 · ₹0 extra salary
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* R02 Scene 04: Proof Receipt — Monthly Automation Cost + Save Karo          */
/* -------------------------------------------------------------------------- */
export const R02Scene04ProofReceipt: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideDown = spring({ frame, fps, config: { damping: 18, stiffness: 130 } });
  const savePill = spring({ frame: frame - 16, fps, config: { damping: 12, stiffness: 200 } });

  const rows = [
    { role: "Official WhatsApp", desc: "Zero ban tension", tag: "LIVE", dot: "#16A34A" },
    { role: "Smart Assistant", desc: "Hinglish + Hindi", tag: "24/7", dot: "#2563EB" },
    { role: "Auto Sheet Sync", desc: "Lead & phone saved", tag: "AUTO", dot: "#0891B2" },
    { role: "Running Cost", desc: "No per-seat fee", tag: "~₹4,500", dot: "#F97316" },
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
          DeveloperBee Client Setup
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
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 17,
                fontWeight: 700,
                color: THEME.muted,
                letterSpacing: 3,
                textAlign: "center",
              }}
            >
              MONTHLY AUTOMATION COST
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 46,
                fontWeight: 800,
                color: THEME.ink,
                textAlign: "center",
                letterSpacing: -1.5,
                marginTop: 4,
                marginBottom: 24,
              }}
            >
              Simple Breakdown
            </div>

            {rows.map((r, idx) => {
              const rowAlpha = interpolate(frame, [10 + idx * 6, 20 + idx * 6], [0, 1], {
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
                    padding: "19px 0",
                    borderTop: "1.5px dashed #E2E8F0",
                    opacity: rowAlpha,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 16, height: 16, borderRadius: 8, background: r.dot }} />
                    <div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 800, color: THEME.ink }}>
                        {r.role}
                      </div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 500, color: THEME.muted }}>
                        {r.desc}
                      </div>
                    </div>
                  </div>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: THEME.cyan }}>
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
