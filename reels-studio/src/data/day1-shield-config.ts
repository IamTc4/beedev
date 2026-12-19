export const DAY1_FPS = 30;
export const DAY1_WIDTH = 1080;
export const DAY1_HEIGHT = 1920;
export const DAY1_TOTAL_FRAMES = 810; // 27.0 seconds

export const DAY1_PALETTE = {
  // Sampled directly from public/assets/bee.png
  obsidian: "#010A12",
  midnight: "#02171F",
  petrolDark: "#052630",
  petrol: "#083844",
  tealMid: "#006F7E",
  tealSlate: "#2D626B",
  teal: "#02ABB1",
  tealAlt: "#00A9AF",
  aqua: "#59C9C8",
  // Light teal-derived editorial surfaces
  bgLight: "#EFFAFA",
  cardBg: "#FFFFFF",
  cardTint: "#E3F5F5",
  border: "#B8E3E4",
  // Script-specific semantic alerts (Scene 1 red flash & Scene 5 green tick only)
  alertRed: "#EF4444",
  alertRedBg: "#FEE2E2",
  okGreen: "#16A34A",
  okGreenBg: "#DCFCE7",
} as const;

export type Day1SceneConfig = {
  scene: number;
  id:
    | "s01_paste_alert"
    | "s02_bee_shield"
    | "s03_samsung_news"
    | "s04_tip1_audit"
    | "s05_tip2_rule"
    | "s06_mehta_control"
    | "s07_day2_tease"
    | "s08_cta_shield";
  startSec: number;
  endSec: number;
  startFrame: number;
  durationInFrames: number;
  label?: string;
  dramatization: boolean;
  sfxMarker: string;
  caption: string;
};

export const DAY1_SCENES: Day1SceneConfig[] = [
  {
    scene: 1,
    id: "s01_paste_alert",
    startSec: 0,
    endSec: 3,
    startFrame: 0,
    durationInFrames: 90,
    dramatization: true,
    sfxMarker: "cut_01_alert_alarm",
    caption: "Client ka PAN... free AI mein?!",
  },
  {
    scene: 2,
    id: "s02_bee_shield",
    startSec: 3,
    endSec: 6,
    startFrame: 90,
    durationInFrames: 90,
    dramatization: true,
    sfxMarker: "cut_02_buzz_zoom",
    caption: "Ruko ruko ruko! Ye kya kar rahe ho?",
  },
  {
    scene: 3,
    id: "s03_samsung_news",
    startSec: 6,
    endSec: 11,
    startFrame: 180,
    durationInFrames: 150,
    dramatization: false,
    sfxMarker: "cut_03_whoosh_card",
    caption:
      "Samsung ke employees ne bhi aise hi code AI mein paste kiya tha. Company ko ChatGPT ban karna pada.",
  },
  {
    scene: 4,
    id: "s04_tip1_audit",
    startSec: 11,
    endSec: 14,
    startFrame: 330,
    durationInFrames: 90,
    label: "TIP 1",
    dramatization: false,
    sfxMarker: "cut_04_pop_tip1",
    caption: "Aaj ka Bee Tip. Ek: poochho, team kaun se AI tools use karti hai?",
  },
  {
    scene: 5,
    id: "s05_tip2_rule",
    startSec: 14,
    endSec: 18,
    startFrame: 420,
    durationInFrames: 120,
    label: "TIP 2",
    dramatization: true,
    sfxMarker: "cut_05_stick_tick",
    caption: "Do: ek page ka rule. Client data free AI mein nahi.",
  },
  {
    scene: 6,
    id: "s06_mehta_control",
    startSec: 18,
    endSec: 21,
    startFrame: 540,
    durationInFrames: 90,
    dramatization: true,
    sfxMarker: "cut_06_chime_glow",
    caption: "Kaam wahi speed se. Control aapke haath mein.",
  },
  {
    scene: 7,
    id: "s07_day2_tease",
    startSec: 21,
    endSec: 24,
    startFrame: 630,
    durationInFrames: 90,
    dramatization: false,
    sfxMarker: "cut_07_calendar_flip",
    caption: "Kal Day 2: AI ka bhi login hota hai!",
  },
  {
    scene: 8,
    id: "s08_cta_shield",
    startSec: 24,
    endSec: 27,
    startFrame: 720,
    durationInFrames: 90,
    dramatization: false,
    sfxMarker: "cut_08_cta_pop",
    caption: "Team ka free AI check chahiye? Comment karo SHIELD.",
  },
];
