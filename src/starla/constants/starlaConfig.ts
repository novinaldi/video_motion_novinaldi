export type StarlaActId = "intro" | "verse1" | "prechorus" | "chorus" | "outro";

export interface StarlaActTheme {
  id: StarlaActId;
  label: string;
  startSec: number;
  skyTop: string;
  skyBottom: string;
  hillBack: string;
  hillMid: string;
  hillFront: string;
  accent: string;
  accentSoft: string;
  cardPaper: string;
  cardKraft: string;
}

export const STARLA_CONFIG = {
  compositionId: "StarlaLaravelStory",
  width: 1080,
  height: 1920,
  fps: 60,
  fallbackDurationSeconds: 73.02,

  audioPath: "audio/starla.MP3",
  profileImagePath: "images/novinaldi.jfif",
  paperGrainPath: "images/starla/paper_grain.png",
  creatorName: "Novinaldi",
  creatorRole: "Laravel Artisan",

  // Color themes that cross-fade smoothly across song acts (no abrupt flashes)
  acts: [
    {
      id: "intro",
      label: "ACT 01 • INTRO AKUSTIK",
      startSec: 0,
      skyTop: "#F9F1E2",
      skyBottom: "#EEDCC0",
      hillBack: "#DFC8A4",
      hillMid: "#CCA87A",
      hillFront: "#B58758",
      accent: "#C25E3B",
      accentSoft: "#FCEAE3",
      cardPaper: "#FFFDF8",
      cardKraft: "#E6D3B3",
    },
    {
      id: "verse1",
      label: "ACT 02 • VERSE • KENANGAN",
      startSec: 14.3,
      skyTop: "#EDF5F6",
      skyBottom: "#D4E8EB",
      hillBack: "#B4D5DA",
      hillMid: "#8ABAC3",
      hillFront: "#5E97A4",
      accent: "#1F6F84",
      accentSoft: "#DFF1F5",
      cardPaper: "#FFFDF9",
      cardKraft: "#D7E6E8",
    },
    {
      id: "prechorus",
      label: "ACT 03 • PRE-CHORUS • PUISI",
      startSec: 33.4,
      skyTop: "#FDF1E8",
      skyBottom: "#F6D9C4",
      hillBack: "#EABFA3",
      hillMid: "#DA9D7B",
      hillFront: "#C37758",
      accent: "#C84B31",
      accentSoft: "#FDE7DF",
      cardPaper: "#FFFDF8",
      cardKraft: "#EAD1BE",
    },
    {
      id: "chorus",
      label: "ACT 04 • CHORUS • HANYA UNTUKMU",
      startSec: 51.0,
      skyTop: "#FBECEB",
      skyBottom: "#F2CEC8",
      hillBack: "#E4AAA3",
      hillMid: "#D1817B",
      hillFront: "#B85959",
      accent: "#BE2F4A",
      accentSoft: "#FDE2E7",
      cardPaper: "#FFFDF9",
      cardKraft: "#E8CBCB",
    },
    {
      id: "outro",
      label: "200 OK • SENT TO STARLA",
      startSec: 69.8,
      skyTop: "#FBF3E4",
      skyBottom: "#F2DFBD",
      hillBack: "#E3C594",
      hillMid: "#CFA46A",
      hillFront: "#B8854B",
      accent: "#B4651D",
      accentSoft: "#FCEFD8",
      cardPaper: "#FFFDF8",
      cardKraft: "#E5D2B2",
    },
  ] as StarlaActTheme[],
} as const;
