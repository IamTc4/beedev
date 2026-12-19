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
/* Ad11 Scene 01: Business Today Hook · Fake Director DP Stamp (383 f)        */
/* -------------------------------------------------------------------------- */
export const Ad11Scene01Hook: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const dotPulse = 0.65 + 0.35 * Math.sin(frame * 0.25);

  const stampFrame = Math.round(durationInFrames * 0.45); // ~172
  const statsIn = spring({ frame: frame - 6, fps, config: { damping: 16, stiffness: 190 } });
  const msgIn = spring({ frame: frame - 42, fps, config: { damping: 15, stiffness: 195 } });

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

  const headlineStats = [
    { label: "Case", value: "Mumbai Firm" },
    { label: "Reported Loss", value: "₹10.4 Crore", accent: THEME.red },
    { label: "Transfers", value: "63 Txns" },
    { label: "Window", value: "12 Din" },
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
      {/* Top Source Pill */}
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
          marginBottom: 20,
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
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          Business Today · Jun 18, 2026
        </span>
      </div>

      {/* Main Headline + Fake WhatsApp Card */}
      <div
        style={{
          width: 860,
          height: 570,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          boxShadow: "0 28px 66px rgba(20, 33, 87, 0.12)",
          position: "relative",
          overflow: "hidden",
          padding: "26px 32px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transform: `translate(${shakeOffset}px, ${shakeOffset * 0.5}px)`,
        }}
      >
        {/* Headline Case Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1.25fr 0.9fr 0.75fr",
            gap: 12,
            opacity: statsIn,
            transform: `translateY(${interpolate(statsIn, [0, 1], [14, 0])}px)`,
          }}
        >
          {headlineStats.map((st) => (
            <div
              key={st.label}
              style={{
                background: st.accent ? THEME.redBg : "#F8FAFC",
                border: `1.5px solid ${st.accent ? "#FECACA" : "#E2E8F0"}`,
                borderRadius: 18,
                padding: "14px 16px",
              }}
            >
              <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 700, color: THEME.inkSoft }}>
                {st.label}
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 23,
                  fontWeight: 800,
                  color: st.accent ?? THEME.ink,
                  marginTop: 4,
                }}
              >
                {st.value}
              </div>
            </div>
          ))}
        </div>

        {/* Fake WhatsApp Message Mockup */}
        <div
          style={{
            background: "#F8FAFC",
            border: "1.5px solid #E2E8F0",
            borderRadius: 24,
            padding: "20px 24px",
            opacity: msgIn,
            transform: `translateY(${interpolate(msgIn, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {/* Unknown number with Director photo silhouette */}
              <svg width="46" height="46" viewBox="0 0 46 46">
                <circle cx="23" cy="23" r="22" fill="#E2E8F0" stroke={THEME.red} strokeWidth="2.5" />
                <circle cx="23" cy="17" r="7" fill={THEME.inkSoft} />
                <path d="M10 37 C12 29 34 29 36 37" fill={THEME.inkSoft} />
              </svg>
              <div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 19, fontWeight: 800, color: THEME.ink }}>
                  +91 98XXX XXXXX (Director DP)
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 700, color: THEME.red }}>
                  Unknown Number · Police Report Summary
                </div>
              </div>
            </div>
            <span
              style={{
                background: "#FEF2F2",
                border: "1px solid #FECACA",
                color: THEME.red,
                borderRadius: 999,
                padding: "5px 14px",
                fontFamily: FONT_SANS,
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              Example Mockup
            </span>
          </div>

          <div
            style={{
              background: "#FFFFFF",
              border: "1.5px solid #CBD5E1",
              borderRadius: "6px 20px 20px 20px",
              padding: "16px 22px",
              fontFamily: FONT_SANS,
              fontSize: 22,
              fontWeight: 700,
              color: THEME.ink,
              boxShadow: "0 8px 20px rgba(20, 33, 87, 0.05)",
            }}
          >
            &ldquo;Save this new personal number — urgent transfer required today.&rdquo;
          </div>
        </div>

        {/* Bottom Row reserving clean space for Impact Stamp */}
        <div
          style={{
            height: 92,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {frame >= stampFrame ? (
            <div
              style={{
                background: THEME.redBg,
                border: `4px solid ${THEME.red}`,
                borderRadius: 18,
                padding: "12px 26px",
                color: THEME.red,
                fontFamily: FONT_SANS,
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: 1,
                transform: `rotate(-3deg) scale(${interpolate(stampIn, [0, 1], [1.4, 1])})`,
                opacity: stampIn,
                boxShadow: "0 14px 32px rgba(239, 68, 68, 0.22)",
              }}
            >
              FAKE DIRECTOR DP
            </div>
          ) : (
            <div />
          )}

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 16,
              fontWeight: 700,
              color: THEME.inkSoft,
              textAlign: "right",
            }}
          >
            Source: Business Today · Jun 18, 2026
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad11 Scene 02: Timeline Arrow -> Verified Too Late (117 f)                 */
/* -------------------------------------------------------------------------- */
export const Ad11Scene02Problem: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const popFrame = Math.round(durationInFrames * 0.56); // ~66

  const nodes = [
    { title: "Unknown WhatsApp", sub: "Director DP mimic", color: THEME.orange, delay: 4 },
    { title: "63 Transfers Sent", sub: "12 din · ₹10.4 Cr", color: THEME.red, delay: 16 },
    { title: "Verified Director", sub: "Official check", color: THEME.ink, delay: 28 },
  ];

  const wireD = "M 175 110 L 405 110";
  const wireD2 = "M 455 110 L 685 110";
  const wireProg1 = interpolate(frame, [10, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const wireProg2 = interpolate(frame, [26, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const evo1 = evolvePath(wireProg1, wireD);
  const evo2 = evolvePath(wireProg2, wireD2);

  const pulseT = (frame % 36) / 36;
  const pt1 = getPointAtLength(wireD, pulseT * getLength(wireD));
  const pulseFade = pulseT > 0.84 ? interpolate(pulseT, [0.84, 1], [1, 0]) : 1;

  const badgeIn = spring({
    frame: frame - popFrame,
    fps,
    config: { damping: 12, stiffness: 220 },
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
          opacity: enter,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.red }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          No Official Verification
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
          padding: "30px 34px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ width: "100%", position: "relative" }}>
          <svg width="792" height="230" viewBox="0 0 792 230">
            <path d={wireD} stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d={wireD2} stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" fill="none" />

            <path
              d={wireD}
              stroke={THEME.orange}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={evo1.strokeDasharray}
              strokeDashoffset={evo1.strokeDashoffset}
            />
            <path
              d={wireD2}
              stroke={THEME.red}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={evo2.strokeDasharray}
              strokeDashoffset={evo2.strokeDashoffset}
            />

            {wireProg1 > 0.3 && pt1 && (
              <circle cx={pt1.x} cy={pt1.y} r="7" fill={THEME.red} opacity={pulseFade} />
            )}
          </svg>

          {/* 3 Nodes Overlaid Cleanly */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 8px",
            }}
          >
            {nodes.map((n, idx) => {
              const nIn = spring({ frame: frame - n.delay, fps, config: { damping: 15, stiffness: 200 } });
              return (
                <div
                  key={n.title}
                  style={{
                    width: 230,
                    background: "#F8FAFC",
                    border: `2.5px solid ${n.color}`,
                    borderRadius: 24,
                    padding: "20px 16px",
                    textAlign: "center",
                    boxShadow: "0 14px 28px rgba(20, 33, 87, 0.08)",
                    transform: `scale(${nIn})`,
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 42,
                      height: 42,
                      borderRadius: 21,
                      background: n.color,
                      color: "#FFFFFF",
                      fontFamily: FONT_SANS,
                      fontSize: 20,
                      fontWeight: 800,
                      marginBottom: 10,
                    }}
                  >
                    {idx + 1}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: THEME.ink }}>
                    {n.title}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 700, color: THEME.inkSoft, marginTop: 4 }}>
                    {n.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Verdict Badge */}
        {frame >= popFrame ? (
          <div
            style={{
              background: THEME.redBg,
              border: `3px solid ${THEME.red}`,
              color: THEME.red,
              borderRadius: 999,
              padding: "16px 38px",
              fontFamily: FONT_SANS,
              fontSize: 28,
              fontWeight: 800,
              boxShadow: "0 14px 32px rgba(239, 68, 68, 0.18)",
              transform: `scale(${interpolate(badgeIn, [0, 1], [1.22, 1])})`,
              opacity: badgeIn,
            }}
          >
            Too Late ❌ · Funds Already Sent
          </div>
        ) : (
          <div style={{ height: 68 }} />
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad11 Scene 03: Update 1 · Approval Flow Gate vs WhatsApp Chat (189 f)      */
/* -------------------------------------------------------------------------- */
export const Ad11Scene03Fix1: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const leftIn = spring({ frame: frame - 6, fps, config: { damping: 16, stiffness: 185 } });
  const rightIn = spring({ frame: frame - 24, fps, config: { damping: 15, stiffness: 185 } });

  const strikeProg = interpolate(frame, [42, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const chimeFrame = Math.round(durationInFrames * 0.58); // ~110
  const checkPop = spring({ frame: frame - chimeFrame, fps, config: { damping: 12, stiffness: 220 } });

  const strikeD = "M 18 18 L 282 232";
  const strikeD2 = "M 282 18 L 18 232";
  const evoS1 = evolvePath(strikeProg, strikeD);
  const evoS2 = evolvePath(Math.max(0, strikeProg - 0.15) / 0.85, strikeD2);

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
          opacity: enter,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.blue }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          01 · Approval Flow Gate
        </span>
      </div>

      {/* Main Comparison Card */}
      <div
        style={{
          width: 860,
          height: 520,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          padding: "32px 34px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        {/* Left Card: Blocked WhatsApp Instruction */}
        <div
          style={{
            flex: 1,
            height: 430,
            background: THEME.redBg,
            border: "2.5px solid #FECACA",
            borderRadius: 28,
            padding: "26px 24px",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(leftIn, [0, 1], [-24, 0])}px)`,
            opacity: leftIn,
          }}
        >
          <span
            style={{
              alignSelf: "flex-start",
              background: THEME.red,
              color: "#FFFFFF",
              borderRadius: 999,
              padding: "6px 16px",
              fontFamily: FONT_SANS,
              fontSize: 15,
              fontWeight: 800,
            }}
          >
            BLOCKED
          </span>

          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: THEME.ink }}>
              WhatsApp Chat
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 700, color: THEME.inkSoft, marginTop: 8 }}>
              Payment Instruction
            </div>
            <div
              style={{
                marginTop: 18,
                background: "#FFFFFF",
                border: "1.5px solid #FECACA",
                borderRadius: 16,
                padding: "12px 14px",
                fontFamily: FONT_SANS,
                fontSize: 16,
                fontWeight: 700,
                color: THEME.muted,
              }}
            >
              &ldquo;Send ₹X to this A/C&rdquo;
            </div>
          </div>

          <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 800, color: THEME.red, textAlign: "center" }}>
            Not Accepted Alone
          </div>

          {/* Animated SVG Cross-out Overlay */}
          <svg
            width="300"
            height="250"
            viewBox="0 0 300 250"
            style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", pointerEvents: "none" }}
          >
            <path
              d={strikeD}
              stroke={THEME.red}
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={evoS1.strokeDasharray}
              strokeDashoffset={evoS1.strokeDashoffset}
              opacity="0.72"
            />
            <path
              d={strikeD2}
              stroke={THEME.red}
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={evoS2.strokeDasharray}
              strokeDashoffset={evoS2.strokeDashoffset}
              opacity="0.72"
            />
          </svg>
        </div>

        {/* Center Arrow */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 56,
          }}
        >
          <svg width="48" height="48" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="22" fill="#EFF6FF" stroke={THEME.blue} strokeWidth="2.5" />
            <path
              d="M15 24 H31 M25 18 L32 24 L25 30"
              stroke={THEME.blue}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>

        {/* Right Card: Official Payment Approval Flow */}
        <div
          style={{
            flex: 1.1,
            height: 430,
            background: "linear-gradient(160deg, #EFF6FF 0%, #FFFFFF 60%, #F0FDF4 100%)",
            border: `3.5px solid ${THEME.blue}`,
            borderRadius: 28,
            padding: "26px 26px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 18px 40px rgba(37, 99, 235, 0.16)",
            transform: `translateX(${interpolate(rightIn, [0, 1], [24, 0])}px)`,
            opacity: rightIn,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                background: THEME.blue,
                color: "#FFFFFF",
                borderRadius: 999,
                padding: "6px 16px",
                fontFamily: FONT_SANS,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              APPROVAL FLOW ✓
            </span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 700, color: THEME.inkSoft }}>
              Example
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { step: "1. Invoice & Party Request", color: THEME.ink },
              { step: "2. Owner 1-Tap Gate", color: THEME.blue },
              { step: "3. Verified Release", color: THEME.green },
            ].map((row, idx) => {
              const rIn = spring({ frame: frame - (38 + idx * 14), fps, config: { damping: 15, stiffness: 200 } });
              return (
                <div
                  key={row.step}
                  style={{
                    background: "#FFFFFF",
                    border: "1.5px solid #DBEAFE",
                    borderRadius: 14,
                    padding: "12px 16px",
                    fontFamily: FONT_SANS,
                    fontSize: 18,
                    fontWeight: 800,
                    color: row.color,
                    transform: `translateY(${interpolate(rIn, [0, 1], [10, 0])}px)`,
                    opacity: rIn,
                  }}
                >
                  ✓ {row.step}
                </div>
              );
            })}
          </div>

          <div
            style={{
              background: THEME.greenBg,
              border: `2px solid ${THEME.green}`,
              borderRadius: 999,
              padding: "10px 18px",
              fontFamily: FONT_SANS,
              fontSize: 17,
              fontWeight: 800,
              color: THEME.green,
              textAlign: "center",
              transform: `scale(${frame >= chimeFrame ? checkPop : 0.9})`,
              opacity: frame >= chimeFrame ? checkPop : 0.5,
            }}
          >
            Official Route Only ✓
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
