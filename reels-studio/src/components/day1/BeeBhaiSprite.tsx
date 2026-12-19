import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export type BeeMotionMode = "hover" | "buzz" | "zoomIn" | "wave" | "pointDown";

type BeeBhaiSpriteProps = {
  width?: number;
  mode?: BeeMotionMode;
  flipX?: boolean;
  baseRotate?: number;
};

/**
 * Renders the unaltered public/assets/bee.png sprite strictly using transform animations.
 */
export const BeeBhaiSprite: React.FC<BeeBhaiSpriteProps> = ({
  width = 360,
  mode = "hover",
  flipX = false,
  baseRotate = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let tx = 0;
  let ty = Math.sin(frame * 0.22) * 9;
  let rot = baseRotate + Math.sin(frame * 0.16) * 2.8;
  let sc = 1;

  if (mode === "buzz") {
    tx = Math.sin(frame * 1.95) * 7;
    ty = Math.cos(frame * 2.3) * 6;
    rot = baseRotate + Math.sin(frame * 1.6) * 4.5;
    sc = 1 + Math.sin(frame * 0.5) * 0.035;
  } else if (mode === "zoomIn") {
    const zoom = spring({
      frame,
      fps,
      config: { damping: 12, stiffness: 210 },
    });
    sc = interpolate(zoom, [0, 1], [0.45, 1.06]);
    tx = Math.sin(frame * 1.95) * 7;
    ty = Math.cos(frame * 2.2) * 6;
    rot = baseRotate + Math.sin(frame * 1.4) * 4;
  } else if (mode === "wave") {
    ty = Math.sin(frame * 0.25) * 10;
    rot = baseRotate + Math.sin(frame * 0.35) * 6;
    sc = 1 + Math.sin(frame * 0.24) * 0.025;
  } else if (mode === "pointDown") {
    ty = Math.sin(frame * 0.28) * 10;
    rot = baseRotate - 5 + Math.sin(frame * 0.2) * 2.5;
    sc = 1 + Math.sin(frame * 0.25) * 0.03;
  }

  const scaleX = flipX ? -sc : sc;

  return (
    <div
      style={{
        width,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${scaleX}, ${sc})`,
        transformOrigin: "center center",
      }}
    >
      <Img
        src={staticFile("assets/bee.png")}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          objectFit: "contain",
        }}
      />
    </div>
  );
};
