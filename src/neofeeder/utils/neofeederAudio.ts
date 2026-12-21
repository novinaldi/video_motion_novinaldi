import { staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { SceneDurationInfo } from "../../types";
import { NEOFEEDER_CONFIG } from "../constants/neofeederConfig";
import {
  NEOFEEDER_SCENES,
  NeoFeederSubtitleEntry,
} from "../constants/neofeederData";
import subtitlesRaw from "../constants/neofeederSubtitles.json";

export const NEOFEEDER_SUBTITLES = subtitlesRaw as Record<
  string,
  NeoFeederSubtitleEntry
>;

/**
 * Mengembalikan durasi default dari neofeederSubtitles.json / fallback per scene
 */
export function getDefaultNeoFeederDurations(): {
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
} {
  const fps = NEOFEEDER_CONFIG.fps;
  const bufferSeconds = NEOFEEDER_CONFIG.audioBufferSeconds;
  const transitionFrames = NEOFEEDER_CONFIG.transitionDurationFrames;
  const totalScenes = NEOFEEDER_SCENES.length;

  const sceneDurations: SceneDurationInfo[] = NEOFEEDER_SCENES.map(
    (scene, index) => {
      const isLast = index === totalScenes - 1;
      const entry = NEOFEEDER_SUBTITLES[String(scene.id)];
      const hasAudio = Boolean(entry?.hasAudio && entry?.audioFileName);
      const audioSecs = entry?.durationSeconds ?? scene.fallbackDurationSeconds;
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
          entry?.audioFileName || `audio/neofeeder/voice_${scene.id}.wav`,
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
 * calculateMetadata: membaca durasi aktual file voice_1..6 (.wav/.mp3/.m4a)
 * di public/audio/neofeeder/ secara otomatis saat render.
 */
export async function calculateAllNeoFeederDurations(): Promise<{
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
}> {
  const fps = NEOFEEDER_CONFIG.fps;
  const bufferSeconds = NEOFEEDER_CONFIG.audioBufferSeconds;
  const transitionFrames = NEOFEEDER_CONFIG.transitionDurationFrames;
  const totalScenes = NEOFEEDER_SCENES.length;

  const sceneDurations: SceneDurationInfo[] = [];

  for (let i = 0; i < totalScenes; i++) {
    const scene = NEOFEEDER_SCENES[i];
    const isLast = i === totalScenes - 1;
    const entry = NEOFEEDER_SUBTITLES[String(scene.id)];
    const fallbackSecs =
      entry?.durationSeconds ?? scene.fallbackDurationSeconds;

    let hasAudio = false;
    let resolvedRelativePath = "";
    let audioSecs = fallbackSecs;

    const candidates = [
      `audio/neofeeder/voice_${scene.id}.wav`,
      `audio/neofeeder/voice_${scene.id}.mp3`,
      `audio/neofeeder/voice_${scene.id}.m4a`,
      `audio/neofeeder/voice${scene.id}.wav`,
      `audio/neofeeder/voice${scene.id}.mp3`,
      `audio/neofeeder/voice${scene.id}.m4a`,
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
