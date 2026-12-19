import React from "react";
import { AbsoluteFill, Series, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import timelineData from "./data/r01-timeline.json";
import { DeveloperBeeWatermark } from "./components/BrandMark";
import { CaptionsBar, type TimelineScene } from "./components/CaptionsBar";
import {
  Scene01Hook,
  Scene02Zero,
  Scene03ScaleGrid,
  Scene04Proof,
  Scene05Receipt,
} from "./scenes/ScenesPart1";
import {
  Scene06Trigger,
  Scene07Mcp,
  Scene08Shield,
  Scene09Booking,
  Scene10Roi,
  Scene11Cta,
} from "./scenes/ScenesPart2";
import { THEME } from "./theme";

export const TIMELINE = timelineData as {
  fps: number;
  totalFrames: number;
  durationSeconds: number;
  scenes: TimelineScene[];
};

const SCENE_COMPONENTS: Record<string, React.FC<{ durationInFrames: number }>> = {
  s01_hook: Scene01Hook,
  s02_zero: Scene02Zero,
  s03_scale: Scene03ScaleGrid,
  s04_proof: Scene04Proof,
  s05_receipt: Scene05Receipt,
  s06_trigger: Scene06Trigger,
  s07_mcp: Scene07Mcp,
  s08_shield: Scene08Shield,
  s09_booking: Scene09Booking,
  s10_roi: Scene10Roi,
  s11_cta: Scene11Cta,
};

export const Reel01WhatsAppAgent: React.FC = () => {
  const hideCaptionsAfter = TIMELINE.totalFrames - 42;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        backgroundImage: `radial-gradient(${THEME.dot} 2px, transparent 2px)`,
        backgroundSize: "32px 32px",
      }}
    >
      {/* Audio Layers: Voiceover + Minimalist Tech BGM + Synced UI SFX */}
      <Audio src={staticFile("audio/r01-vo.mp3")} volume={1} />
      <Audio src={staticFile("audio/bgm.mp3")} volume={0.17} />
      <Audio src={staticFile("audio/sfx.mp3")} volume={0.42} />

      {/* Subtle @wabsyin-style top-left handle */}
      <DeveloperBeeWatermark />

      {/* 11-Scene Sequence */}
      <Series>
        {TIMELINE.scenes.map((scene) => {
          const Comp = SCENE_COMPONENTS[scene.id];
          return (
            <Series.Sequence key={scene.id} durationInFrames={scene.durationInFrames}>
              <Comp durationInFrames={scene.durationInFrames} />
            </Series.Sequence>
          );
        })}
      </Series>

      {/* Word-by-word underlined dual-font captions */}
      <CaptionsBar scenes={TIMELINE.scenes} hideAfterFrame={hideCaptionsAfter} />
    </AbsoluteFill>
  );
};
