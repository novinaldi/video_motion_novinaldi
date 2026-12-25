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
  const safeIdx = Math.max(0, Math.min(safeCount - 1, Math.floor(stepIdx)));
  const safeDur = Math.max(1, Number.isFinite(baseDurationInFrames) ? baseDurationInFrames : 1);
  const weights = M2_SUBTITLES[String(sceneId)]?.stepWeights;

  if (!weights || weights.length !== safeCount) {
    const startFrame = Math.floor((safeIdx / safeCount) * safeDur);
    const endFrame = Math.max(
      startFrame + 1,
      Math.floor(((safeIdx + 1) / safeCount) * safeDur),
    );
    return { startFrame, endFrame, localProgress: 0 };
  }

  let startPct = 0;
  for (let i = 0; i < safeIdx; i++) {
    startPct += Number.isFinite(weights[i]) ? weights[i] : 0;
  }
  const w = Number.isFinite(weights[safeIdx]) ? weights[safeIdx] : 1 / safeCount;
  const endPct = Math.min(1, startPct + w);
  const startFrame = Math.floor(startPct * safeDur);
  const endFrame = Math.max(startFrame + 1, Math.floor(endPct * safeDur));
  return { startFrame, endFrame, localProgress: 0 };
}

export function getEstimatedM2SceneFrames(sceneId: number, isLast: boolean): number {
  const secs = M2_SUBTITLES[String(sceneId)]?.durationSeconds ?? 85;
  const baseFrames = Math.ceil(secs * MODUL02_CONFIG.fps);
  return baseFrames + (isLast ? 0 : MODUL02_CONFIG.transitionDurationFrames);
}
