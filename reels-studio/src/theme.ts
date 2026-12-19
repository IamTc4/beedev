import { loadFont as loadSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";

const sans = loadSans("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const serif = loadSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
});

export const FONT_SANS = sans.fontFamily;
export const FONT_SERIF = serif.fontFamily;

export const THEME = {
  bg: "#F7F9FC",
  dot: "#DFE5F2",
  ink: "#142157",
  inkSoft: "#475569",
  muted: "#94A3B8",
  border: "#E2E8F0",
  blue: "#2563EB",
  navy: "#1E3A8A",
  cyan: "#0891B2",
  green: "#16A34A",
  greenBg: "#F0FDF4",
  red: "#EF4444",
  redBg: "#FFF1F2",
  orange: "#F97316",
  card: "#FFFFFF",
} as const;
