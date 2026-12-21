export type GoPhaseId =
  | "foundation"
  | "install"
  | "editor"
  | "practice"
  | "closing";

export interface GoPhasePalette {
  id: GoPhaseId;
  skyTop: string;
  skyBottom: string;
  paperBack: string;
  paperMid: string;
  paperFront: string;
  kraftShadow: string;
  accent: string;
  accentSoft: string;
  glassBg: string;
  glassBorder: string;
  orb1: string;
  orb2: string;
}

export type GoPoseId = "greeting" | "explaining" | "coding" | "success";

export const GOLANG_CONFIG = {
  compositionId: "GolangModul01Tutorial",
  width: 1920,
  height: 1080,
  fps: 30,
  audioBufferSeconds: 0.45,
  transitionDurationFrames: 20,

  // Mixing audio: narasi 100%, BGM ambient super pelan (~5.5%), SFX halus modern
  bgmVolume: 0.055,
  bgmFadeInFrames: 45,
  bgmFadeOutFrames: 60,
  whooshVolume: 0.22,
  popVolume: 0.14,
  chimeVolume: 0.18,

  poses: {
    greeting: "images/golang_modul01/novinaldi_3d_greeting.png",
    explaining: "images/golang_modul01/novinaldi_3d_explaining.png",
    coding: "images/golang_modul01/novinaldi_3d_coding.png",
    success: "images/golang_modul01/novinaldi_3d_success.png",
  } as Record<GoPoseId, string>,
  fallbackPortrait: "images/novinaldi.jpg",
  paperGrainPath: "images/golang_modul01/paper_grain.png",

  bgmPath: "audio/golang_modul01/bgm_golang_ambient.wav",
  sfx: {
    whoosh: "audio/golang_modul01/sfx_glass_whoosh.wav",
    pop: "audio/golang_modul01/sfx_soft_pop.wav",
    chime: "audio/golang_modul01/sfx_code_chime.wav",
  },

  palettes: {
    foundation: {
      id: "foundation",
      skyTop: "#F6F3EC",
      skyBottom: "#E4EFEF",
      paperBack: "#D6EAE9",
      paperMid: "#B2D9DB",
      paperFront: "#87C3C7",
      kraftShadow: "#DDD3C2",
      accent: "#0D7D87",
      accentSoft: "#DCF3F4",
      glassBg: "rgba(255, 253, 249, 0.78)",
      glassBorder: "rgba(255, 255, 255, 0.92)",
      orb1: "#38BDF8",
      orb2: "#14B8A6",
    },
    install: {
      id: "install",
      skyTop: "#F3F6FA",
      skyBottom: "#DFEAFA",
      paperBack: "#CFE0F7",
      paperMid: "#A8C6F0",
      paperFront: "#7BA8E5",
      kraftShadow: "#D5DFED",
      accent: "#1D5FD6",
      accentSoft: "#E0ECFF",
      glassBg: "rgba(255, 254, 252, 0.78)",
      glassBorder: "rgba(255, 255, 255, 0.92)",
      orb1: "#60A5FA",
      orb2: "#06B6D4",
    },
    editor: {
      id: "editor",
      skyTop: "#F2F4F9",
      skyBottom: "#E2E5F7",
      paperBack: "#D6DAF5",
      paperMid: "#B6BCEB",
      paperFront: "#8E96DF",
      kraftShadow: "#D7D8EA",
      accent: "#4F46E5",
      accentSoft: "#E5E7FF",
      glassBg: "rgba(255, 254, 252, 0.78)",
      glassBorder: "rgba(255, 255, 255, 0.92)",
      orb1: "#818CF8",
      orb2: "#2DD4BF",
    },
    practice: {
      id: "practice",
      skyTop: "#F4F6F3",
      skyBottom: "#DFEFE8",
      paperBack: "#CBE6DA",
      paperMid: "#9FD4BE",
      paperFront: "#6FBE9F",
      kraftShadow: "#D3E2D8",
      accent: "#0F8A61",
      accentSoft: "#DCF6EC",
      glassBg: "rgba(255, 254, 250, 0.78)",
      glassBorder: "rgba(255, 255, 255, 0.92)",
      orb1: "#34D399",
      orb2: "#0EA5E9",
    },
    closing: {
      id: "closing",
      skyTop: "#FAF5EB",
      skyBottom: "#F4E5CE",
      paperBack: "#ECD6B4",
      paperMid: "#DFBE8E",
      paperFront: "#C99F67",
      kraftShadow: "#E2D2BA",
      accent: "#B45E1A",
      accentSoft: "#FDECD9",
      glassBg: "rgba(255, 253, 248, 0.80)",
      glassBorder: "rgba(255, 255, 255, 0.94)",
      orb1: "#F59E0B",
      orb2: "#10B981",
    },
  } as Record<GoPhaseId, GoPhasePalette>,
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
