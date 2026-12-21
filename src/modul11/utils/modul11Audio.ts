import { staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { SceneDurationInfo } from "../../types";
import { MODUL11_CONFIG } from "../constants/modul11Config";
import { MODUL11_PARTS } from "../constants/modul11Data";
import subtitlesRaw from "../constants/modul11Subtitles.json";

export interface Modul11WordTiming {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
}

export interface Modul11SubtitleEntry {
  id: number;
  hasAudio: boolean;
  audioFileName: string;
  durationSeconds: number;
  narration: string;
  words: Modul11WordTiming[];
}

export const MODUL11_SUBTITLES = subtitlesRaw as Record<
  string,
  Modul11SubtitleEntry
>;

export function getDefaultModul11Durations(): {
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
} {
  const fps = MODUL11_CONFIG.fps;
  const bufferSeconds = MODUL11_CONFIG.audioBufferSeconds;
  const transitionFrames = MODUL11_CONFIG.transitionDurationFrames;
  const totalParts = MODUL11_PARTS.length;

  const sceneDurations: SceneDurationInfo[] = MODUL11_PARTS.map(
    (part, index) => {
      const isLast = index === totalParts - 1;
      const entry = MODUL11_SUBTITLES[String(part.id)];
      const hasAudio = Boolean(entry?.hasAudio && entry?.audioFileName);
      const audioSecs =
        entry?.durationSeconds ?? part.fallbackDurationSeconds;
      const effectiveSecs = audioSecs + bufferSeconds;
      const baseFrames = Math.ceil(effectiveSecs * fps);
      const durationInFrames = baseFrames + (isLast ? 0 : transitionFrames);

      return {
        id: part.id,
        durationInFrames,
        baseDurationInFrames: baseFrames,
        hasAudio,
        audioDurationSeconds: audioSecs,
        audioFileName: entry?.audioFileName || "",
      };
    }
  );

  const sumSequenceFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalTransitionsOverlap =
    Math.max(0, totalParts - 1) * transitionFrames;
  const totalDurationInFrames = Math.max(
    1,
    sumSequenceFrames - totalTransitionsOverlap
  );

  return { sceneDurations, totalDurationInFrames };
}

export async function calculateAllModul11Durations(): Promise<{
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
}> {
  const fps = MODUL11_CONFIG.fps;
  const bufferSeconds = MODUL11_CONFIG.audioBufferSeconds;
  const transitionFrames = MODUL11_CONFIG.transitionDurationFrames;
  const totalParts = MODUL11_PARTS.length;

  const sceneDurations: SceneDurationInfo[] = [];

  for (let i = 0; i < totalParts; i++) {
    const part = MODUL11_PARTS[i];
    const isLast = i === totalParts - 1;
    const entry = MODUL11_SUBTITLES[String(part.id)];
    const fallbackSecs =
      entry?.durationSeconds ?? part.fallbackDurationSeconds;

    let hasAudio = false;
    let audioFileName = entry?.audioFileName || "";
    let audioSecs = fallbackSecs;

    const candidates = audioFileName
      ? [audioFileName]
      : [`voice${part.id}.wav`, `voice${part.id}.mp3`, `voice${part.id}.m4a`];

    for (const candidate of candidates) {
      try {
        const url = staticFile(`audio/${candidate}`);
        const dur = await getAudioDurationInSeconds(url);
        if (typeof dur === "number" && dur > 0 && !Number.isNaN(dur)) {
          hasAudio = true;
          audioFileName = candidate;
          audioSecs = dur;
          break;
        }
      } catch {
        // File tidak ditemukan, coba kandidat ekstensi berikutnya
      }
    }

    const effectiveSecs = audioSecs + bufferSeconds;
    const baseFrames = Math.ceil(effectiveSecs * fps);
    const durationInFrames = baseFrames + (isLast ? 0 : transitionFrames);

    sceneDurations.push({
      id: part.id,
      durationInFrames,
      baseDurationInFrames: baseFrames,
      hasAudio,
      audioDurationSeconds: audioSecs,
      audioFileName: hasAudio ? audioFileName : "",
    });
  }

  const sumSequenceFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalTransitionsOverlap =
    Math.max(0, totalParts - 1) * transitionFrames;
  const totalDurationInFrames = Math.max(
    1,
    sumSequenceFrames - totalTransitionsOverlap
  );

  return { sceneDurations, totalDurationInFrames };
}
