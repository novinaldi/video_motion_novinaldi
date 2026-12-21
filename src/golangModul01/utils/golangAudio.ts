import subtitlesJson from "../constants/golangSubtitles.json";
import { GOLANG_CONFIG } from "../constants/golangConfig";

export interface GoWordTiming {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
}

export interface GoSubtitleSceneEntry {
  id: number;
  hasAudio: boolean;
  audioFile: string | null;
  durationSeconds: number;
  wordCount: number;
  stepWeights: number[];
  words: GoWordTiming[];
}

interface SubtitlesPayload {
  totalEstimatedOrActualSeconds: number;
  scenes: Record<string, GoSubtitleSceneEntry>;
}

const typedPayload = subtitlesJson as SubtitlesPayload;

export const GO_SUBTITLES: Record<string, GoSubtitleSceneEntry> =
  typedPayload.scenes;

/**
 * Menghitung indeks step aktif berdasarkan bobot paragraf naskah (stepWeights),
 * sehingga pergantian materi di layar mengikuti kalimat yang sedang diucapkan.
 */
export function getActiveStepFromProgress(
  sceneId: number,
  stepCount: number,
  progress01: number,
): number {
  const safeCount = Math.max(1, stepCount);
  const entry = GO_SUBTITLES[String(sceneId)];
  const weights = entry?.stepWeights;
  const p = Math.max(0, Math.min(0.9999, progress01));

  if (!weights || weights.length !== safeCount) {
    return Math.min(safeCount - 1, Math.floor(p * safeCount));
  }

  let cumulative = 0;
  for (let i = 0; i < weights.length; i++) {
    cumulative += weights[i];
    if (p < cumulative) {
      return i;
    }
  }
  return safeCount - 1;
}

export function getEstimatedSceneFrames(sceneId: number, isLast: boolean): number {
  const entry = GO_SUBTITLES[String(sceneId)];
  const secs = entry?.durationSeconds ?? 75;
  const baseFrames = Math.ceil(secs * GOLANG_CONFIG.fps);
  return baseFrames + (isLast ? 0 : GOLANG_CONFIG.transitionDurationFrames);
}
