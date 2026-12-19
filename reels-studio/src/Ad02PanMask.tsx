import React from "react";
import { AbsoluteFill, Series, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import timelineData from "./data/ad02-timeline.json";
import { BeeSpeaker, type BeeMood } from "./components/BeeSpeaker";
import { DeveloperBeeWatermark } from "./components/BrandMark";
import { CaptionsBar, type TimelineScene } from "./components/CaptionsBar";
import {
  Ad02Scene01Hook,
  Ad02Scene02Problem,
  Ad02Scene03Fix1,
} from "./scenes/Ad02ScenesPart1";
import {
  Ad02Scene04Fix2,
  Ad02Scene05Fix3,
  Ad02Scene06Payoff,
  Ad02Scene07Cta,
} from "./scenes/Ad02ScenesPart2";
import { THEME } from "./theme";

type Ad02TimelineScene = TimelineScene & {
  mood: BeeMood;
  speechStartFrame: number;
  speechEndFrame: number;
};

export const AD02_TIMELINE = timelineData as {
  fps: number;
  totalFrames: number;
  durationSeconds: number;
  scenes: Ad02TimelineScene[];
};

const SCENE_COMPONENTS: Record<string, React.FC<{ durationInFrames: number }>> = {
  s01_hook: Ad02Scene01Hook,
  s02_problem: Ad02Scene02Problem,
  s03_fix1: Ad02Scene03Fix1,
  s04_fix2: Ad02Scene04Fix2,
  s05_fix3: Ad02Scene05Fix3,
  s06_payoff: Ad02Scene06Payoff,
  s07_cta: Ad02Scene07Cta,
};

export const Ad02PanMask: React.FC = () => {
  const frame = useCurrentFrame();
  const hideCaptionsAfter = AD02_TIMELINE.totalFrames - 40;

  const activeScene =
    AD02_TIMELINE.scenes.find(
      (s) => frame >= s.startFrame && frame < s.startFrame + s.durationInFrames
    ) ?? AD02_TIMELINE.scenes[AD02_TIMELINE.scenes.length - 1];

  const isSpeaking =
    frame >= activeScene.speechStartFrame && frame < activeScene.speechEndFrame;

  const progressPct = Math.min(100, Math.max(0, (frame / AD02_TIMELINE.totalFrames) * 100));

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

      <Audio src={staticFile("audio/ad02-vo.mp3")} volume={1} />
      <Audio src={staticFile("audio/ad02-bgm.mp3")} volume={0.17} />
      <Audio src={staticFile("audio/ad02-sfx.mp3")} volume={0.42} />

      <DeveloperBeeWatermark />

      <BeeSpeaker
        mood={activeScene.mood}
        isSpeaking={isSpeaking}
        visible={frame < hideCaptionsAfter}
      />

      <Series>
        {AD02_TIMELINE.scenes.map((scene) => {
          const Comp = SCENE_COMPONENTS[scene.id];
          return (
            <Series.Sequence key={scene.id} durationInFrames={scene.durationInFrames}>
              <Comp durationInFrames={scene.durationInFrames} />
            </Series.Sequence>
          );
        })}
      </Series>

      <CaptionsBar scenes={AD02_TIMELINE.scenes} hideAfterFrame={hideCaptionsAfter} />
    </AbsoluteFill>
  );
};
