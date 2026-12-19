import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";

export type BeeMood = "shock" | "excited" | "proud" | "smart" | "cta";

type BeeSpeakerProps = {
  mood: BeeMood;
  isSpeaking: boolean;
  visible?: boolean;
};

export const BeeSpeaker: React.FC<BeeSpeakerProps> = ({
  mood,
  isSpeaking,
  visible = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible) {
    return null;
  }

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 170 } });
  const hoverY = Math.sin(frame / 7) * 6;
  const tiltDeg = Math.sin(frame / 11) * 4;
  const wingFlap = Math.sin(frame * 1.45) * 18;
  const speakPulse = isSpeaking ? Math.abs(Math.sin(frame * 0.85)) : 0;
  const mouthOpen = isSpeaking ? 2 + speakPulse * 7.5 : 0;
  const bodyScale = isSpeaking ? 1 + speakPulse * 0.035 : 1;

  const wave1Opacity = isSpeaking ? 0.35 + 0.55 * ((Math.sin(frame * 0.55) + 1) * 0.5) : 0;
  const wave2Opacity = isSpeaking ? 0.25 + 0.55 * ((Math.sin(frame * 0.55 - 1.4) + 1) * 0.5) : 0;

  const ringColor =
    mood === "shock"
      ? "#FECACA"
      : mood === "proud"
      ? "#BBF7D0"
      : mood === "cta"
      ? "#93C5FD"
      : "#BAE6FD";

  return (
    <div
      style={{
        position: "absolute",
        top: 52,
        right: 46,
        width: 136,
        height: 136,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: enter,
        transform: `translateY(${hoverY}px) scale(${enter * bodyScale})`,
        zIndex: 20,
      }}
    >
      {/* Animated speech waves pointing left toward scene cards */}
      {isSpeaking && (
        <svg
          width="48"
          height="64"
          viewBox="0 0 48 64"
          fill="none"
          style={{ position: "absolute", left: -34, top: 36 }}
        >
          <path
            d="M34 18C26 24 26 40 34 46"
            stroke={THEME.cyan}
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity={wave1Opacity}
          />
          <path
            d="M22 10C10 21 10 43 22 54"
            stroke={THEME.blue}
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity={wave2Opacity}
          />
        </svg>
      )}

      {/* Soft halo badge */}
      <div
        style={{
          width: 124,
          height: 124,
          borderRadius: 62,
          background: "#FFFFFF",
          border: `3px solid ${ringColor}`,
          boxShadow: "0 16px 38px rgba(20, 33, 87, 0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `rotate(${tiltDeg}deg)`,
        }}
      >
        <svg width="96" height="96" viewBox="0 0 100 100" fill="none">
          {/* Left & Right Flapping Wings */}
          <g transform={`rotate(${-wingFlap} 36 42)`}>
            <ellipse
              cx="24"
              cy="34"
              rx="15"
              ry="10"
              transform="rotate(-28 24 34)"
              fill="#5FF7FF"
              fillOpacity="0.65"
              stroke={THEME.cyan}
              strokeWidth="2.5"
            />
          </g>
          <g transform={`rotate(${wingFlap} 64 42)`}>
            <ellipse
              cx="76"
              cy="34"
              rx="15"
              ry="10"
              transform="rotate(28 76 34)"
              fill="#5FF7FF"
              fillOpacity="0.65"
              stroke={THEME.cyan}
              strokeWidth="2.5"
            />
          </g>

          {/* Antennae */}
          <path d="M42 25C39 17 34 14 31 15" stroke={THEME.ink} strokeWidth="3" strokeLinecap="round" />
          <circle cx="30" cy="15" r="3.5" fill={THEME.cyan} />
          <path d="M58 25C61 17 66 14 69 15" stroke={THEME.ink} strokeWidth="3" strokeLinecap="round" />
          <circle cx="70" cy="15" r="3.5" fill={THEME.cyan} />

          {/* Lower Striped Abdomen */}
          <ellipse cx="50" cy="68" rx="18" ry="17" fill="#FACC15" stroke={THEME.ink} strokeWidth="3" />
          <path d="M33 66H67" stroke={THEME.ink} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M36 75H64" stroke={THEME.ink} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M47 85L50 91L53 85" fill={THEME.ink} />

          {/* Face / Head */}
          <circle cx="50" cy="43" r="21" fill="#FEF08A" stroke={THEME.ink} strokeWidth="3" />

          {/* Eyes / Glasses based on mood */}
          {mood === "smart" ? (
            <g>
              <rect x="35" y="35" width="13" height="9" rx="3" fill={THEME.ink} />
              <rect x="52" y="35" width="13" height="9" rx="3" fill={THEME.ink} />
              <line x1="48" y1="39" x2="52" y2="39" stroke={THEME.ink} strokeWidth="2.5" />
              <line x1="37" y1="38" x2="43" y2="38" stroke="#5FF7FF" strokeWidth="2" strokeLinecap="round" />
              <line x1="54" y1="38" x2="60" y2="38" stroke="#5FF7FF" strokeWidth="2" strokeLinecap="round" />
            </g>
          ) : mood === "excited" || mood === "cta" ? (
            <g>
              <path d="M38 41C39.5 37.5 43.5 37.5 45 41" stroke={THEME.ink} strokeWidth="3" strokeLinecap="round" />
              <path d="M55 41C56.5 37.5 60.5 37.5 62 41" stroke={THEME.ink} strokeWidth="3" strokeLinecap="round" />
            </g>
          ) : (
            <g>
              <circle cx="42" cy="40" r={mood === "shock" ? 4.2 : 3.4} fill={THEME.ink} />
              <circle cx="58" cy="40" r={mood === "shock" ? 4.2 : 3.4} fill={THEME.ink} />
              <circle cx="43" cy="38.8" r="1.2" fill="#FFFFFF" />
              <circle cx="59" cy="38.8" r="1.2" fill="#FFFFFF" />
              {mood === "shock" && (
                <>
                  <path d="M36 33L44 31" stroke={THEME.red} strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M56 31L64 33" stroke={THEME.red} strokeWidth="2.5" strokeLinecap="round" />
                </>
              )}
            </g>
          )}

          {/* Rosy cheeks */}
          <circle cx="35" cy="46" r="3" fill="#FB7185" fillOpacity="0.45" />
          <circle cx="65" cy="46" r="3" fill="#FB7185" fillOpacity="0.45" />

          {/* Animated Mouth (Lip-sync while speaking) */}
          {mouthOpen > 1 ? (
            <ellipse
              cx="50"
              cy="52"
              rx={5.5}
              ry={interpolate(mouthOpen, [1, 9.5], [2.5, 5.5])}
              fill={THEME.ink}
            />
          ) : mood === "shock" ? (
            <circle cx="50" cy="52" r="3.8" fill={THEME.ink} />
          ) : (
            <path
              d="M44 50C46.5 54 53.5 54 56 50"
              stroke={THEME.ink}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          )}
        </svg>
      </div>

      {/* Tiny Mood Corner Tag */}
      {mood === "shock" && (
        <div
          style={{
            position: "absolute",
            top: -4,
            right: -4,
            width: 34,
            height: 34,
            borderRadius: 17,
            background: THEME.red,
            color: "#FFFFFF",
            fontWeight: 900,
            fontSize: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 14px rgba(239, 68, 68, 0.35)",
          }}
        >
          ?
        </div>
      )}
      {mood === "proud" && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            right: -2,
            width: 34,
            height: 34,
            borderRadius: 17,
            background: THEME.green,
            color: "#FFFFFF",
            fontWeight: 900,
            fontSize: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 14px rgba(22, 163, 74, 0.35)",
          }}
        >
          ✓
        </div>
      )}
    </div>
  );
};
