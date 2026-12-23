import subtitlesJson from "../constants/modul02Subtitles.json";
import { MODUL02_CONFIG } from "../constants/modul02Config";

export interface M2WordTiming {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
}

export interface M2SubtitleSceneEntry {
  id: number;
  hasAudio: boolean;
  audioFile: string | null;
  durationSeconds: number;
  wordCount: number;
  stepWeights: number[];
  words: M2WordTiming[];
}

const payload = subtitlesJson as {
  totalEstimatedOrActualSeconds: number;
  scenes: Record<string, M2SubtitleSceneEntry>;
};

export const M2_SUBTITLES: Record<string, M2SubtitleSceneEntry> = payload.scenes;

export function getActiveStepFromProgress(
  sceneId: number,
  stepCount: number,
  progress01: number,
): number {
  const safeCount = Math.max(1, stepCount);
  const weights = M2_SUBTITLES[String(sceneId)]?.stepWeights;
  const p = Math.max(0, Math.min(0.9999, progress01));

  if (!weights || weights.length !== safeCount) {
    return Math.min(safeCount - 1, Math.floor(p * safeCount));
  }

  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i];
    if (p < acc) return i;
  }
  return safeCount - 1;
}

/**
 * Mengembalikan durasi step aktif [startFrame, endFrame] dalam satuan frame lokal scene.
 */
export function getStepFrameRange(
  sceneId: number,
  stepIdx: number,
  stepCount: number,
  baseDurationInFrames: number,
): { startFrame: number; endFrame: number; localProgress: number } {
  const safeCount = Math.max(1, stepCount);
  const weights = M2_SUBTITLES[String(sceneId)]?.stepWeights;
  if (!weights || weights.length !== safeCount) {
    const startFrame = Math.floor((stepIdx / safeCount) * baseDurationInFrames);
    const endFrame = Math.floor(((stepIdx + 1) / safeCount) * baseDurationInFrames);
    return { startFrame, endFrame, localProgress: 0 };
  }

  let startPct = 0;
  for (let i = 0; i < stepIdx; i++) {
    startPct += weights[i];
  }
  const endPct = startPct + weights[stepIdx];
  return {
    startFrame: Math.floor(startPct * baseDurationInFrames),
    endFrame: Math.floor(endPct * baseDurationInFrames),
    localProgress: 0,
  };
}

export function getEstimatedM2SceneFrames(sceneId: number, isLast: boolean): number {
  const secs = M2_SUBTITLES[String(sceneId)]?.durationSeconds ?? 85;
  const baseFrames = Math.ceil(secs * MODUL02_CONFIG.fps);
  return baseFrames + (isLast ? 0 : MODUL02_CONFIG.transitionDurationFrames);
}
