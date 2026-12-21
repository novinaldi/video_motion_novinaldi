import { staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { SceneDurationInfo } from "../../types";
import { SENIOR_DEV_CONFIG } from "../constants/seniorDevConfig";
import { SENIOR_DEV_SCENES } from "../constants/seniorDevData";
import subtitlesRaw from "../constants/seniorDevSubtitles.json";

export interface SeniorDevWordTiming {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
}

export interface SeniorDevSubtitleEntry {
  id: number;
  hasAudio: boolean;
  audioFileName: string;
  durationSeconds: number;
  narration: string;
  words: SeniorDevWordTiming[];
}

export const SENIOR_DEV_SUBTITLES = subtitlesRaw as Record<
  string,
  SeniorDevSubtitleEntry
>;

/**
 * Mengembalikan durasi default dari seniorDevSubtitles.json / fallback per scene
 */
export function getDefaultSeniorDevDurations(): {
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
} {
  const fps = SENIOR_DEV_CONFIG.fps;
  const bufferSeconds = SENIOR_DEV_CONFIG.audioBufferSeconds;
  const transitionFrames = SENIOR_DEV_CONFIG.transitionDurationFrames;
  const totalScenes = SENIOR_DEV_SCENES.length;

  const sceneDurations: SceneDurationInfo[] = SENIOR_DEV_SCENES.map(
    (scene, index) => {
      const isLast = index === totalScenes - 1;
      const entry = SENIOR_DEV_SUBTITLES[String(scene.id)];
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
        audioFileName: entry?.audioFileName || `voice_${scene.id}.wav`,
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
 * calculateMetadata: membaca durasi aktual voice_1.wav s/d voice_6.wav secara otomatis
 * (mendukung folder audio/senior_dev/ maupun audio/ langsung, serta ekstensi .wav/.mp3/.m4a).
 */
export async function calculateAllSeniorDevDurations(): Promise<{
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
}> {
  const fps = SENIOR_DEV_CONFIG.fps;
  const bufferSeconds = SENIOR_DEV_CONFIG.audioBufferSeconds;
  const transitionFrames = SENIOR_DEV_CONFIG.transitionDurationFrames;
  const totalScenes = SENIOR_DEV_SCENES.length;

  const sceneDurations: SceneDurationInfo[] = [];

  for (let i = 0; i < totalScenes; i++) {
    const scene = SENIOR_DEV_SCENES[i];
    const isLast = i === totalScenes - 1;
    const entry = SENIOR_DEV_SUBTITLES[String(scene.id)];
    const fallbackSecs =
      entry?.durationSeconds ?? scene.fallbackDurationSeconds;

    let hasAudio = false;
    let resolvedRelativePath = "";
    let audioSecs = fallbackSecs;

    const candidates = [
      `audio/voice_${scene.id}.wav`,
      `audio/voice_${scene.id}.mp3`,
      `audio/voice_${scene.id}.m4a`,
      `audio/senior_dev/voice_${scene.id}.wav`,
      `audio/senior_dev/voice_${scene.id}.mp3`,
    ];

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
