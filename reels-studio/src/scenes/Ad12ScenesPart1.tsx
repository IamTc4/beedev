import React from "react";
import {
  AbsoluteFill,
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
/* Ad12 Scene 01: Deepfake Director Wireframe Call + Stamp (183 f)            */
/* -------------------------------------------------------------------------- */
export const Ad12Scene01Hook: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const dotPulse = 0.65 + 0.35 * Math.sin(frame * 0.25);

  const stampFrame = Math.round(durationInFrames * 0.48); // ~88
  const statsIn = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 195 } });
  const callIn = spring({ frame: frame - 22, fps, config: { damping: 15, stiffness: 195 } });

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

  const scanY = interpolate((frame % 48) / 48, [0, 1], [12, 92]);

  const headlineStats = [
    { label: "Case Summary", value: "Sky Gold Sub." },
    { label: "Reported Loss", value: "₹10.70 Cr", accent: THEME.red },
    { label: "Method", value: "Deepfake" },
    { label: "Status", value: "Reportedly" },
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
          MIT AI Incident DB · Reportedly
        </span>
      </div>

      {/* Main Card */}
      <div
        style={{
          width: 860,
          height: 565,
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
            gridTemplateColumns: "1.2fr 1.15fr 0.9fr 0.95fr",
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
                  fontSize: 22,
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

        {/* Simulated Deepfake Video Call Card */}
        <div
          style={{
            background: "#F8FAFC",
            border: "1.5px solid #E2E8F0",
            borderRadius: 24,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 22,
            opacity: callIn,
            transform: `translateY(${interpolate(callIn, [0, 1], [16, 0])}px)`,
          }}
        >
          {/* Wireframe Director Face with Animated Scanline */}
          <div style={{ position: "relative", width: 112, height: 112, flexShrink: 0 }}>
            <svg width="112" height="112" viewBox="0 0 112 112">
              <rect x="2" y="2" width="108" height="108" rx="22" fill="#0F172A" stroke={THEME.red} strokeWidth="3" />
              {/* Silhouette */}
              <circle cx="56" cy="43" r="19" fill="none" stroke={THEME.cyan} strokeWidth="2.4" />
              <path d="M24 94 C28 70 84 70 88 94" fill="none" stroke={THEME.cyan} strokeWidth="2.4" />
              {/* Mesh grid */}
              <line x1="42" y1="36" x2="70" y2="36" stroke={THEME.blue} strokeWidth="1.3" opacity="0.8" />
              <line x1="40" y1="45" x2="72" y2="45" stroke={THEME.blue} strokeWidth="1.3" opacity="0.8" />
              <line x1="56" y1="24" x2="56" y2="62" stroke={THEME.blue} strokeWidth="1.3" opacity="0.8" />
              {/* Scanline sweep */}
              <line x1="10" y1={scanY} x2="102" y2={scanY} stroke={THEME.red} strokeWidth="3" opacity="0.9" />
            </svg>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: THEME.ink }}>
                Incoming Director Video / Voice Call
              </span>
              <span
                style={{
                  background: "#FEF2F2",
                  border: "1px solid #FECACA",
                  color: THEME.red,
                  borderRadius: 999,
                  padding: "4px 14px",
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
                borderRadius: 16,
                padding: "14px 18px",
                fontFamily: FONT_SANS,
                fontSize: 21,
                fontWeight: 700,
                color: THEME.ink,
              }}
            >
              &ldquo;Urgent vendor transfer — process it right now.&rdquo;
            </div>
          </div>
        </div>

        {/* Bottom Stamp Row */}
        <div
          style={{
            height: 88,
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
                padding: "11px 24px",
                color: THEME.red,
                fontFamily: FONT_SANS,
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: 0.8,
                transform: `rotate(-2.5deg) scale(${interpolate(stampIn, [0, 1], [1.38, 1])})`,
                opacity: stampIn,
                boxShadow: "0 14px 32px rgba(239, 68, 68, 0.22)",
              }}
            >
              DEEPFAKE IMPERSONATION
            </div>
          ) : (
            <div />
          )}

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 15,
              fontWeight: 700,
              color: THEME.inkSoft,
              textAlign: "right",
            }}
          >
            MIT AI Incident Database · Reportedly
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad12 Scene 02: Why Eyes & Ears Get Fooled (136 f)                          */
/* -------------------------------------------------------------------------- */
export const Ad12Scene02Problem: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const popFrame = Math.round(durationInFrames * 0.56); // ~76
  const leftIn = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 195 } });
  const rightIn = spring({ frame: frame - 16, fps, config: { damping: 16, stiffness: 195 } });
  const badgeIn = spring({ frame: frame - popFrame, fps, config: { damping: 12, stiffness: 220 } });

  const bars = [0.45, 0.85, 0.65, 0.95, 0.55, 0.82, 0.48, 0.78, 0.52];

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
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.orange }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink }}>
          Why Eyes &amp; Ears Get Fooled
        </span>
      </div>

      {/* Main Card */}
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
        <div style={{ width: "100%", display: "flex", gap: 24 }}>
          {/* Left Panel: Voice Clone Waveform */}
          <div
            style={{
              flex: 1,
              background: "#F8FAFC",
              border: "2px solid #CBD5E1",
              borderRadius: 26,
              padding: "24px 22px",
              textAlign: "center",
              transform: `scale(${leftIn})`,
            }}
          >
            <svg width="260" height="120" viewBox="0 0 260 120">
              {bars.map((amp, i) => {
                const h = 24 + amp * 68 * (0.6 + 0.4 * Math.sin(frame * 0.28 + i * 0.9));
                return (
                  <rect
                    key={i}
                    x={22 + i * 25}
                    y={(120 - h) / 2}
                    width="14"
                    height={h}
                    rx="7"
                    fill={i % 2 === 0 ? THEME.blue : THEME.cyan}
                  />
                );
              })}
            </svg>
            <div style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink, marginTop: 10 }}>
              Voice Sounds Real
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 700, color: THEME.inkSoft, marginTop: 4 }}>
              AI Voice Clone · Example
            </div>
          </div>

          {/* Right Panel: Face Scan Ring */}
          <div
            style={{
              flex: 1,
              background: "#F8FAFC",
              border: "2px solid #CBD5E1",
              borderRadius: 26,
              padding: "24px 22px",
              textAlign: "center",
              transform: `scale(${rightIn})`,
            }}
          >
            <svg width="160" height="120" viewBox="0 0 160 120">
              <circle
                cx="80"
                cy="60"
                r="46"
                fill="#FFFFFF"
                stroke={THEME.cyan}
                strokeWidth="3.5"
                strokeDasharray="10 6"
                transform={`rotate(${frame * 2.2} 80 60)`}
              />
              <circle cx="80" cy="48" r="15" fill="none" stroke={THEME.ink} strokeWidth="3.2" />
              <path d="M55 86 C59 68 101 68 105 86" fill="none" stroke={THEME.ink} strokeWidth="3.2" strokeLinecap="round" />
            </svg>
            <div style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink, marginTop: 10 }}>
              Video Looks Real
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 700, color: THEME.inkSoft, marginTop: 4 }}>
              Face Swap Feed · Example
            </div>
          </div>
        </div>

        {/* Bottom Warning Pill */}
        {frame >= popFrame ? (
          <div
            style={{
              background: THEME.redBg,
              border: `3px solid ${THEME.red}`,
              color: THEME.red,
              borderRadius: 999,
              padding: "14px 36px",
              fontFamily: FONT_SANS,
              fontSize: 26,
              fontWeight: 800,
              boxShadow: "0 14px 32px rgba(239, 68, 68, 0.18)",
              transform: `scale(${interpolate(badgeIn, [0, 1], [1.22, 1])})`,
              opacity: badgeIn,
            }}
          >
            Voice &amp; Video Can Be Faked ❌
          </div>
        ) : (
          <div style={{ height: 64 }} />
        )}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad12 Scene 03: Update 1 · Registered Number Callback (139 f)               */
