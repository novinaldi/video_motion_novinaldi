import { staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { VIDEO_CONFIG } from "../../constants/config";
import { SceneDurationInfo } from "../../types";
import subtitlesRaw from "../constants/cbtSubtitles.json";

export interface CbtSubtitleEntry {
  id: number;
  audioFileName: string;
  durationSeconds: number;
  narration: string;
  words: Array<{
    index: number;
    word: string;
    startMs: number;
    endMs: number;
  }>;
}

const SUBTITLES_MAP = subtitlesRaw as Record<string, CbtSubtitleEntry>;
const SCENE_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export function getDefaultCbtSceneDurations(): {
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
} {
  const fps = VIDEO_CONFIG.fps;
  const bufferSeconds = VIDEO_CONFIG.audioBufferSeconds;
  const transitionFrames = VIDEO_CONFIG.transitionDurationFrames;
  const totalScenes = SCENE_IDS.length;

  const sceneDurations: SceneDurationInfo[] = SCENE_IDS.map((id, index) => {
    const isLast = index === totalScenes - 1;
    const entry = SUBTITLES_MAP[String(id)];
    const audioSecs = entry?.durationSeconds ?? 10;
    const effectiveSecs = audioSecs + bufferSeconds;
    const baseFrames = Math.ceil(effectiveSecs * fps);
    const durationInFrames = baseFrames + (isLast ? 0 : transitionFrames);

    return {
      id,
      durationInFrames,
      baseDurationInFrames: baseFrames,
      hasAudio: true,
      audioDurationSeconds: audioSecs,
      audioFileName: `voice${id}.wav`,
    };
  });

  const sumSequenceFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalTransitionsOverlap = Math.max(0, totalScenes - 1) * transitionFrames;
  const totalDurationInFrames = Math.max(1, sumSequenceFrames - totalTransitionsOverlap);

  return { sceneDurations, totalDurationInFrames };
}

export async function calculateAllCbtSceneDurations(): Promise<{
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
}> {
  const fps = VIDEO_CONFIG.fps;
  const bufferSeconds = VIDEO_CONFIG.audioBufferSeconds;
  const transitionFrames = VIDEO_CONFIG.transitionDurationFrames;
  const totalScenes = SCENE_IDS.length;

  const sceneDurations: SceneDurationInfo[] = [];

  for (let i = 0; i < totalScenes; i++) {
    const id = SCENE_IDS[i];
    const isLast = i === totalScenes - 1;
    const wavFileName = `voice${id}.wav`;
    const fallbackSecs = SUBTITLES_MAP[String(id)]?.durationSeconds ?? 10;

    let hasAudio = false;
    let audioSecs = fallbackSecs;

    try {
      const audioUrl = staticFile(`audio/${wavFileName}`);
      const duration = await getAudioDurationInSeconds(audioUrl);
      if (typeof duration === "number" && duration > 0 && !isNaN(duration)) {
        hasAudio = true;
        audioSecs = duration;
      }
    } catch {
      // Gunakan durasi dari metadata JSON jika fetch gagal
      hasAudio = true;
    }

    const effectiveSeconds = audioSecs + bufferSeconds;
    const baseFrames = Math.ceil(effectiveSeconds * fps);
    const durationInFrames = baseFrames + (isLast ? 0 : transitionFrames);

    sceneDurations.push({
      id,
      durationInFrames,
      baseDurationInFrames: baseFrames,
      hasAudio,
      audioDurationSeconds: audioSecs,
      audioFileName: wavFileName,
    });
  }

  const sumSequenceFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalTransitionsOverlap = Math.max(0, totalScenes - 1) * transitionFrames;
  const totalDurationInFrames = Math.max(1, sumSequenceFrames - totalTransitionsOverlap);

  return { sceneDurations, totalDurationInFrames };
}
