import { staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { SceneDurationInfo } from "../../types";
import { MODUL13_CONFIG } from "../constants/modul13Config";
import { MODUL13_SCENES } from "../constants/modul13Data";
import subtitlesRaw from "../constants/modul13Subtitles.json";
import { WordTimingItem } from "../components/AlgrafikaWordCaption";

export interface Modul13SubtitleEntry {
  id: number;
  hasAudio: boolean;
  audioFileName: string;
  durationSeconds: number;
  narration: string;
  words: WordTimingItem[];
}

export const MODUL13_SUBTITLES = subtitlesRaw as Record<
  string,
  Modul13SubtitleEntry
>;

const cleanToken = (str: string) =>
  str.toLowerCase().replace(/[.,!?:;"'()—_-]/g, "");

/**
 * Mengembalikan frame kemunculan kata kunci tertentu di dalam sebuah scene
 * berdasarkan timestamp audio asli di modul13Subtitles.json.
 */
export function getWordFrame(
  sceneId: number,
  keywords: string[],
  fallbackRatio: number,
  baseDurationInFrames: number,
  fps: number,
  offsetFrames = 0
): number {
  const entry = MODUL13_SUBTITLES[String(sceneId)];
  const words = entry?.words ?? [];
  const cleanedKeys = keywords.map(cleanToken).filter(Boolean);

  if (words.length > 0 && cleanedKeys.length > 0) {
    const match = words.find((w) => {
      const token = cleanToken(w.word);
      return cleanedKeys.some((k) => token.includes(k));
    });
    if (match) {
      const target = Math.round((match.startMs / 1000) * fps) + offsetFrames;
      return Math.max(0, Math.min(baseDurationInFrames - 12, target));
    }
  }

  return Math.max(
    0,
    Math.min(
      baseDurationInFrames - 12,
      Math.round(baseDurationInFrames * fallbackRatio) + offsetFrames
    )
  );
}

export function getDefaultModul13Durations(): {
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
} {
  const fps = MODUL13_CONFIG.fps;
  const bufferSeconds = MODUL13_CONFIG.audioBufferSeconds;
  const transitionFrames = MODUL13_CONFIG.transitionDurationFrames;
  const totalScenes = MODUL13_SCENES.length;

  const sceneDurations: SceneDurationInfo[] = MODUL13_SCENES.map(
    (scene, index) => {
      const isLast = index === totalScenes - 1;
      const entry = MODUL13_SUBTITLES[String(scene.id)];
      const hasAudio = Boolean(entry?.hasAudio && entry?.audioFileName);
      const audioSecs =
        entry?.durationSeconds ?? scene.fallbackDurationSeconds;
      const effectiveSecs = audioSecs + bufferSeconds;
      const baseFrames = Math.ceil(effectiveSecs * fps);
      const durationInFrames = baseFrames + (isLast ? 0 : transitionFrames);

      return {
        id: scene.id,
        durationInFrames,
        baseDurationInFrames: baseFrames,
        hasAudio,
        audioDurationSeconds: audioSecs,
        audioFileName:
          entry?.audioFileName || `audio/modul13/voice${scene.id}_clean.wav`,
      };
    }
  );

  const sumSequenceFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalTransitionsOverlap =
    Math.max(0, totalScenes - 1) * transitionFrames;
  const totalDurationInFrames = Math.max(
    1,
    sumSequenceFrames - totalTransitionsOverlap
  );

  return { sceneDurations, totalDurationInFrames };
}

/**
 * calculateAllModul13Durations:
 * Memprioritaskan audioFileName yang sudah dimastering oleh prepare_modul13_audio.py
 * (voice1_clean.wav..voice6_clean.wav) agar cepat dan tanpa log 404.
 */
export async function calculateAllModul13Durations(): Promise<{
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
}> {
  const fps = MODUL13_CONFIG.fps;
  const bufferSeconds = MODUL13_CONFIG.audioBufferSeconds;
  const transitionFrames = MODUL13_CONFIG.transitionDurationFrames;
  const totalScenes = MODUL13_SCENES.length;

  const sceneDurations: SceneDurationInfo[] = [];

  for (let i = 0; i < totalScenes; i++) {
    const scene = MODUL13_SCENES[i];
    const isLast = i === totalScenes - 1;
    const entry = MODUL13_SUBTITLES[String(scene.id)];
    const fallbackSecs =
      entry?.durationSeconds ?? scene.fallbackDurationSeconds;

    let hasAudio = false;
    let resolvedRelativePath = "";
    let audioSecs = fallbackSecs;

    const candidates = [
      ...(entry?.audioFileName ? [entry.audioFileName] : []),
      `audio/modul13/voice${scene.id}_clean.wav`,
      `audio/modul13/voice${scene.id}.wav`,
      `audio/modul13/voice_${scene.id}.wav`,
      `audio/modul13/voice${scene.id}.mp3`,
      `audio/modul13/voice_${scene.id}.mp3`,
    ].filter((v, idx, arr) => Boolean(v) && arr.indexOf(v) === idx);

    for (const candidate of candidates) {
      try {
        const url = staticFile(candidate);
        const dur = await getAudioDurationInSeconds(url);
        if (typeof dur === "number" && dur > 0 && !Number.isNaN(dur)) {
          hasAudio = true;
          resolvedRelativePath = candidate;
          audioSecs = dur;
          break;
        }
      } catch {
        // Coba kandidat berikutnya
      }
    }

    const effectiveSecs = audioSecs + bufferSeconds;
    const baseFrames = Math.ceil(effectiveSecs * fps);
    const durationInFrames = baseFrames + (isLast ? 0 : transitionFrames);

    sceneDurations.push({
      id: scene.id,
      durationInFrames,
      baseDurationInFrames: baseFrames,
      hasAudio,
      audioDurationSeconds: audioSecs,
      audioFileName: resolvedRelativePath,
    });
  }

  const sumSequenceFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalTransitionsOverlap =
    Math.max(0, totalScenes - 1) * transitionFrames;
  const totalDurationInFrames = Math.max(
    1,
    sumSequenceFrames - totalTransitionsOverlap
  );

  return { sceneDurations, totalDurationInFrames };
}
