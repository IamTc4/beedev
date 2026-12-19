import React from "react";
import { AbsoluteFill, Series, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import timelineData from "./data/ad01-timeline.json";
import { BeeSpeaker, type BeeMood } from "./components/BeeSpeaker";
import { DeveloperBeeWatermark } from "./components/BrandMark";
import { CaptionsBar, type TimelineScene } from "./components/CaptionsBar";
import {
  Ad01Scene01Hook,
  Ad01Scene02Problem,
  Ad01Scene03Fix1,
} from "./scenes/Ad01ScenesPart1";
import {
  Ad01Scene04Fix2,
  Ad01Scene05Fix3,
  Ad01Scene06Payoff,
  Ad01Scene07Cta,
} from "./scenes/Ad01ScenesPart2";
import { THEME } from "./theme";

type Ad01TimelineScene = TimelineScene & {
  mood: BeeMood;
  speechStartFrame: number;
  speechEndFrame: number;
};

export const AD01_TIMELINE = timelineData as {
  fps: number;
  totalFrames: number;
  durationSeconds: number;
  scenes: Ad01TimelineScene[];
};

const SCENE_COMPONENTS: Record<string, React.FC<{ durationInFrames: number }>> = {
  s01_hook: Ad01Scene01Hook,
  s02_problem: Ad01Scene02Problem,
  s03_fix1: Ad01Scene03Fix1,
  s04_fix2: Ad01Scene04Fix2,
  s05_fix3: Ad01Scene05Fix3,
  s06_payoff: Ad01Scene06Payoff,
  s07_cta: Ad01Scene07Cta,
};

export const Ad01SamsungLeak: React.FC = () => {
  const frame = useCurrentFrame();
  const hideCaptionsAfter = AD01_TIMELINE.totalFrames - 40;

  const activeScene =
    AD01_TIMELINE.scenes.find(
      (s) => frame >= s.startFrame && frame < s.startFrame + s.durationInFrames
    ) ?? AD01_TIMELINE.scenes[AD01_TIMELINE.scenes.length - 1];

  const isSpeaking =
    frame >= activeScene.speechStartFrame && frame < activeScene.speechEndFrame;

  const progressPct = Math.min(100, Math.max(0, (frame / AD01_TIMELINE.totalFrames) * 100));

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

      <Audio src={staticFile("audio/ad01-vo.mp3")} volume={1} />
      <Audio src={staticFile("audio/ad01-bgm.mp3")} volume={0.17} />
      <Audio src={staticFile("audio/ad01-sfx.mp3")} volume={0.42} />

      <DeveloperBeeWatermark />

      <BeeSpeaker
        mood={activeScene.mood}
        isSpeaking={isSpeaking}
        visible={frame < hideCaptionsAfter}
      />

      <Series>
        {AD01_TIMELINE.scenes.map((scene) => {
          const Comp = SCENE_COMPONENTS[scene.id];
          return (
            <Series.Sequence key={scene.id} durationInFrames={scene.durationInFrames}>
              <Comp durationInFrames={scene.durationInFrames} />
            </Series.Sequence>
          );
        })}
      </Series>

      <CaptionsBar scenes={AD01_TIMELINE.scenes} hideAfterFrame={hideCaptionsAfter} />
    </AbsoluteFill>
  );
};
