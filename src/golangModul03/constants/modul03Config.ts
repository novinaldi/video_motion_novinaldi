export type M3PhaseId =
  | "intro"
  | "struct"
  | "pointer"
  | "interface"
  | "practice"
  | "closing";

export interface M3PhasePalette {
  id: M3PhaseId;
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

export const MODUL03_CONFIG = {
  compositionId: "GolangModul03Tutorial",
  width: 1920,
  height: 1080,
  fps: 60,
  audioBufferSeconds: 0.45,
  transitionDurationFrames: 28,

  // Audio mix levels
  bgmVolume: 0.05,
  bgmFadeInFrames: 90,
  bgmFadeOutFrames: 120,
  whooshVolume: 0.20,
  chimeVolume: 0.17,
  typingVolume: 0.065,

  portraitPath: "images/novinaldi.png",
  paperGrainPath: "images/golang_modul03/paper_grain.png",
  bgmPath: "audio/golang_modul03/bgm_modul03_ambient.wav",
  sfx: {
    whoosh: "audio/golang_modul03/sfx_glass_whoosh.wav",
    chime: "audio/golang_modul03/sfx_code_chime.wav",
    typing: "audio/golang_modul03/sfx_mech_typing.wav",
  },

  palettes: {
    intro: {
      id: "intro",
      skyTop: "#081226",
      skyBottom: "#102348",
      paperBack: "#132A55",
      paperMid: "#19366B",
      paperFront: "#214685",
      accent: "#38BDF8",
      accentSoft: "rgba(56, 189, 248, 0.16)",
      glow: "#0EA5E9",
      threePrimary: "#38BDF8",
      threeSecondary: "#A78BFA",
    },
    struct: {
      id: "struct",
      skyTop: "#110D28",
      skyBottom: "#22194F",
      paperBack: "#291E5E",
      paperMid: "#342775",
      paperFront: "#423291",
      accent: "#A78BFA",
      accentSoft: "rgba(167, 139, 250, 0.18)",
      glow: "#8B5CF6",
      threePrimary: "#A78BFA",
      threeSecondary: "#38BDF8",
    },
    pointer: {
      id: "pointer",
      skyTop: "#061E19",
      skyBottom: "#0B382E",
      paperBack: "#0F4539",
      paperMid: "#145748",
      paperFront: "#1C6E5B",
      accent: "#34D399",
      accentSoft: "rgba(52, 211, 153, 0.16)",
      glow: "#10B981",
      threePrimary: "#34D399",
      threeSecondary: "#FBBF24",
    },
    interface: {
      id: "interface",
      skyTop: "#1E1022",
      skyBottom: "#381B3E",
      paperBack: "#411F48",
      paperMid: "#53275B",
      paperFront: "#693272",
      accent: "#FB7185",
      accentSoft: "rgba(251, 113, 133, 0.18)",
      glow: "#F43F5E",
      threePrimary: "#FB7185",
      threeSecondary: "#38BDF8",
    },
    practice: {
      id: "practice",
      skyTop: "#071A24",
      skyBottom: "#0D3244",
      paperBack: "#113D52",
      paperMid: "#174E68",
      paperFront: "#1F6282",
      accent: "#2DD4BF",
      accentSoft: "rgba(45, 212, 191, 0.16)",
      glow: "#14B8A6",
      threePrimary: "#2DD4BF",
      threeSecondary: "#FBBF24",
    },
    closing: {
      id: "closing",
      skyTop: "#18150D",
      skyBottom: "#2E2716",
      paperBack: "#382F19",
      paperMid: "#473C20",
      paperFront: "#5A4C28",
      accent: "#FBBF24",
      accentSoft: "rgba(251, 191, 36, 0.16)",
      glow: "#F59E0B",
      threePrimary: "#FBBF24",
      threeSecondary: "#34D399",
    },
  } as Record<M3PhaseId, M3PhasePalette>,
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
