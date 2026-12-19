import React from "react";
import { Composition } from "remotion";
import { Reel01WhatsAppAgent, TIMELINE } from "./Reel01WhatsAppAgent";
import { Reel02ZeroStaffStack, R02_TIMELINE } from "./Reel02ZeroStaffStack";
import { Reel03WhatsAppFollowUp, R03_TIMELINE } from "./Reel03WhatsAppFollowUp";
import { Ad01SamsungLeak, AD01_TIMELINE } from "./Ad01SamsungLeak";
import { Ad02PanMask, AD02_TIMELINE } from "./Ad02PanMask";
import { Ad03WrongRate, AD03_TIMELINE } from "./Ad03WrongRate";
import { Ad08ChatbotTrick, AD08_TIMELINE } from "./Ad08ChatbotTrick";
import { Ad09CompanyKnowledge, AD09_TIMELINE } from "./Ad09CompanyKnowledge";
import { Ad10TallyHisab, AD10_TIMELINE } from "./Ad10TallyHisab";
import { Ad11MumbaiPay, AD11_TIMELINE } from "./Ad11MumbaiPay";
import { Ad12DeepfakeVerify, AD12_TIMELINE } from "./Ad12DeepfakeVerify";
import { Day1Shield } from "./Day1Shield";
import { DAY1_FPS, DAY1_HEIGHT, DAY1_TOTAL_FRAMES, DAY1_WIDTH } from "./data/day1-shield-config";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Reel01WhatsAppAgent"
        component={Reel01WhatsAppAgent}
        durationInFrames={TIMELINE.totalFrames}
        fps={TIMELINE.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel02ZeroStaffStack"
        component={Reel02ZeroStaffStack}
        durationInFrames={R02_TIMELINE.totalFrames}
        fps={R02_TIMELINE.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel03WhatsAppFollowUp"
        component={Reel03WhatsAppFollowUp}
        durationInFrames={R03_TIMELINE.totalFrames}
        fps={R03_TIMELINE.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ad01SamsungLeak"
        component={Ad01SamsungLeak}
        durationInFrames={AD01_TIMELINE.totalFrames}
        fps={AD01_TIMELINE.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ad02PanMask"
        component={Ad02PanMask}
        durationInFrames={AD02_TIMELINE.totalFrames}
        fps={AD02_TIMELINE.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ad03WrongRate"
        component={Ad03WrongRate}
        durationInFrames={AD03_TIMELINE.totalFrames}
        fps={AD03_TIMELINE.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ad08ChatbotTrick"
        component={Ad08ChatbotTrick}
        durationInFrames={AD08_TIMELINE.totalFrames}
        fps={AD08_TIMELINE.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ad09CompanyKnowledge"
        component={Ad09CompanyKnowledge}
        durationInFrames={AD09_TIMELINE.totalFrames}
        fps={AD09_TIMELINE.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ad10TallyHisab"
        component={Ad10TallyHisab}
        durationInFrames={AD10_TIMELINE.totalFrames}
        fps={AD10_TIMELINE.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ad11MumbaiPay"
        component={Ad11MumbaiPay}
        durationInFrames={AD11_TIMELINE.totalFrames}
        fps={AD11_TIMELINE.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ad12DeepfakeVerify"
        component={Ad12DeepfakeVerify}
        durationInFrames={AD12_TIMELINE.totalFrames}
        fps={AD12_TIMELINE.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="Day1Shield"
        component={Day1Shield}
        durationInFrames={DAY1_TOTAL_FRAMES}
        fps={DAY1_FPS}
        width={DAY1_WIDTH}
        height={DAY1_HEIGHT}
      />
    </>
  );
};
