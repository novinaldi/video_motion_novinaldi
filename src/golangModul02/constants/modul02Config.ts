export type M2PhaseId =
  | "intro"
  | "variables"
  | "control"
  | "errors"
  | "practice"
  | "closing";

export interface M2PhasePalette {
  id: M2PhaseId;
  skyTop: string;
  skyBottom: string;
  paperBack: string;
  paperMid: string;
  paperFront: string;
  accent: string;
  accentSoft: string;
  glow: string;
  threePrimary: string;
  threeSecondary: string;
}

export const MODUL02_CONFIG = {
  compositionId: "GolangModul02Tutorial",
  width: 1920,
  height: 1080,
  fps: 60,
  audioBufferSeconds: 0.45,
  transitionDurationFrames: 28, // ~0.47s ultra-smooth 60fps transition

  // Audio mix levels
  bgmVolume: 0.05,
  bgmFadeInFrames: 90,
  bgmFadeOutFrames: 120,
  whooshVolume: 0.20,
  chimeVolume: 0.17,
  typingVolume: 0.065, // super lirih tactile mechanical keyboard

  portraitPath: "images/novinaldi.png",
  paperGrainPath: "images/golang_modul02/paper_grain.png",
  bgmPath: "audio/golang_modul02/bgm_modul02_ambient.wav",
  sfx: {
    whoosh: "audio/golang_modul02/sfx_glass_whoosh.wav",
    chime: "audio/golang_modul02/sfx_code_chime.wav",
    typing: "audio/golang_modul02/sfx_mech_typing.wav",
  },

  palettes: {
    intro: {
      id: "intro",
      skyTop: "#071520",
      skyBottom: "#0E2D3D",
      paperBack: "#10374A",
      paperMid: "#154961",
      paperFront: "#1B5E78",
      accent: "#22D3EE",
      accentSoft: "rgba(34, 211, 238, 0.16)",
      glow: "#06B6D4",
      threePrimary: "#22D3EE",
      threeSecondary: "#34D399",
    },
    variables: {
      id: "variables",
      skyTop: "#091829",
      skyBottom: "#122E4D",
      paperBack: "#15365B",
      paperMid: "#1C4875",
      paperFront: "#255C92",
      accent: "#38BDF8",
      accentSoft: "rgba(56, 189, 248, 0.16)",
      glow: "#0EA5E9",
      threePrimary: "#38BDF8",
      threeSecondary: "#818CF8",
    },
    control: {
      id: "control",
      skyTop: "#0F142B",
      skyBottom: "#1D244D",
      paperBack: "#222C5C",
      paperMid: "#2B3972",
      paperFront: "#37498C",
      accent: "#818CF8",
      accentSoft: "rgba(129, 140, 248, 0.18)",
      glow: "#6366F1",
      threePrimary: "#818CF8",
      threeSecondary: "#2DD4BF",
    },
    errors: {
      id: "errors",
      skyTop: "#1A1224",
      skyBottom: "#2F1D3C",
      paperBack: "#362045",
      paperMid: "#472959",
      paperFront: "#5A3370",
      accent: "#FB7185",
      accentSoft: "rgba(251, 113, 133, 0.16)",
      glow: "#F43F5E",
      threePrimary: "#FB7185",
      threeSecondary: "#FBBF24",
    },
    practice: {
      id: "practice",
      skyTop: "#071E1B",
      skyBottom: "#0E352F",
      paperBack: "#124139",
      paperMid: "#175449",
      paperFront: "#1F6B5D",
      accent: "#34D399",
      accentSoft: "rgba(52, 211, 153, 0.16)",
      glow: "#10B981",
      threePrimary: "#34D399",
      threeSecondary: "#22D3EE",
    },
    closing: {
      id: "closing",
      skyTop: "#17160F",
      skyBottom: "#2C2615",
      paperBack: "#352E18",
      paperMid: "#453B1D",
      paperFront: "#5A4C24",
      accent: "#FBBF24",
      accentSoft: "rgba(251, 191, 36, 0.16)",
      glow: "#F59E0B",
      threePrimary: "#FBBF24",
      threeSecondary: "#34D399",
    },
  } as Record<M2PhaseId, M2PhasePalette>,
} as const;

export function withAlpha(color: string, alpha: number): string {
  const clamped = Math.max(0, Math.min(1, alpha));
  const trimmed = color.trim();
  if (trimmed.startsWith("#")) {
    const hex = trimmed.slice(1);
    const full =
      hex.length === 3
        ? hex
            .split("")
            .map((ch) => ch + ch)
            .join("")
        : hex;
    const r = parseInt(full.slice(0, 2), 16) || 0;
    const g = parseInt(full.slice(2, 4), 16) || 0;
    const b = parseInt(full.slice(4, 6), 16) || 0;
    return `rgba(${r}, ${g}, ${b}, ${clamped})`;
  }
  const m = trimmed.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (m) {
    return `rgba(${Math.round(Number(m[1]))}, ${Math.round(
      Number(m[2]),
    )}, ${Math.round(Number(m[3]))}, ${clamped})`;
  }
  return trimmed;
}
