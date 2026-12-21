import { staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { SceneDurationInfo } from "../../types";
import { MODUL12_CONFIG } from "../constants/modul12Config";
import { MODUL12_SCENES } from "../constants/modul12Data";
import subtitlesRaw from "../constants/modul12Subtitles.json";

export interface Modul12WordTiming {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
}

export interface Modul12SubtitleEntry {
  id: number;
  hasAudio: boolean;
  audioFileName: string;
  durationSeconds: number;
  narration: string;
  words: Modul12WordTiming[];
}

export const MODUL12_SUBTITLES = subtitlesRaw as Record<
  string,
  Modul12SubtitleEntry
>;

export function getDefaultModul12Durations(): {
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
} {
  const fps = MODUL12_CONFIG.fps;
  const bufferSeconds = MODUL12_CONFIG.audioBufferSeconds;
  const transitionFrames = MODUL12_CONFIG.transitionDurationFrames;
  const totalScenes = MODUL12_SCENES.length;

  const sceneDurations: SceneDurationInfo[] = MODUL12_SCENES.map(
    (scene, index) => {
      const isLast = index === totalScenes - 1;
      const entry = MODUL12_SUBTITLES[String(scene.id)];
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
          entry?.audioFileName || `audio/modul12/voice_${scene.id}.wav`,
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
 * calculateAllModul12Durations:
 * Membaca durasi file suara asli (voice_1..6.wav/.mp3/.m4a) di public/audio/modul12/
 * sekaligus mengecek apakah video demo opsional (demo_app.mp4) tersedia.
 */
export async function calculateAllModul12Durations(): Promise<{
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
  hasDemoVideo: boolean;
}> {
  const fps = MODUL12_CONFIG.fps;
  const bufferSeconds = MODUL12_CONFIG.audioBufferSeconds;
  const transitionFrames = MODUL12_CONFIG.transitionDurationFrames;
  const totalScenes = MODUL12_SCENES.length;

  const sceneDurations: SceneDurationInfo[] = [];

  for (let i = 0; i < totalScenes; i++) {
    const scene = MODUL12_SCENES[i];
    const isLast = i === totalScenes - 1;
    const entry = MODUL12_SUBTITLES[String(scene.id)];
    const fallbackSecs =
      entry?.durationSeconds ?? scene.fallbackDurationSeconds;

    let hasAudio = false;
    let resolvedRelativePath = "";
    let audioSecs = fallbackSecs;

    const candidates = [
      `audio/modul12/voice_${scene.id}.wav`,
      `audio/modul12/voice_${scene.id}.mp3`,
      `audio/modul12/voice_${scene.id}.m4a`,
      `audio/modul12/voice${scene.id}.wav`,
      `audio/modul12/voice${scene.id}.mp3`,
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
        // Lanjut cek format kandidat berikutnya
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

  let hasDemoVideo = false;
  try {
    const res = await fetch(staticFile(MODUL12_CONFIG.optionalDemoVideoPath), {
      method: "HEAD",
    });
    if (res.ok) {
      hasDemoVideo = true;
    }
  } catch {
    hasDemoVideo = false;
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

  return { sceneDurations, totalDurationInFrames, hasDemoVideo };
}
