import { interpolateColors } from "remotion";
import { STARLA_CONFIG, StarlaActTheme } from "../constants/starlaConfig";

const CROSSFADE_SEC = 2.0;

/**
 * Mengonversi warna hex (#RRGGBB) maupun rgb()/rgba() menjadi string rgba() yang valid.
 * Penting karena interpolateColors() dari Remotion mengembalikan string rgba(...).
 */
export function withAlpha(color: string, alpha: number): string {
  const clamped = Math.max(0, Math.min(1, alpha));
  const trimmed = color.trim();

  if (trimmed.startsWith("#")) {
    const hex = trimmed.slice(1);
    const fullHex =
      hex.length === 3
        ? hex
            .split("")
            .map((ch) => ch + ch)
            .join("")
        : hex;
    const r = parseInt(fullHex.slice(0, 2), 16) || 0;
    const g = parseInt(fullHex.slice(2, 4), 16) || 0;
    const b = parseInt(fullHex.slice(4, 6), 16) || 0;
    return `rgba(${r}, ${g}, ${b}, ${clamped})`;
  }

  const rgbMatch = trimmed.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (rgbMatch) {
    return `rgba(${Math.round(Number(rgbMatch[1]))}, ${Math.round(
      Number(rgbMatch[2])
    )}, ${Math.round(Number(rgbMatch[3]))}, ${clamped})`;
  }

  return trimmed;
}

/**
 * Menginterpolasi seluruh palet warna babak secara super halus (2.0 detik cross-fade)
 * agar transisi suasana visual antar bagian lagu bebas dari kedipan atau kilatan mendadak.
 */
export function getInterpolatedStarlaTheme(currentSec: number): StarlaActTheme {
  const acts = STARLA_CONFIG.acts;
  let activeIdx = 0;

  for (let i = 0; i < acts.length; i++) {
    if (currentSec >= acts[i].startSec) {
      activeIdx = i;
    }
  }

  const current = acts[activeIdx];
  const prev = activeIdx > 0 ? acts[activeIdx - 1] : current;

  if (activeIdx === 0) {
    return current;
  }

  const elapsed = currentSec - current.startSec;
  if (elapsed >= CROSSFADE_SEC) {
    return current;
  }

  const t = Math.max(0, Math.min(1, elapsed / CROSSFADE_SEC));
  // Smoothstep easing for ultra-calm color blending
  const smoothT = t * t * (3 - 2 * t);

  return {
    id: current.id,
    label: current.label,
    startSec: current.startSec,
    skyTop: interpolateColors(smoothT, [0, 1], [prev.skyTop, current.skyTop]),
    skyBottom: interpolateColors(
      smoothT,
      [0, 1],
      [prev.skyBottom, current.skyBottom]
    ),
    hillBack: interpolateColors(
      smoothT,
      [0, 1],
      [prev.hillBack, current.hillBack]
    ),
    hillMid: interpolateColors(
      smoothT,
      [0, 1],
      [prev.hillMid, current.hillMid]
    ),
    hillFront: interpolateColors(
      smoothT,
      [0, 1],
      [prev.hillFront, current.hillFront]
    ),
    accent: interpolateColors(smoothT, [0, 1], [prev.accent, current.accent]),
    accentSoft: interpolateColors(
      smoothT,
      [0, 1],
      [prev.accentSoft, current.accentSoft]
    ),
    cardPaper: interpolateColors(
      smoothT,
      [0, 1],
      [prev.cardPaper, current.cardPaper]
    ),
    cardKraft: interpolateColors(
      smoothT,
      [0, 1],
      [prev.cardKraft, current.cardKraft]
    ),
  };
}
