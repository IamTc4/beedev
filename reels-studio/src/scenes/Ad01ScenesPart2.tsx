import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BeeMark, DeveloperBeeLockup } from "../components/BrandMark";
import { FONT_SANS, THEME } from "../theme";

type SceneProps = {
  durationInFrames: number;
};

/** Subtle spring entrance + 5-frame exit fade/scale to keep scene cuts crisp while locked to <Series>. */
const useSceneEnvelope = (frame: number, durationInFrames: number, fps: number, skipExit = false) => {
  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 180 },
  });
  const exitStart = Math.max(10, durationInFrames - 5);
  const exit = skipExit
    ? 1
    : interpolate(frame, [exitStart, durationInFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const opacity = Math.min(interpolate(enter, [0, 0.45], [0, 1], { extrapolateRight: "clamp" }), exit);
  const scale = interpolate(enter, [0, 1], [0.95, 1]) * interpolate(exit, [0, 1], [0.985, 1]);
  return { enter, opacity, scale };
};

/* -------------------------------------------------------------------------- */
/* Ad01 Scene 04: 2D Turbo Speedometer + Fast Draft Conveyor (57 frames)      */
/* -------------------------------------------------------------------------- */
export const Ad01Scene04Fix2: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);

  // Snappy needle whip from -85deg to +68deg by ~f 26
  const needleSpring = spring({
    frame: frame - 2,
    fps,
    config: { damping: 11, stiffness: 210 },
  });
  const needleDeg = interpolate(needleSpring, [0, 1], [-85, 68]);

  // 2D horizontal speed streaks zooming behind gauge
  const streaks = [
    { y: 54, w: 96, speed: 24, delay: 0 },
    { y: 96, w: 132, speed: 30, delay: 5 },
    { y: 142, w: 84, speed: 22, delay: 11 },
  ];

  // 3 conveyor pills zipping into Ready checkmark by f 32
  const tasks = ["Example · Draft", "Example · Summary", "Example · Note"];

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
        <div style={{ width: 12, height: 12, borderRadius: 6, background: THEME.cyan }} />
        <span style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: THEME.ink }}>
          02 · Zero Friction · Full Speed
        </span>
      </div>

      {/* Main Card */}
      <div
        style={{
          width: 820,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 36,
          padding: "34px 42px 36px",
          boxShadow: "0 26px 64px rgba(20, 33, 87, 0.11)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* 2D Speedometer Gauge + Zooming Wind Streaks */}
        <div style={{ position: "relative", width: 520, height: 228, display: "flex", justifyContent: "center" }}>
          <svg width="520" height="228" viewBox="0 0 520 228">
            {/* Speed wind streaks behind gauge */}
            {streaks.map((s, i) => {
              const xPos = ((frame * s.speed + s.delay * 40) % 620) - 120;
              return (
                <rect
                  key={i}
                  x={xPos}
                  y={s.y}
                  width={s.w}
                  height="6"
                  rx="3"
                  fill="#BAE6FD"
                  opacity="0.65"
                />
              );
            })}

            {/* 3 Colored Gauge Segments: Light Blue -> Cyan -> Green */}
            <path
              d="M 100 195 A 160 160 0 0 1 180 56"
              fill="none"
              stroke="#93C5FD"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <path
              d="M 192 50 A 160 160 0 0 1 328 50"
              fill="none"
              stroke={THEME.cyan}
              strokeWidth="24"
              strokeLinecap="round"
            />
            <path
              d="M 340 56 A 160 160 0 0 1 420 195"
              fill="none"
              stroke={THEME.green}
              strokeWidth="24"
              strokeLinecap="round"
            />

            {/* Tick Marks */}
            {[-75, -45, -15, 15, 45, 75].map((deg) => (
              <g key={deg} transform={`translate(260, 195) rotate(${deg})`}>
                <line x1="0" y1="-130" x2="0" y2="-116" stroke={THEME.muted} strokeWidth="3.5" strokeLinecap="round" />
              </g>
            ))}

            {/* Rotating Needle */}
            <g transform={`translate(260, 195) rotate(${needleDeg})`}>
              <polygon points="-8,0 0,-132 8,0" fill={THEME.ink} />
              <circle cx="0" cy="0" r="18" fill={THEME.blue} />
              <circle cx="0" cy="0" r="7" fill="#FFFFFF" />
            </g>
          </svg>
        </div>

        <div style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 800, color: THEME.ink, marginTop: 4 }}>
          Full Work Speed ⚡
        </div>

        {/* Fast Draft Conveyor Track */}
        <div
          style={{
            marginTop: 22,
            width: "100%",
            background: "#F8FAFC",
            border: "1.5px solid #CBD5E1",
            borderRadius: 24,
            padding: "18px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", gap: 10, flexWrap: "nowrap", alignItems: "center" }}>
            {tasks.map((label, idx) => {
              const pillSpring = spring({
                frame: frame - (4 + idx * 5),
                fps,
                config: { damping: 14, stiffness: 220 },
              });
              return (
                <div
                  key={label}
                  style={{
                    background: "#FFFFFF",
                    border: "1.5px solid #CBD5E1",
                    borderRadius: 14,
                    padding: "10px 14px",
                    fontFamily: FONT_SANS,
                    fontSize: 16,
                    fontWeight: 800,
                    color: THEME.ink,
                    transform: `translateX(${interpolate(pillSpring, [0, 1], [-26, 0])}px) scale(${pillSpring})`,
                    opacity: pillSpring,
                    whiteSpace: "nowrap",
                  }}
                >
                  {label}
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
              whiteSpace: "nowrap",
              transform: `scale(${spring({ frame: frame - 16, fps, config: { damping: 12, stiffness: 220 } })})`,
            }}
          >
            ✓ Ready in Seconds
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad01 Scene 05: 2D Perimeter Vault Dome & Shield Deflection (108 frames)    */
/* -------------------------------------------------------------------------- */
export const Ad01Scene05Fix3: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);

  const outerRot = frame * 1.1;
  const innerRot = -frame * 1.6;

  // Padlock shackle springs down and locks shut at f 16-32
  const lockClose = spring({
    frame: frame - 16,
    fps,
    config: { damping: 14, stiffness: 200 },
  });
  const shackleY = interpolate(lockClose, [0, 1], [-10, 0]);
  const lockCheck = spring({
    frame: frame - 28,
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  // Outbound packet shoots f 36-58, hits shield boundary x=492 at f 59 (pop SFX), rebounds f 59-82
  const packetVisible = frame >= 36 && frame <= 86;
  const packetX =
    frame <= 59
      ? interpolate(frame, [36, 59], [360, 492], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.quad),
        })
      : interpolate(frame, [59, 82], [492, 345], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.quad),
        });
  const packetY =
    frame <= 59
      ? 240
      : interpolate(frame, [59, 70, 82], [240, 210, 240], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Shield impact ripple + BLOCKED badge at f 59
  const impactProg = interpolate(frame, [59, 79], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blockedPop = spring({
    frame: frame - 59,
    fps,
    config: { damping: 12, stiffness: 230 },
  });

  // 3 floating micro-docs orbiting safely inside vault
  const orbitDocs = [
    { label: "Example · Invoice", angleOffset: 0 },
    { label: "Example · PAN", angleOffset: 2.1 },
    { label: "Example · File", angleOffset: 4.2 },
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
          03 · Company Account Control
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
          position: "relative",
          overflow: "hidden",
        }}
      >
        <svg width="860" height="520" viewBox="0 0 860 520" style={{ position: "absolute", inset: 0 }}>
          {/* Two Counter-Rotating Blueprint Rings at (330, 240) */}
          <g transform={`translate(330, 240) rotate(${outerRot})`}>
            <circle
              cx="0"
              cy="0"
              r="162"
              fill="#EFF6FF"
              fillOpacity="0.45"
              stroke={THEME.blue}
              strokeWidth="4"
              strokeDasharray="18 12"
            />
          </g>
          <g transform={`translate(330, 240) rotate(${innerRot})`}>
            <circle
              cx="0"
              cy="0"
              r="132"
              fill="none"
              stroke={THEME.cyan}
              strokeWidth="2.5"
              strokeDasharray="10 10"
            />
          </g>

          {/* Inner White Vault Circle */}
          <circle cx="330" cy="240" r="98" fill="#FFFFFF" stroke={THEME.ink} strokeWidth="3.5" />

          {/* Animated 2D Vector Padlock inside Vault */}
          <g transform="translate(330, 232)">
            {/* Shackle */}
            <path
              d="M -18 -6 V -22 A 18 18 0 0 1 18 -22 V -6"
              fill="none"
              stroke={THEME.blue}
              strokeWidth="6.5"
              strokeLinecap="round"
              transform={`translate(0, ${shackleY})`}
            />
            {/* Lock Body */}
            <rect x="-26" y="-8" width="52" height="42" rx="10" fill={THEME.ink} />
            <circle cx="0" cy="11" r="5" fill="#FFFFFF" />
            <rect x="-2" y="13" width="4" height="9" rx="2" fill="#FFFFFF" />
          </g>

          {/* Small Green Lock Sparkle */}
          {frame >= 28 && (
            <g transform={`translate(378, 202) scale(${lockCheck})`}>
              <circle cx="0" cy="0" r="14" fill={THEME.green} />
              <path
                d="M -5 0 L -1 4 L 6 -4"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* 3 Floating Micro-Doc Badges Orbiting Safely Inside */}
          {orbitDocs.map((doc, idx) => {
            const ang = frame * 0.025 + doc.angleOffset;
            const dx = 330 + Math.cos(ang) * 116;
            const dy = 240 + Math.sin(ang) * 116;
            return (
              <g key={doc.label} transform={`translate(${dx - 54}, ${dy - 14})`}>
                <rect width="108" height="28" rx="8" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.8" />
                <text x="54" y="18.5" textAnchor="middle" fill={THEME.navy} fontFamily={FONT_SANS} fontSize="11.5" fontWeight="800">
                  {doc.label}
                </text>
              </g>
            );
          })}

          {/* Shield Impact Ripple Arc at Perimeter Boundary (x=492, y=240) */}
          {frame >= 59 && frame <= 82 && (
            <>
              <path
                d="M 476 190 A 56 56 0 0 1 476 290"
                fill="none"
                stroke={THEME.cyan}
                strokeWidth="5"
                strokeLinecap="round"
                opacity={1 - impactProg}
                transform={`translate(${impactProg * 14}, 0)`}
              />
              <path
                d="M 484 172 A 74 74 0 0 1 484 308"
                fill="none"
                stroke={THEME.blue}
                strokeWidth="3"
                strokeLinecap="round"
                opacity={(1 - impactProg) * 0.8}
              />
            </>
          )}

          {/* Outbound Red Data Packet Rebounding off Perimeter */}
          {packetVisible && (
            <g transform={`translate(${packetX}, ${packetY})`}>
              <rect x="-24" y="-14" width="48" height="28" rx="8" fill="#FFF1F2" stroke={THEME.red} strokeWidth="2.5" />
              <path
                d={frame <= 59 ? "M -8 0 H 8 M 3 -5 L 9 0 L 3 5" : "M 8 0 H -8 M -3 -5 L -9 0 L -3 5"}
                fill="none"
                stroke={THEME.red}
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* BLOCKED Badge on Shield Hit */}
          {frame >= 59 && (
            <g
              transform={`translate(544, 146) scale(${blockedPop})`}
              opacity={interpolate(frame, [59, 64, 96, 108], [0, 1, 1, 0.3], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            >
              <rect x="-48" y="-16" width="96" height="32" rx="10" fill={THEME.blue} />
              <text x="0" y="5" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_SANS} fontSize="13.5" fontWeight="800" letterSpacing="0.8">
                BLOCKED
              </text>
            </g>
          )}

          {/* Right Side: External Public AI Cloud */}
          <g transform="translate(705, 240)">
            <path
              d="M -68 24 C -84 24 -96 12 -96 -4 C -96 -18 -86 -29 -72 -31 C -64 -51 -44 -63 -21 -63 C 5 -63 26 -45 30 -21 C 44 -20 55 -9 55 5 C 55 17 44 24 30 24 Z"
              transform="translate(20, 14)"
              fill="#FFF1F2"
              stroke={THEME.red}
              strokeWidth="2.8"
            />
            <text x="0" y="4" textAnchor="middle" fill={THEME.red} fontFamily={FONT_SANS} fontSize="16" fontWeight="800">
              PUBLIC AI ✕
            </text>
          </g>
        </svg>

        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: FONT_SANS,
            fontSize: 25,
            fontWeight: 800,
            color: THEME.ink,
            whiteSpace: "nowrap",
          }}
        >
          Your Company Account · Your Control
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad01 Scene 06: 2D Master Toggle + True Two-Sided 3D Flip + Burst (114 f)   */
/* -------------------------------------------------------------------------- */
export const Ad01Scene06Payoff: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps);

  // Top Master Toggle Pill snaps to ON at f 14 (stamp_good)
  const toggleSlide = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  // Main Flip Card flips during f 44-72 (peaking at sparkle f 66)
  const flipProg = spring({
    frame: frame - 44,
    fps,
    config: { damping: 15, stiffness: 155 },
  });
  const rotY = interpolate(flipProg, [0, 1], [0, 180]);

  // Burst expansion after f 64
  const burstProg = spring({
    frame: frame - 64,
    fps,
    config: { damping: 14, stiffness: 150 },
  });
  const burstFade = interpolate(frame, [64, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sparkles = [
    { x: -370, y: -155, kind: "plus" },
    { x: 375, y: -150, kind: "diamond" },
    { x: -410, y: 12, kind: "diamond" },
    { x: 412, y: 18, kind: "plus" },
    { x: -340, y: 165, kind: "plus" },
    { x: 350, y: 165, kind: "diamond" },
  ];

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 340,
        opacity,
        transform: `scale(${scale})`,
        gap: 48,
      }}
    >
      {/* Top Beat: Tactile 2D Master Toggle Pill ("AI band nahi karna") */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 18,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 999,
          padding: "12px 24px 12px 28px",
          boxShadow: "0 14px 34px rgba(20, 33, 87, 0.09)",
        }}
      >
        <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.ink, letterSpacing: 1 }}>
          AI ACCESS
        </span>
        <div
          style={{
            width: 112,
            height: 46,
            borderRadius: 999,
            background: toggleSlide > 0.5 ? THEME.greenBg : "#F1F5F9",
            border: `2px solid ${toggleSlide > 0.5 ? THEME.green : "#CBD5E1"}`,
            position: "relative",
            display: "flex",
            alignItems: "center",
            padding: 4,
          }}
        >
          <div
            style={{
              height: 34,
              padding: "0 14px",
              borderRadius: 999,
              background: toggleSlide > 0.5 ? THEME.green : "#64748B",
              color: "#FFFFFF",
              fontFamily: FONT_SANS,
              fontSize: 16,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `translateX(${interpolate(toggleSlide, [0, 1], [0, 34])}px)`,
            }}
          >
            {toggleSlide > 0.5 ? "ON ✓" : "OFF"}
          </div>
        </div>
      </div>

      {/* Main 3D Two-Sided Flip Card + Concentric Geometric Burst */}
      <div style={{ position: "relative", width: 780, height: 310, perspective: 1200 }}>
        {/* 2D Geometric Burst behind card */}
        {frame >= 64 && (
          <svg
            width="920"
            height="460"
            viewBox="-460 -230 920 460"
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              pointerEvents: "none",
              opacity: burstFade,
            }}
          >
            {/* Concentric green halo ring */}
            <ellipse
              cx="0"
              cy="0"
              rx={interpolate(burstProg, [0, 1], [340, 426])}
              ry={interpolate(burstProg, [0, 1], [135, 188])}
              fill="none"
              stroke={THEME.green}
              strokeWidth="3"
              opacity={0.35}
            />

            {/* 12 Rotating Sunburst Ticks */}
            <g transform={`rotate(${(frame - 64) * 0.45})`}>
              {Array.from({ length: 12 }).map((_, idx) => {
                const ang = (idx * Math.PI) / 6;
                const r1 = 235;
                const r2 = 266 + Math.sin(frame * 0.35 + idx) * 6;
                return (
                  <line
                    key={idx}
                    x1={Math.cos(ang) * r1 * 1.55}
                    y1={Math.sin(ang) * r1 * 0.72}
                    x2={Math.cos(ang) * r2 * 1.55}
                    y2={Math.sin(ang) * r2 * 0.72}
                    stroke={THEME.green}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    opacity={0.55}
                  />
                );
              })}
            </g>

            {/* 6 Floating Plus / Diamond Sparkles */}
            {sparkles.map((sp, idx) => {
              const drift = Math.sin((frame - 64) * 0.18 + idx) * 6;
              const sx = sp.x * interpolate(burstProg, [0, 1], [0.75, 1]);
              const sy = sp.y * interpolate(burstProg, [0, 1], [0.75, 1]) + drift;
              return sp.kind === "plus" ? (
                <g key={idx} transform={`translate(${sx}, ${sy})`}>
                  <line x1="-8" y1="0" x2="8" y2="0" stroke={THEME.cyan} strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="0" y1="-8" x2="0" y2="8" stroke={THEME.cyan} strokeWidth="3.5" strokeLinecap="round" />
                </g>
              ) : (
                <polygon
                  key={idx}
                  points="0,-9 9,0 0,9 -9,0"
                  transform={`translate(${sx}, ${sy})`}
                  fill={THEME.green}
                  opacity="0.8"
                />
              );
            })}
          </svg>
        )}

        {/* Inner 3D Container */}
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
            transformStyle: "preserve-3d",
            transform: `rotateY(${rotY}deg)`,
          }}
        >
          {/* Front Face (0deg): Red Personal Account */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 40,
              background: THEME.redBg,
              border: `4px solid ${THEME.red}`,
              boxShadow: "0 28px 70px rgba(20, 33, 87, 0.14)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "36px 46px",
              textAlign: "center",
              backfaceVisibility: "hidden",
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.red, letterSpacing: 2.5 }}>
              NO RULES · NO RECORD
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 52, fontWeight: 800, color: "#991B1B", marginTop: 14 }}>
              ✕ PERSONAL ACCOUNT
            </div>
          </div>

          {/* Back Face (180deg): Green Company Workspace */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 40,
              background: THEME.greenBg,
              border: `4px solid ${THEME.green}`,
              boxShadow: "0 28px 70px rgba(22, 163, 74, 0.20)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "36px 46px",
              textAlign: "center",
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: THEME.green, letterSpacing: 2.5 }}>
              YOUR RULES · YOUR RECORD
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 52, fontWeight: 800, color: THEME.ink, marginTop: 14 }}>
              COMPANY WORKSPACE ✓
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Ad01 Scene 07: Radar + 30-Min Audit + Comment LEAK -> Brand Outro (184 f)  */
/* -------------------------------------------------------------------------- */
export const Ad01Scene07Cta: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact alignment with generate_audio_ad01.py SFX timings
  const outroStart = Math.max(55, durationInFrames - 40); // 144
  const showOutro = frame >= outroStart;

  if (showOutro) {
    const logoIn = spring({
      frame: frame - outroStart,
      fps,
      config: { damping: 15, stiffness: 180 },
    });
    const pillPulse = 1 + Math.sin((frame - outroStart) * 0.25) * 0.03;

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
              padding: "16px 46px",
              borderRadius: 999,
              boxShadow: "0 18px 42px rgba(37, 99, 235, 0.28)",
              transform: `scale(${pillPulse})`,
            }}
          >
            Comment LEAK 👇
          </div>
          <div style={{ marginTop: 22, fontFamily: FONT_SANS, fontSize: 24, fontWeight: 600, color: THEME.muted }}>
            developerbee.online
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const { opacity, scale } = useSceneEnvelope(frame, durationInFrames, fps, true);
  const cardIn = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
  const barIn = spring({ frame: frame - 12, fps, config: { damping: 18, stiffness: 180 } });

  const radarSweepDeg = frame * 5.2;
  const wave1 = (frame % 45) / 45;
  const wave2 = ((frame + 22) % 45) / 45;

  // Typewriter aligned to generate_audio_ad01.py key SFX: f 110, 114, 118, 122
  const keyword = "LEAK";
  const typeStart = Math.max(18, outroStart - 34); // 110
  const chars =
    frame < typeStart
      ? 0
      : Math.min(keyword.length, Math.floor((frame - typeStart) / 4) + 1);
  const showCaret = frame >= typeStart && Math.floor(frame / 6) % 2 === 0;

  // Pointer glides to Post button & clicks at f 128-136
  const pointerSlide = interpolate(frame, [118, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const pointerVisible = frame >= 118;
  const postPress =
    frame >= 128 && frame <= 136
      ? interpolate(frame, [128, 132, 136], [1, 0.9, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const postRing = interpolate(frame, [130, 143], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pills = ["Shadow AI Map", "Leak Points", "Workspace Plan"];

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 340,
        gap: 30,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {/* Top Card: Radar + 30-Min Audit Stopwatch */}
      <div
        style={{
          width: 740,
          height: 420,
          borderRadius: 36,
          background: "linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 55%, #ECFEFF 100%)",
          border: "2px solid #E2E8F0",
          boxShadow: "0 28px 68px rgba(20, 33, 87, 0.14)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "28px 34px",
          textAlign: "center",
          transform: `scale(${cardIn})`,
        }}
      >
        {/* 2D Radar + 30-Min Dial SVG */}
        <svg width="144" height="144" viewBox="0 0 144 144">
          {/* Concentric pulsing radar waves */}
          <circle
            cx="72"
            cy="72"
            r={interpolate(wave1, [0, 1], [34, 68])}
            fill="none"
            stroke={THEME.cyan}
            strokeWidth="2.5"
            opacity={interpolate(wave1, [0, 1], [0.7, 0])}
          />
          <circle
            cx="72"
            cy="72"
            r={interpolate(wave2, [0, 1], [34, 68])}
            fill="none"
            stroke={THEME.blue}
            strokeWidth="2.5"
            opacity={interpolate(wave2, [0, 1], [0.7, 0])}
          />

          {/* Stopwatch Outer Bezel & Dial */}
          <rect x="64" y="16" width="16" height="8" rx="3" fill={THEME.ink} />
          <circle cx="72" cy="72" r="46" fill={THEME.ink} />
          <circle cx="72" cy="72" r="38" fill="#FFFFFF" />

          {/* 30-Min Highlighted Sector */}
          <path d="M 72 72 L 72 38 A 34 34 0 0 1 72 106 Z" fill="#DBEAFE" />

          {/* Rotating Sweep Hand */}
          <g transform={`translate(72, 72) rotate(${radarSweepDeg})`}>
            <line x1="0" y1="0" x2="28" y2="0" stroke={THEME.blue} strokeWidth="4" strokeLinecap="round" />
          </g>
          <line x1="72" y1="72" x2="72" y2="46" stroke={THEME.ink} strokeWidth="4" strokeLinecap="round" />
          <circle cx="72" cy="72" r="5.5" fill={THEME.cyan} />
        </svg>

        <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 800, color: THEME.ink, marginTop: 14 }}>
          Free 30-Min AI Exposure Check
        </div>

        {/* 3 Mini Staggered Check Pills */}
        <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
          {pills.map((label, idx) => {
            const pIn = spring({
              frame: frame - (14 + idx * 8),
              fps,
              config: { damping: 15, stiffness: 200 },
            });
            return (
              <div
                key={label}
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid #CBD5E1",
                  borderRadius: 999,
                  padding: "8px 18px",
                  fontFamily: FONT_SANS,
                  fontSize: 17,
                  fontWeight: 800,
                  color: THEME.navy,
                  boxShadow: "0 6px 16px rgba(20, 33, 87, 0.06)",
                  transform: `translateY(${interpolate(pIn, [0, 1], [12, 0])}px) scale(${pIn})`,
                  opacity: pIn,
                }}
              >
                ✓ {label}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Instagram / LinkedIn Comment Bar */}
      <div
        style={{
          width: 740,
          background: THEME.card,
          border: "1.5px solid #E2E8F0",
          borderRadius: 999,
          padding: "14px 16px 14px 26px",
          boxShadow: "0 20px 50px rgba(20, 33, 87, 0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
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
            {chars > 0 ? `${keyword.slice(0, chars)}${showCaret ? "|" : ""}` : "Add a comment..."}
          </span>
        </div>

        <div style={{ position: "relative" }}>
          {/* Expanding Blue Click Ring */}
          {postRing > 0 && postRing < 1 && (
            <div
              style={{
                position: "absolute",
                inset: -interpolate(postRing, [0, 1], [2, 22]),
                borderRadius: 999,
                border: `3px solid ${THEME.blue}`,
                opacity: interpolate(postRing, [0, 1], [0.8, 0]),
                pointerEvents: "none",
              }}
            />
          )}

          <div
            style={{
              background: THEME.blue,
              color: "#FFFFFF",
              fontFamily: FONT_SANS,
              fontSize: 26,
              fontWeight: 800,
              padding: "14px 38px",
              borderRadius: 999,
              transform: `scale(${postPress})`,
            }}
          >
            Post
          </div>

          {/* 2D Vector Pointer Cursor clicking Post */}
          {pointerVisible && (
            <svg
              width="40"
              height="44"
              viewBox="0 0 36 40"
              style={{
                position: "absolute",
                right: 12,
                bottom: -16,
                transform: `translate(${interpolate(pointerSlide, [0, 1], [46, 0])}px, ${interpolate(
                  pointerSlide,
                  [0, 1],
                  [34, 0]
                )}px) scale(${postPress})`,
                pointerEvents: "none",
              }}
            >
              <polygon
                points="4,4 4,32 12,25 19,37 25,34 18,22 28,20"
                fill={THEME.ink}
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
            </svg>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
