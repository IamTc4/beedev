import React from "react";
import { AbsoluteFill, Series, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import timelineData from "./data/ad12-timeline.json";
import { BeeSpeaker, type BeeMood } from "./components/BeeSpeaker";
import { DeveloperBeeWatermark } from "./components/BrandMark";
import { CaptionsBar, type TimelineScene } from "./components/CaptionsBar";
import {
  Ad12Scene01Hook,
  Ad12Scene02Problem,
  Ad12Scene03Fix1,
} from "./scenes/Ad12ScenesPart1";
import {
  Ad12Scene04Fix2,
  Ad12Scene05Fix3,
  Ad12Scene06Payoff,
  Ad12Scene07Cta,
} from "./scenes/Ad12ScenesPart2";
import { THEME } from "./theme";

type Ad12TimelineScene = TimelineScene & {
  mood: BeeMood;
  speechStartFrame: number;
  speechEndFrame: number;
};

export const AD12_TIMELINE = timelineData as {
  fps: number;
  totalFrames: number;
  durationSeconds: number;
  scenes: Ad12TimelineScene[];
};

const SCENE_COMPONENTS: Record<string, React.FC<{ durationInFrames: number }>> = {
  s01_hook: Ad12Scene01Hook,
  s02_problem: Ad12Scene02Problem,
  s03_fix1: Ad12Scene03Fix1,
  s04_fix2: Ad12Scene04Fix2,
  s05_fix3: Ad12Scene05Fix3,
  s06_payoff: Ad12Scene06Payoff,
  s07_cta: Ad12Scene07Cta,
};

export const Ad12DeepfakeVerify: React.FC = () => {
  const frame = useCurrentFrame();
  const hideCaptionsAfter = AD12_TIMELINE.totalFrames - 40;

  const activeScene =
    AD12_TIMELINE.scenes.find(
      (s) => frame >= s.startFrame && frame < s.startFrame + s.durationInFrames
    ) ?? AD12_TIMELINE.scenes[AD12_TIMELINE.scenes.length - 1];

  const isSpeaking =
    frame >= activeScene.speechStartFrame && frame < activeScene.speechEndFrame;

  const progressPct = Math.min(100, Math.max(0, (frame / AD12_TIMELINE.totalFrames) * 100));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        backgroundImage: `radial-gradient(${THEME.dot} 2px, transparent 2px)`,
        backgroundSize: "32px 32px",
      }}
    >
      {/* Top Reel Pacing Progress Bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: `${progressPct}%`,
          height: 5,
          background: `linear-gradient(90deg, ${THEME.blue} 0%, ${THEME.cyan} 100%)`,
          zIndex: 30,
        }}
      />

      <Audio src={staticFile("audio/ad12-vo.mp3")} volume={1} />
      <Audio src={staticFile("audio/ad12-bgm.mp3")} volume={0.17} />
      <Audio src={staticFile("audio/ad12-sfx.mp3")} volume={0.42} />

      <DeveloperBeeWatermark />

      <BeeSpeaker
        mood={activeScene.mood}
        isSpeaking={isSpeaking}
        visible={frame < hideCaptionsAfter}
      />

      <Series>
        {AD12_TIMELINE.scenes.map((scene) => {
          const Comp = SCENE_COMPONENTS[scene.id];
          return (
            <Series.Sequence key={scene.id} durationInFrames={scene.durationInFrames}>
              <Comp durationInFrames={scene.durationInFrames} />
            </Series.Sequence>
          );
        })}
      </Series>

      <CaptionsBar scenes={AD12_TIMELINE.scenes} hideAfterFrame={hideCaptionsAfter} />
    </AbsoluteFill>
  );
};
