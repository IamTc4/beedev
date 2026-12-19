import React from "react";
import { AbsoluteFill, Series, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import timelineData from "./data/r03-timeline.json";
import { BeeSpeaker, type BeeMood } from "./components/BeeSpeaker";
import { DeveloperBeeWatermark } from "./components/BrandMark";
import { CaptionsBar, type TimelineScene } from "./components/CaptionsBar";
import {
  R03Scene01Inbox,
  R03Scene02Stat,
  R03Scene03FixReceipt,
  R03Scene04Day0,
} from "./scenes/R03ScenesPart1";
import {
  R03Scene05Day2,
  R03Scene06Day5,
  R03Scene07Alert,
  R03Scene08Result,
  R03Scene09CtaFollow,
} from "./scenes/R03ScenesPart2";
import { THEME } from "./theme";

type R03TimelineScene = TimelineScene & {
  mood: BeeMood;
  speechStartFrame: number;
  speechEndFrame: number;
};

export const R03_TIMELINE = timelineData as {
  fps: number;
  totalFrames: number;
  durationSeconds: number;
  scenes: R03TimelineScene[];
};

const SCENE_COMPONENTS: Record<string, React.FC<{ durationInFrames: number }>> = {
  s01_hook: R03Scene01Inbox,
  s02_stat: R03Scene02Stat,
  s03_truth: R03Scene03FixReceipt,
  s04_day0: R03Scene04Day0,
  s05_day2: R03Scene05Day2,
  s06_day5: R03Scene06Day5,
  s07_alert: R03Scene07Alert,
  s08_result: R03Scene08Result,
  s09_cta: R03Scene09CtaFollow,
};

export const Reel03WhatsAppFollowUp: React.FC = () => {
  const frame = useCurrentFrame();
  const hideCaptionsAfter = R03_TIMELINE.totalFrames - 40;

  const activeScene =
    R03_TIMELINE.scenes.find(
      (s) => frame >= s.startFrame && frame < s.startFrame + s.durationInFrames
    ) ?? R03_TIMELINE.scenes[R03_TIMELINE.scenes.length - 1];

  const isSpeaking =
    frame >= activeScene.speechStartFrame && frame < activeScene.speechEndFrame;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        backgroundImage: `radial-gradient(${THEME.dot} 2px, transparent 2px)`,
        backgroundSize: "32px 32px",
      }}
    >
      <Audio src={staticFile("audio/r03-vo.mp3")} volume={1} />
      <Audio src={staticFile("audio/r03-bgm.mp3")} volume={0.17} />
      <Audio src={staticFile("audio/r03-sfx.mp3")} volume={0.42} />

      <DeveloperBeeWatermark />

      <BeeSpeaker
        mood={activeScene.mood}
        isSpeaking={isSpeaking}
        visible={frame < hideCaptionsAfter}
      />

      <Series>
        {R03_TIMELINE.scenes.map((scene) => {
          const Comp = SCENE_COMPONENTS[scene.id];
          return (
            <Series.Sequence key={scene.id} durationInFrames={scene.durationInFrames}>
              <Comp durationInFrames={scene.durationInFrames} />
            </Series.Sequence>
          );
        })}
      </Series>

      <CaptionsBar scenes={R03_TIMELINE.scenes} hideAfterFrame={hideCaptionsAfter} />
    </AbsoluteFill>
  );
};
