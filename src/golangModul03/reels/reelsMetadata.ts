import { CalculateMetadataFunction, getStaticFiles } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import reelsSubtitlesJson from "./reelsSubtitles.json";
import { M3_REELS_SCENES } from "./reelsData";

export const M3_REELS_WIDTH = 1080;
export const M3_REELS_HEIGHT = 1920;
export const M3_REELS_FPS = 30;
export const M3_REELS_TRANSITION_FRAMES = 14;
export const M3_REELS_AUDIO_BUFFER_SEC = 0.25;

export type M3ReelsWord = {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
};

export type M3ReelsSubtitleEntry = {
  id: number;
  hasAudio: boolean;
  audioFile: string | null;
  durationSeconds: number;
  text: string;
  words: M3ReelsWord[];
};

const payload = reelsSubtitlesJson as {
  totalAudioSeconds: number;
  scenes: Record<string, M3ReelsSubtitleEntry>;
};

export const M3_REELS_SUBTITLES = payload.scenes;

export type M3ReelsSegment = {
  id: number;
  durationInFrames: number;
  baseDurationInFrames: number;
  hasAudio: boolean;
  audioDurationSeconds: number;
  audio: string | null;
};

export type GolangModul03ReelsProps = {
  segments: M3ReelsSegment[];
  transitionDurationFrames: number;
};

export const defaultM3ReelsProps: GolangModul03ReelsProps = {
  transitionDurationFrames: M3_REELS_TRANSITION_FRAMES,
  segments: M3_REELS_SCENES.map((scene, index) => {
    const isLast = index === M3_REELS_SCENES.length - 1;
    const entry = M3_REELS_SUBTITLES[String(scene.id)];
    const audioSec = entry?.durationSeconds ?? 11.0;
    const baseFrames = Math.ceil(
      (audioSec + M3_REELS_AUDIO_BUFFER_SEC) * M3_REELS_FPS,
    );
    return {
      id: scene.id,
      durationInFrames: baseFrames + (isLast ? 0 : M3_REELS_TRANSITION_FRAMES),
      baseDurationInFrames: baseFrames,
      hasAudio: entry?.hasAudio ?? scene.id < 5,
      audioDurationSeconds: audioSec,
      audio:
        entry?.audioFile ??
        (scene.id < 5
          ? `audio/golang_modul03/reels/reels_${scene.id}.mp3`
          : null),
    };
  }),
};

export const m3ReelsTotalFrames = (props: GolangModul03ReelsProps): number => {
  const sum = props.segments.reduce((acc, s) => acc + s.durationInFrames, 0);
  const overlap =
    Math.max(0, props.segments.length - 1) * props.transitionDurationFrames;
  return Math.max(1, sum - overlap);
};

export const calculateM3ReelsMetadata: CalculateMetadataFunction<
  GolangModul03ReelsProps
> = async () => {
  const files = getStaticFiles();
  const total = M3_REELS_SCENES.length;

  const segments: M3ReelsSegment[] = await Promise.all(
    defaultM3ReelsProps.segments.map(async (segment, index) => {
      const isLast = index === total - 1;
      const pattern =
        segment.id === 5
          ? /^audio\/golang_modul03\/reels\/reels_cta\.(mp3|wav)$/i
          : new RegExp(
              `^audio/golang_modul03/reels/reels_${segment.id}\\.(mp3|wav)$`,
              "i",
            );

      const file = files.find((f) => pattern.test(f.name));
      if (!file) return segment;

      const seconds = await getAudioDurationInSeconds(file.src);
      if (!Number.isFinite(seconds) || seconds <= 0) return segment;

      const baseFrames = Math.ceil(
        (seconds + M3_REELS_AUDIO_BUFFER_SEC) * M3_REELS_FPS,
      );
      return {
        id: segment.id,
        durationInFrames: baseFrames + (isLast ? 0 : M3_REELS_TRANSITION_FRAMES),
        baseDurationInFrames: baseFrames,
        hasAudio: true,
        audioDurationSeconds: seconds,
        audio: file.name,
      };
    }),
  );

  const props: GolangModul03ReelsProps = {
    segments,
    transitionDurationFrames: M3_REELS_TRANSITION_FRAMES,
  };
  return {
    props,
    durationInFrames: m3ReelsTotalFrames(props),
  };
};