/* -------------------------------------------------------------------------- */
export const Ad12Scene03Fix1: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { enter, opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);
  const leftIn = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 190 } });
  const rightIn = spring({ frame: frame - 20, fps, config: { damping: 15, stiffness: 190 } });

  const wireD = "M 10 30 L 122 30";
  const wireProg = interpolate(frame, [16, 44], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const evo = evolvePath(wireProg, wireD);
  const pulseT = (frame % 32) / 32;
  const pt = getPointAtLength(wireD, pulseT * getLength(wireD));
  const pulseFade = pulseT > 0.84 ? interpolate(pulseT, [0.84, 1], [1, 0]) : 1;

  const chimeFrame = Math.round(durationInFrames * 0.58); // ~81
  const badgePop = spring({ frame: frame - chimeFrame, fps, config: { damping: 12, stiffness: 220 } });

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
          01 · Registered Callback Rule
        </span>
      </div>

      {/* Routing Card */}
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
          gap: 16,
        }}
      >
        {/* Left Card: Incoming Request Paused */}
        <div
          style={{
            flex: 1,
            height: 420,
            background: "#FFF7ED",
            border: `2px solid ${THEME.orange}`,
            borderRadius: 28,
            padding: "24px 22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(leftIn, [0, 1], [-22, 0])}px)`,
            opacity: leftIn,
          }}
        >
          <span
            style={{
              alignSelf: "flex-start",
              background: THEME.orange,
              color: "#FFFFFF",
              borderRadius: 999,
              padding: "6px 16px",
              fontFamily: FONT_SANS,
              fontSize: 15,
              fontWeight: 800,
            }}
          >
            PAUSED
          </span>

          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: THEME.ink }}>
              Incoming Video / Voice Request
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 700, color: THEME.inkSoft, marginTop: 10 }}>
              Payout or bank detail change request held automatically
            </div>
          </div>

          <div
            style={{
              background: "#FFFFFF",
              border: "1.5px solid #FED7AA",
              borderRadius: 16,
              padding: "12px 16px",
              fontFamily: FONT_SANS,
              fontSize: 16,
              fontWeight: 800,
              color: THEME.orange,
              textAlign: "center",
            }}
          >
            Do Not Act On Call Alone
          </div>
        </div>

        {/* Center Animated SVG Arrow */}
        <svg width="132" height="60" viewBox="0 0 132 60" style={{ flexShrink: 0 }}>
          <path d={wireD} stroke="#E2E8F0" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path
            d={wireD}
            stroke={THEME.blue}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={evo.strokeDasharray}
            strokeDashoffset={evo.strokeDashoffset}
          />
          <polygon points="116,20 130,30 116,40" fill={THEME.blue} opacity={wireProg} />
          {wireProg > 0.3 && pt && (
            <circle cx={pt.x} cy={pt.y} r="6.5" fill={THEME.cyan} opacity={pulseFade} />
          )}
        </svg>

        {/* Right Card: Registered Number Callback */}
        <div
          style={{
            flex: 1.12,
            height: 420,
            background: "linear-gradient(160deg, #EFF6FF 0%, #FFFFFF 60%, #F0FDF4 100%)",
            border: `3.5px solid ${THEME.blue}`,
            borderRadius: 28,
            padding: "24px 24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 18px 40px rgba(37, 99, 235, 0.16)",
            transform: `translateX(${interpolate(rightIn, [0, 1], [22, 0])}px)`,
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
              CALLBACK ✓
            </span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 700, color: THEME.inkSoft }}>
              Example
            </span>
          </div>

          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: THEME.ink }}>
              Registered Number Callback
            </div>
            <div
              style={{
                marginTop: 14,
                background: "#FFFFFF",
                border: "1.5px solid #DBEAFE",
                borderRadius: 16,
                padding: "14px 16px",
                fontFamily: FONT_SANS,
                fontSize: 17,
                fontWeight: 800,
                color: THEME.navy,
              }}
            >
              📞 Saved Official Directory
              <div style={{ fontSize: 15, fontWeight: 700, color: THEME.inkSoft, marginTop: 4 }}>
                Pre-registered partner line · Example
              </div>
            </div>
          </div>

          <div
            style={{
              background: THEME.greenBg,
              border: `2px solid ${THEME.green}`,
              borderRadius: 999,
              padding: "10px 18px",
              fontFamily: FONT_SANS,
              fontSize: 18,
              fontWeight: 800,
              color: THEME.green,
              textAlign: "center",
              transform: `scale(${frame >= chimeFrame ? badgePop : 0.9})`,
              opacity: frame >= chimeFrame ? badgePop : 0.45,
            }}
          >
            Verified Human ✓
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
