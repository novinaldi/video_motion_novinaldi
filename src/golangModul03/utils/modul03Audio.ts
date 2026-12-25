import subtitlesJson from "../constants/modul03Subtitles.json";
import { MODUL03_CONFIG } from "../constants/modul03Config";

export interface M3WordTiming {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
}

export interface M3SubtitleSceneEntry {
  id: number;
  hasAudio: boolean;
  audioFile: string | null;
  durationSeconds: number;
  wordCount: number;
  stepWeights: number[];
  words: M3WordTiming[];
}

const payload = subtitlesJson as {
  totalEstimatedOrActualSeconds: number;
  scenes: Record<string, M3SubtitleSceneEntry>;
};

export const M3_SUBTITLES: Record<string, M3SubtitleSceneEntry> = payload.scenes;

export function getActiveM3StepFromProgress(
  sceneId: number,
  stepCount: number,
  progress01: number,
): number {
  const safeCount = Math.max(1, stepCount);
  const weights = M3_SUBTITLES[String(sceneId)]?.stepWeights;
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

export function getM3StepFrameRange(
  sceneId: number,
  stepIdx: number,
  stepCount: number,
  baseDurationInFrames: number,
): { startFrame: number; endFrame: number } {
  const safeCount = Math.max(1, stepCount);
  const safeIdx = Math.max(0, Math.min(safeCount - 1, Math.floor(stepIdx)));
  const safeDur = Math.max(1, Number.isFinite(baseDurationInFrames) ? baseDurationInFrames : 1);
  const weights = M3_SUBTITLES[String(sceneId)]?.stepWeights;

  if (!weights || weights.length !== safeCount) {
    const startFrame = Math.floor((safeIdx / safeCount) * safeDur);
    const endFrame = Math.max(
      startFrame + 1,
      Math.floor(((safeIdx + 1) / safeCount) * safeDur),
    );
    return { startFrame, endFrame };
  }

  let startPct = 0;
  for (let i = 0; i < safeIdx; i++) {
    startPct += Number.isFinite(weights[i]) ? weights[i] : 0;
  }
  const w = Number.isFinite(weights[safeIdx]) ? weights[safeIdx] : 1 / safeCount;
  const endPct = Math.min(1, startPct + w);
  const startFrame = Math.floor(startPct * safeDur);
  const endFrame = Math.max(startFrame + 1, Math.floor(endPct * safeDur));
  return { startFrame, endFrame };
}

export function getEstimatedM3SceneFrames(sceneId: number, isLast: boolean): number {
  const secs = M3_SUBTITLES[String(sceneId)]?.durationSeconds ?? 85;
  const baseFrames = Math.ceil(secs * MODUL03_CONFIG.fps);
  return baseFrames + (isLast ? 0 : MODUL03_CONFIG.transitionDurationFrames);
}
