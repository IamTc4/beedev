import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_SANS, FONT_SERIF, THEME } from "../theme";

export type WordCue = {
  text: string;
  serif: boolean;
  startFrame: number;
  endFrame: number;
};

export type CaptionLine = {
  startFrame: number;
  endFrame: number;
  words: WordCue[];
};

export type TimelineScene = {
  id: string;
  startFrame: number;
  durationInFrames: number;
  speechFrames: number;
  lines: CaptionLine[];
};

type CaptionsBarProps = {
  scenes: TimelineScene[];
  hideAfterFrame: number;
};

export const CaptionsBar: React.FC<CaptionsBarProps> = ({ scenes, hideAfterFrame }) => {
  const frame = useCurrentFrame();

  if (frame >= hideAfterFrame) {
    return null;
  }

  const allLines = scenes.flatMap((s) => s.lines);
  if (allLines.length === 0) {
    return null;
  }

  // Pick currently active line, or hold the most recent line during post-speech padding
  let activeLine = allLines.find((line) => frame >= line.startFrame && frame < line.endFrame);
  if (!activeLine) {
    const pastLines = allLines.filter((line) => frame >= line.endFrame);
    activeLine = pastLines.length > 0 ? pastLines[pastLines.length - 1] : allLines[0];
  }

  const fadeOut = interpolate(frame, [hideAfterFrame - 8, hideAfterFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 330,
        left: 68,
        right: 68,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "baseline",
        columnGap: 14,
        rowGap: 6,
        textAlign: "center",
        opacity: fadeOut,
        pointerEvents: "none",
      }}
    >
      {activeLine.words.map((w, idx) => {
        const isActive = frame >= w.startFrame && frame < w.endFrame;
        const isPast = frame >= w.endFrame;
        const spokenOrActive = isActive || isPast;

        return (
          <span
            key={`${activeLine.startFrame}-${idx}`}
            style={{
              fontFamily: w.serif ? FONT_SERIF : FONT_SANS,
              fontStyle: w.serif ? "italic" : "normal",
              fontWeight: w.serif ? 400 : 800,
              fontSize: w.serif ? 64 : 52,
              lineHeight: 1.18,
              color: spokenOrActive ? THEME.ink : "#CBD5E1",
              borderBottom: isActive ? `4.5px solid ${THEME.navy}` : "4.5px solid transparent",
              paddingBottom: 2,
              letterSpacing: w.serif ? 0.3 : -0.8,
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};
