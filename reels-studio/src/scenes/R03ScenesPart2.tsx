import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { evolvePath } from "@remotion/paths";
import { BeeMark, DeveloperBeeLockup } from "../components/BrandMark";
import { FONT_SANS, THEME } from "../theme";

type SceneProps = {
  durationInFrames: number;
};

const PillBadge: React.FC<{ label: string; dotColor: string }> = ({ label, dotColor }) => {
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
/* R03 Scene 05: Day 2 — 48 Hrs Polite Reminder + Client Reviews              */
/* -------------------------------------------------------------------------- */
export const R03Scene05Day2: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
  const reviewIn = spring({ frame: frame - 16, fps, config: { damping: 16, stiffness: 190 } });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <PillBadge label="Day 2 · Gentle Nudge" dotColor={THEME.blue} />

      <div
        style={{
          width: 790,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          padding: "38px 42px",
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          transform: `translateY(${interpolate(cardIn, [0, 1], [35, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <span
            style={{
              background: "#EFF6FF",
              color: THEME.blue,
              fontFamily: FONT_SANS,
              fontSize: 18,
              fontWeight: 800,
              padding: "8px 18px",
              borderRadius: 999,
            }}
          >
            ⏱️ 48 Hours Later
          </span>
          <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 800, color: THEME.green }}>
            AUTO-SENT ✓
          </span>
        </div>

        <div
          style={{
            background: "#F8FAFC",
            border: "1.5px solid #E2E8F0",
            borderRadius: 22,
            padding: "22px 24px",
            fontFamily: FONT_SANS,
            fontSize: 24,
            fontWeight: 700,
            color: THEME.ink,
            lineHeight: 1.4,
          }}
        >
          “Namaste Sir! Kya aapne brochure dekh liya? Koi sawaal ho toh bataiye 😊”
        </div>

        {/* Client Proof Strip */}
        <div
          style={{
            marginTop: 22,
            background: "#FFFBEB",
            border: "1.5px solid #FDE68A",
            borderRadius: 22,
            padding: "20px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: reviewIn,
            transform: `translateY(${interpolate(reviewIn, [0, 1], [16, 0])}px)`,
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 800, color: "#92400E" }}>
              ★★★★★ 5.0 Client Reviews Attached
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 600, color: "#B45309", marginTop: 4 }}>
              Builds instant trust without pushy sales calls
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* R03 Scene 06: Day 5 — Quick Call Check-In Tap                              */
/* -------------------------------------------------------------------------- */
export const R03Scene06Day5: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
  const tapHighlight = spring({ frame: frame - 22, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <PillBadge label="Day 5 · Smart Check-In" dotColor={THEME.cyan} />

      <div
        style={{
          width: 780,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          padding: "42px 44px",
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          transform: `scale(${interpolate(cardIn, [0, 1], [0.94, 1])})`,
        }}
      >
        <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 800, color: THEME.muted, letterSpacing: 2 }}>
          DAY 5 WHATSAPP MESSAGE
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 800, color: THEME.ink, marginTop: 14, lineHeight: 1.35 }}>
          “Kya hum is week ek 10-min quick call schedule karein?”
        </div>

        <div style={{ display: "flex", gap: 18, marginTop: 30 }}>
          <div
            style={{
              flex: 1,
              background: tapHighlight > 0.3 ? THEME.green : "#F0FDF4",
              color: tapHighlight > 0.3 ? "#FFFFFF" : THEME.green,
              border: `2.5px solid ${THEME.green}`,
              borderRadius: 20,
              padding: "18px 20px",
              fontFamily: FONT_SANS,
              fontSize: 24,
              fontWeight: 800,
              textAlign: "center",
              transform: `scale(${1 + Math.sin(tapHighlight * Math.PI) * 0.05})`,
            }}
          >
            ✓ Haan, Call Karein
          </div>
          <div
            style={{
              flex: 1,
              background: "#F8FAFC",
              color: THEME.inkSoft,
              border: "1.5px solid #CBD5E1",
              borderRadius: 20,
              padding: "18px 20px",
              fontFamily: FONT_SANS,
              fontSize: 24,
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            Next Week
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* R03 Scene 07: Hot Reply — Instant Bell on Boss's Phone                     */
/* -------------------------------------------------------------------------- */
export const R03Scene07Alert: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hubIn = spring({ frame, fps, config: { damping: 14, stiffness: 190 } });
  const pulse = (Math.sin(frame / 4) + 1) * 0.5;
  const nodes = [
    { title: "Boss Phone\nBell 🔔", x: -230 },
    { title: "Full Chat\nSummary", x: 0 },
    { title: "Call Slot\nBooked ✓", x: 230 },
  ];

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <PillBadge label="Hot Reply · Instant Bell" dotColor={THEME.orange} />

      <div style={{ width: 780, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
            color: "#FFFFFF",
            borderRadius: 30,
            padding: "24px 44px",
            boxShadow: `0 22px 54px rgba(249, 115, 22, ${0.28 + pulse * 0.18})`,
            textAlign: "center",
            transform: `scale(${hubIn * (1 + pulse * 0.03)})`,
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 800, opacity: 0.9, letterSpacing: 2 }}>
            CUSTOMER REPLIED
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 40, fontWeight: 800, marginTop: 4 }}>
            “Haan, Call Karein!” 🔥
          </div>
        </div>

        <svg width="640" height="145" viewBox="-320 0 640 145">
          {nodes.map((n, idx) => (
            <line
              key={idx}
              x1={0}
              y1={6}
              x2={n.x}
              y2={136}
              stroke="#FDBA74"
              strokeWidth="4"
              strokeDasharray="10 10"
            />
          ))}
        </svg>

        <div style={{ display: "flex", justifyContent: "space-between", width: 690 }}>
          {nodes.map((n, idx) => {
            const nIn = spring({ frame: frame - (10 + idx * 7), fps, config: { damping: 14, stiffness: 200 } });
            return (
              <div
                key={n.title}
                style={{
                  width: 206,
                  padding: "20px 14px",
                  borderRadius: 24,
                  background: THEME.card,
                  border: "2px solid #FED7AA",
                  boxShadow: "0 16px 36px rgba(20, 33, 87, 0.10)",
                  textAlign: "center",
                  transform: `scale(${nIn})`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 22,
                    fontWeight: 800,
                    color: THEME.ink,
                    whiteSpace: "pre-line",
                    lineHeight: 1.3,
                  }}
                >
                  {n.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* R03 Scene 08: Result — ₹0 Extra Ad Spend, Revived Leads Climbing           */
/* -------------------------------------------------------------------------- */
export const R03Scene08Result: React.FC<SceneProps> = ({ durationInFrames }) => {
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
            width: 780,
            background: THEME.card,
            border: "1.5px solid #E2E8F0",
            borderRadius: 36,
            padding: "52px 48px",
            boxShadow: "0 26px 64px rgba(20, 33, 87, 0.12)",
            textAlign: "center",
            transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 700, color: THEME.muted, letterSpacing: 2.5 }}>
            EXTRA AD BUDGET NEEDED
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 120, fontWeight: 800, color: THEME.green, lineHeight: 1.05, marginTop: 12 }}>
            ₹0
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: THEME.ink, marginTop: 14 }}>
            Purane leads se hi sales badhna shuru 📈
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const chartFrame = frame - splitFrame;
  const chartDur = Math.max(26, durationInFrames - splitFrame - 10);
  const progress = interpolate(chartFrame, [0, chartDur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const salesPath = "M 60 320 Q 260 280 650 56";
  const adPath = "M 60 320 L 650 320";
  const salesStroke = evolvePath(progress, salesPath);
  const adStroke = evolvePath(progress, adPath);
  const badgeIn = spring({ frame: chartFrame - 10, fps, config: { damping: 14, stiffness: 200 } });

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
          <span style={{ color: THEME.blue }}>● Old Leads Closed</span>
          <span style={{ color: THEME.green }}>● Extra Ad Spend (₹0)</span>
        </div>

        <svg width="730" height="370" viewBox="0 0 730 370">
          <line x1="60" y1="336" x2="690" y2="336" stroke="#CBD5E1" strokeWidth="3" />
          <line x1="60" y1="30" x2="60" y2="336" stroke="#CBD5E1" strokeWidth="3" />
          <path d={salesPath} fill="none" stroke={THEME.blue} strokeWidth="9" strokeLinecap="round" {...salesStroke} />
          <path d={adPath} fill="none" stroke={THEME.green} strokeWidth="9" strokeLinecap="round" {...adStroke} />
        </svg>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 700, color: THEME.inkSoft }}>
            Closing takes 4–7 follow-ups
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
              transform: `scale(${badgeIn})`,
            }}
          >
            +35% Extra Closings
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* R03 Scene 09: Blurred Blueprint + Typing FOLLOW → DeveloperBee Outro       */
/* -------------------------------------------------------------------------- */
export const R03Scene09CtaFollow: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroStart = Math.max(55, durationInFrames - 40);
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
            Comment FOLLOW 👇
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
  const barIn = spring({ frame: frame - 12, fps, config: { damping: 18, stiffness: 180 } });

  const keyword = "FOLLOW";
  const typeStart = Math.max(18, outroStart - 36);
  const chars = Math.min(
    keyword.length,
    Math.max(
      0,
      Math.floor(
        interpolate(frame, [typeStart, typeStart + 24], [0, keyword.length + 0.5], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      )
    )
  );
  const postPress = frame >= typeStart + 26 ? 0.92 : 1;

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340, gap: 34 }}>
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
            fontSize: 27,
            fontWeight: 800,
            color: THEME.ink,
            zIndex: 2,
          }}
        >
          5-Step WhatsApp Follow-Up Blueprint
        </div>
      </div>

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
