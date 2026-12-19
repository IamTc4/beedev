import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { evolvePath } from "@remotion/paths";
import { BeeMark, DeveloperBeeLockup } from "../components/BrandMark";
import { PhoneFrame } from "../components/PhoneFrame";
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
/* R02 Scene 05: Card 1 — Official WhatsApp Business Line                     */
/* -------------------------------------------------------------------------- */
export const R02Scene05OfficialWA: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
  const badgeIn = spring({ frame: frame - 14, fps, config: { damping: 13, stiffness: 200 } });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <PillBadge label="01 · Official WhatsApp Line" dotColor={THEME.green} />

      <div
        style={{
          width: 780,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          padding: "50px 46px",
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          textAlign: "center",
          transform: `translateY(${interpolate(cardIn, [0, 1], [36, 0])}px) scale(${interpolate(
            cardIn,
            [0, 1],
            [0.95, 1]
          )})`,
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: 32,
            background: "#DCFCE7",
            border: "2.5px solid #86EFAC",
            margin: "0 auto 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="58" height="58" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3L19 6V11.5C19 16.2 15.9 20.1 12 21.5C8.1 20.1 5 16.2 5 11.5V6L12 3Z"
              fill="#16A34A"
              fillOpacity="0.18"
              stroke="#16A34A"
              strokeWidth="2.2"
            />
            <path d="M9 12.2L11.2 14.4L15.4 9.8" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>

        <div style={{ fontFamily: FONT_SANS, fontSize: 44, fontWeight: 800, color: THEME.ink }}>
          Official Business Line
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 600, color: THEME.inkSoft, marginTop: 12 }}>
          No personal SIM chaos · No number block tension
        </div>

        <div
          style={{
            marginTop: 30,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            background: THEME.greenBg,
            border: `2px solid ${THEME.green}`,
            color: THEME.green,
            fontFamily: FONT_SANS,
            fontSize: 26,
            fontWeight: 800,
            padding: "12px 32px",
            borderRadius: 999,
            transform: `scale(${badgeIn})`,
          }}
        >
          ✓ Meta Verified · 100% Safe
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* R02 Scene 06: Card 2 — Smart Hinglish / Hindi / English Assistant          */
/* -------------------------------------------------------------------------- */
export const R02Scene06HinglishAI: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneIn = spring({ frame, fps, config: { damping: 18, stiffness: 165 } });
  const r1 = spring({ frame: frame - 10, fps, config: { damping: 18, stiffness: 190 } });
  const r2 = spring({ frame: frame - 26, fps, config: { damping: 18, stiffness: 190 } });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <PillBadge label="02 · Smart Hinglish Assistant" dotColor={THEME.blue} />

      <PhoneFrame
        width={470}
        height={670}
        transform={`translateY(${interpolate(phoneIn, [0, 1], [44, 0])}px)`}
      >
        <div style={{ padding: "22px 20px", display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 4 }}>
            {["Hinglish", "Hindi", "English"].map((lang) => (
              <span
                key={lang}
                style={{
                  background: "#EFF6FF",
                  color: THEME.blue,
                  fontFamily: FONT_SANS,
                  fontSize: 15,
                  fontWeight: 800,
                  padding: "6px 14px",
                  borderRadius: 999,
                }}
              >
                {lang}
              </span>
            ))}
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
              opacity: r1,
            }}
          >
            “Bhaiya 500 pieces ka wholesale rate aur delivery time batana?”
          </div>

          <div
            style={{
              background: "#ECFDF5",
              border: "1.5px solid #86EFAC",
              borderRadius: 18,
              padding: "16px 18px",
              fontFamily: FONT_SANS,
              fontSize: 18,
              fontWeight: 700,
              color: "#065F46",
              opacity: r2,
              transform: `translateY(${interpolate(r2, [0, 1], [16, 0])}px)`,
            }}
          >
            Namaste Sir! 500 pcs ka rate ₹420/unit hai aur delivery 3 din mein mil jayegi. Call slot book karein? 😊
          </div>

          <div
            style={{
              marginTop: 10,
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
            <span>Reply Tone</span>
            <span style={{ color: "#5FF7FF" }}>Natural Human</span>
          </div>
        </div>
      </PhoneFrame>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* R02 Scene 07: Card 3 — Auto Sheet Sync (Name, Number, Requirement)         */
/* -------------------------------------------------------------------------- */
export const R02Scene07AutoSheet: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
  const rows = [
    { name: "Rohan Mehta", phone: "+91 98••• 412", need: "500 Units · Mumbai", status: "SAVED ✓" },
    { name: "Priya Nair", phone: "+91 97••• 889", need: "Clinic Demo · 4 PM", status: "SAVED ✓" },
    { name: "Vikram Patel", phone: "+91 99••• 204", need: "B2B Deal · ₹3.2L", status: "SAVED ✓" },
  ];

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <PillBadge label="03 · Auto Sheet Sync" dotColor={THEME.cyan} />

      <div
        style={{
          width: 820,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 34,
          padding: "34px 36px",
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          transform: `translateY(${interpolate(cardIn, [0, 1], [35, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 18,
          }}
        >
          <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
            Live Customer Sheet
          </span>
          <span
            style={{
              background: "#ECFEFF",
              color: THEME.cyan,
              fontFamily: FONT_SANS,
              fontSize: 18,
              fontWeight: 800,
              padding: "6px 16px",
              borderRadius: 999,
            }}
          >
            0 Copy-Paste
          </span>
        </div>

        {rows.map((r, idx) => {
          const rowIn = spring({ frame: frame - (8 + idx * 10), fps, config: { damping: 18, stiffness: 190 } });
          return (
            <div
              key={r.name}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "18px 20px",
                marginTop: 12,
                borderRadius: 20,
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                opacity: rowIn,
                transform: `translateX(${interpolate(rowIn, [0, 1], [24, 0])}px)`,
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink }}>
                  {r.name} <span style={{ fontWeight: 600, color: THEME.muted, fontSize: 19 }}>· {r.phone}</span>
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 19, fontWeight: 600, color: THEME.inkSoft, marginTop: 4 }}>
                  {r.need}
                </div>
              </div>
              <span
                style={{
                  background: THEME.greenBg,
                  color: THEME.green,
                  border: "1.5px solid #86EFAC",
                  fontFamily: FONT_SANS,
                  fontSize: 18,
                  fontWeight: 800,
                  padding: "8px 16px",
                  borderRadius: 999,
                }}
              >
                {r.status}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* R02 Scene 08: Card 4 — Low Running Cost (~₹4,500/mo, No Per-Seat Fees)     */
/* -------------------------------------------------------------------------- */
export const R02Scene08LowCost: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
  const barFill = interpolate(frame, [10, Math.max(28, durationInFrames - 18)], [65, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
      <PillBadge label="04 · Low Running Cost" dotColor={THEME.orange} />

      <div
        style={{
          width: 790,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          padding: "46px 48px",
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          textAlign: "center",
          transform: `scale(${interpolate(cardIn, [0, 1], [0.94, 1])})`,
        }}
      >
        <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 700, color: THEME.muted, letterSpacing: 2 }}>
          NO HEAVY PER-SEAT FEES
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 96, fontWeight: 800, color: THEME.green, lineHeight: 1.08, marginTop: 12 }}>
          ~₹4,500<span style={{ fontSize: 36, color: THEME.inkSoft }}>/mo</span>
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 700, color: THEME.ink, marginTop: 10 }}>
          Poore mahine ka total running kharch
        </div>

        <div style={{ width: "100%", height: 20, borderRadius: 999, background: "#FEE2E2", marginTop: 34, overflow: "hidden" }}>
          <div
            style={{
              width: `${barFill}%`,
              height: "100%",
              borderRadius: 999,
              background: THEME.green,
            }}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontFamily: FONT_SANS, fontSize: 19, fontWeight: 700 }}>
          <span style={{ color: THEME.green }}>10% Cost Only</span>
          <span style={{ color: THEME.muted }}>vs ₹45,000/mo Staff</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* R02 Scene 09: Simple Result — ₹45k vs ₹4.5k Receipt + Savings Chart        */
/* -------------------------------------------------------------------------- */
export const R02Scene09ResultGraph: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const splitFrame = Math.floor(durationInFrames * 0.36);
  const showChart = frame >= splitFrame;

  if (!showChart) {
    const pop = spring({ frame, fps, config: { damping: 18, stiffness: 180 } });
    return (
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
        <div
          style={{
            width: 760,
            background: THEME.card,
            border: "1.5px solid #E2E8F0",
            borderRadius: 34,
            padding: "42px 44px",
            boxShadow: "0 24px 60px rgba(20, 33, 87, 0.12)",
            transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 700, color: THEME.muted, letterSpacing: 2.5, textAlign: "center" }}>
            MONTHLY COMPARISON
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 0", borderBottom: "1.5px dashed #E2E8F0", marginTop: 12 }}>
            <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 700, color: THEME.muted }}>2 Night Staff</span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 800, color: THEME.red, textDecoration: "line-through" }}>₹45,000/mo</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 26 }}>
            <span style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 800, color: THEME.ink }}>Smart Assistant</span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 52, fontWeight: 800, color: THEME.green }}>~₹4,500/mo</span>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const chartFrame = frame - splitFrame;
  const chartDur = Math.max(28, durationInFrames - splitFrame - 10);
  const progress = interpolate(chartFrame, [0, chartDur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const chatsPath = "M 60 320 Q 260 280 650 56";
  const costPath = "M 60 320 L 420 320 Q 560 318 650 296";
  const chatsStroke = evolvePath(progress, chatsPath);
  const costStroke = evolvePath(progress, costPath);
  const badgeIn = spring({ frame: chartFrame - 12, fps, config: { damping: 14, stiffness: 200 } });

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
          <span style={{ color: THEME.blue }}>● Enquiries Handled</span>
          <span style={{ color: THEME.green }}>● Monthly Cost (~₹4.5k)</span>
        </div>

        <svg width="730" height="370" viewBox="0 0 730 370">
          <line x1="60" y1="336" x2="690" y2="336" stroke="#CBD5E1" strokeWidth="3" />
          <line x1="60" y1="30" x2="60" y2="336" stroke="#CBD5E1" strokeWidth="3" />
          <path d={chatsPath} fill="none" stroke={THEME.blue} strokeWidth="9" strokeLinecap="round" {...chatsStroke} />
          <path d={costPath} fill="none" stroke={THEME.green} strokeWidth="9" strokeLinecap="round" {...costStroke} />
        </svg>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 700, color: THEME.inkSoft }}>
            10% of junior staff salary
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
            90% Saved Every Month
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* R02 Scene 10: Blurred Stack Sheet + Typing STACK → DeveloperBee Outro      */
/* -------------------------------------------------------------------------- */
export const R02Scene10CtaStack: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroStart = Math.max(55, durationInFrames - 42);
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
            Comment STACK 👇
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

  const keyword = "STACK";
  const typeStart = Math.max(20, outroStart - 36);
  const chars = Math.min(
    keyword.length,
    Math.max(
      0,
      Math.floor(
        interpolate(frame, [typeStart, typeStart + 22], [0, keyword.length + 0.5], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      )
    )
  );
  const postPress = frame >= typeStart + 25 ? 0.92 : 1;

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
          Zero-Overhead WhatsApp Stack Sheet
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
