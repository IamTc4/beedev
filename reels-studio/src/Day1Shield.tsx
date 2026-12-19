import React from "react";
import { AbsoluteFill, Series, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { DAY1_SCENES } from "./data/day1-shield-config";
import { Scene01PasteAlert } from "./scenes/day1/Scene01PasteAlert";
import { Scene02BeeShield } from "./scenes/day1/Scene02BeeShield";
import { Scene03SamsungNews } from "./scenes/day1/Scene03SamsungNews";
import { Scene04Tip1Audit } from "./scenes/day1/Scene04Tip1Audit";
import { Scene05Tip2Rule } from "./scenes/day1/Scene05Tip2Rule";
import { Scene06MehtaControl } from "./scenes/day1/Scene06MehtaControl";
import { Scene07Day2Tease } from "./scenes/day1/Scene07Day2Tease";
import { Scene08CtaShield } from "./scenes/day1/Scene08CtaShield";

const SCENE_COMPONENTS: Record<string, React.FC> = {
  s01_paste_alert: Scene01PasteAlert,
  s02_bee_shield: Scene02BeeShield,
  s03_samsung_news: Scene03SamsungNews,
  s04_tip1_audit: Scene04Tip1Audit,
  s05_tip2_rule: Scene05Tip2Rule,
  s06_mehta_control: Scene06MehtaControl,
  s07_day2_tease: Scene07Day2Tease,
  s08_cta_shield: Scene08CtaShield,
};

export const Day1Shield: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Silent stereo track ready for editor voice & SFX mixing */}
      <Audio src={staticFile("audio/day1-shield-silent.mp3")} volume={1} />

      <Series>
        {DAY1_SCENES.map((scene) => {
          const Comp = SCENE_COMPONENTS[scene.id];
          return (
            <Series.Sequence key={scene.id} durationInFrames={scene.durationInFrames}>
              <Comp />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
