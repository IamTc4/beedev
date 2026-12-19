import React from "react";
import { AbsoluteFill, Series, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import timelineData from "./data/r02-timeline.json";
import { BeeSpeaker, type BeeMood } from "./components/BeeSpeaker";
import { DeveloperBeeWatermark } from "./components/BrandMark";
import { CaptionsBar, type TimelineScene } from "./components/CaptionsBar";
import {
  R02Scene01Hook,
  R02Scene02Zero,
  R02Scene03Scale,
  R02Scene04ProofReceipt,
} from "./scenes/R02ScenesPart1";
import {
  R02Scene05OfficialWA,
  R02Scene06HinglishAI,
  R02Scene07AutoSheet,
  R02Scene08LowCost,
  R02Scene09ResultGraph,
  R02Scene10CtaStack,
} from "./scenes/R02ScenesPart2";
import { THEME } from "./theme";

type R02TimelineScene = TimelineScene & {
  mood: BeeMood;
  speechStartFrame: number;
  speechEndFrame: number;
};

export const R02_TIMELINE = timelineData as {
  fps: number;
  totalFrames: number;
  durationSeconds: number;
  scenes: R02TimelineScene[];
};

const SCENE_COMPONENTS: Record<string, React.FC<{ durationInFrames: number }>> = {
  s01_hook: R02Scene01Hook,
  s02_zero: R02Scene02Zero,
  s03_scale: R02Scene03Scale,
  s04_proof: R02Scene04ProofReceipt,
  s05_card1: R02Scene05OfficialWA,
  s06_card2: R02Scene06HinglishAI,
  s07_card3: R02Scene07AutoSheet,
  s08_card4: R02Scene08LowCost,
  s09_result: R02Scene09ResultGraph,
  s10_cta: R02Scene10CtaStack,
};

export const Reel02ZeroStaffStack: React.FC = () => {
  const frame = useCurrentFrame();
  const hideCaptionsAfter = R02_TIMELINE.totalFrames - 42;

  const activeScene =
    R02_TIMELINE.scenes.find(
      (s) => frame >= s.startFrame && frame < s.startFrame + s.durationInFrames
    ) ?? R02_TIMELINE.scenes[R02_TIMELINE.scenes.length - 1];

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
      <Audio src={staticFile("audio/r02-vo.mp3")} volume={1} />
      <Audio src={staticFile("audio/r02-bgm.mp3")} volume={0.17} />
      <Audio src={staticFile("audio/r02-sfx.mp3")} volume={0.42} />

      <DeveloperBeeWatermark />

      {/* Reusable Animated Side Bee Mascot Speaker */}
      <BeeSpeaker
        mood={activeScene.mood}
        isSpeaking={isSpeaking}
        visible={frame < hideCaptionsAfter}
      />

      <Series>
        {R02_TIMELINE.scenes.map((scene) => {
          const Comp = SCENE_COMPONENTS[scene.id];
          return (
            <Series.Sequence key={scene.id} durationInFrames={scene.durationInFrames}>
              <Comp durationInFrames={scene.durationInFrames} />
            </Series.Sequence>
          );
        })}
      </Series>

      <CaptionsBar scenes={R02_TIMELINE.scenes} hideAfterFrame={hideCaptionsAfter} />
    </AbsoluteFill>
  );
};
