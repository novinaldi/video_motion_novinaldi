import { getStaticFiles, staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { SceneDurationInfo } from "../../types";
import { SIAKAD_SECURITY_CONFIG } from "../constants/siakadSecurityConfig";
import { SIAKAD_SECURITY_SCENES } from "../constants/siakadSecurityData";
import subtitlesRaw from "../constants/siakadSecuritySubtitles.json";

export interface SiakadWordTiming {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
}

export interface SiakadSubtitleEntry {
  id: number;
  hasAudio: boolean;
  audioFileName: string;
  durationSeconds: number;
  narration: string;
  words: SiakadWordTiming[];
}

export const SIAKAD_SUBTITLES = subtitlesRaw as Record<
  string,
  SiakadSubtitleEntry
>;

const cleanToken = (str: string) =>
  str.toLowerCase().replace(/[.,!?:;"'()—_-]/g, "");

export function getSiakadWordFrame(
  sceneId: number,
  keywords: string[],
  fallbackRatio: number,
  baseDurationInFrames: number,
  fps: number,
  offsetFrames = 0
): number {
  const entry = SIAKAD_SUBTITLES[String(sceneId)];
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

export function getDefaultSiakadSecurityDurations(): {
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
} {
  const fps = SIAKAD_SECURITY_CONFIG.fps;
  const bufferSeconds = SIAKAD_SECURITY_CONFIG.audioBufferSeconds;
  const transitionFrames = SIAKAD_SECURITY_CONFIG.transitionDurationFrames;
  const totalScenes = SIAKAD_SECURITY_SCENES.length;

  const sceneDurations: SceneDurationInfo[] = SIAKAD_SECURITY_SCENES.map(
    (scene, index) => {
      const isLast = index === totalScenes - 1;
      const entry = SIAKAD_SUBTITLES[String(scene.id)];
      const hasAudio = Boolean(entry?.hasAudio && entry?.audioFileName);
      const audioSecs =
        entry?.durationSeconds ?? scene.fallbackDurationSeconds;
      const baseFrames = Math.ceil((audioSecs + bufferSeconds) * fps);
      const durationInFrames = baseFrames + (isLast ? 0 : transitionFrames);

      return {
        id: scene.id,
        durationInFrames,
        baseDurationInFrames: baseFrames,
        hasAudio,
        audioDurationSeconds: audioSecs,
        audioFileName:
          entry?.audioFileName ||
          `audio/siakad_security/voice${scene.id}_clean.wav`,
      };
    }
  );

  const sumSequenceFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalTransitionsOverlap =
    Math.max(0, totalScenes - 1) * transitionFrames;

  return {
    sceneDurations,
    totalDurationInFrames: Math.max(
      1,
      sumSequenceFrames - totalTransitionsOverlap
    ),
  };
}

export async function detectAvailableScreens(): Promise<
  Record<string, boolean>
> {
  const result: Record<string, boolean> = {};
  const availableSet = new Set(getStaticFiles().map((f) => f.name));
  const entries = Object.entries(SIAKAD_SECURITY_CONFIG.screens);

  for (const [key, relPath] of entries) {
    result[key] = availableSet.has(relPath);
  }

  return result;
}

/**
 * Otomatis mendeteksi file audio ter-mastering (voice1_clean.wav..voice7_clean.wav)
 * maupun file mentah (.mp3/.wav/.m4a) di public/audio/siakad_security/.
 */
export async function calculateAllSiakadSecurityDurations(): Promise<{
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
  availableScreens: Record<string, boolean>;
}> {
  const fps = SIAKAD_SECURITY_CONFIG.fps;
  const bufferSeconds = SIAKAD_SECURITY_CONFIG.audioBufferSeconds;
  const transitionFrames = SIAKAD_SECURITY_CONFIG.transitionDurationFrames;
  const totalScenes = SIAKAD_SECURITY_SCENES.length;
  const availableSet = new Set(getStaticFiles().map((f) => f.name));
  const availableScreens = await detectAvailableScreens();

  const sceneDurations: SceneDurationInfo[] = [];

  for (let i = 0; i < totalScenes; i++) {
    const scene = SIAKAD_SECURITY_SCENES[i];
    const isLast = i === totalScenes - 1;
    const entry = SIAKAD_SUBTITLES[String(scene.id)];
    let hasAudio = false;
    let resolvedPath = "";
    let audioSecs = entry?.durationSeconds ?? scene.fallbackDurationSeconds;

    const candidates = [
      ...(entry?.audioFileName ? [entry.audioFileName] : []),
      `audio/siakad_security/voice${scene.id}_clean.wav`,
      `audio/siakad_security/voice${scene.id}.mp3`,
      `audio/siakad_security/voice_${scene.id}.mp3`,
      `audio/siakad_security/voice${scene.id}.wav`,
      `audio/siakad_security/voice_${scene.id}.wav`,
      `audio/siakad_security/voice${scene.id}.m4a`,
      `audio/siakad_security/voice_${scene.id}.m4a`,
    ].filter((v, idx, arr) => Boolean(v) && arr.indexOf(v) === idx);

    for (const candidate of candidates) {
      if (!availableSet.has(candidate)) {
        continue;
      }
      try {
        const dur = await getAudioDurationInSeconds(staticFile(candidate));
        if (typeof dur === "number" && dur > 0 && !Number.isNaN(dur)) {
          hasAudio = true;
          resolvedPath = candidate;
          audioSecs = dur;
          break;
        }
      } catch {
        // Kandidat belum valid, lanjutkan
      }
    }

    const baseFrames = Math.ceil((audioSecs + bufferSeconds) * fps);
    const durationInFrames = baseFrames + (isLast ? 0 : transitionFrames);

    sceneDurations.push({
      id: scene.id,
      durationInFrames,
      baseDurationInFrames: baseFrames,
      hasAudio,
      audioDurationSeconds: audioSecs,
      audioFileName: resolvedPath,
    });
  }

  const sumSequenceFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalTransitionsOverlap =
    Math.max(0, totalScenes - 1) * transitionFrames;

  return {
    sceneDurations,
    totalDurationInFrames: Math.max(
      1,
      sumSequenceFrames - totalTransitionsOverlap
    ),
    availableScreens,
  };
}
