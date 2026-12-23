import { CalculateMetadataFunction, getStaticFiles } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import reelsSubtitlesJson from "./reelsSubtitles.json";
import { M2_REELS_SCENES } from "./reelsData";

export const M2_REELS_WIDTH = 1080;
export const M2_REELS_HEIGHT = 1920;
export const M2_REELS_FPS = 30;
export const M2_REELS_TRANSITION_FRAMES = 14;
export const M2_REELS_AUDIO_BUFFER_SEC = 0.25;

export type M2ReelsWord = {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
};

export type M2ReelsSubtitleEntry = {
  id: number;
  audioFile: string;
  durationSeconds: number;
  text: string;
  words: M2ReelsWord[];
};

const payload = reelsSubtitlesJson as {
  totalAudioSeconds: number;
  scenes: Record<string, M2ReelsSubtitleEntry>;
};

export const M2_REELS_SUBTITLES = payload.scenes;

export type M2ReelsSegment = {
  id: number;
  durationInFrames: number;
  baseDurationInFrames: number;
  audioDurationSeconds: number;
  audio: string;
};

export type GolangModul02ReelsProps = {
  segments: M2ReelsSegment[];
  transitionDurationFrames: number;
};

export const defaultM2ReelsProps: GolangModul02ReelsProps = {
  transitionDurationFrames: M2_REELS_TRANSITION_FRAMES,
  segments: M2_REELS_SCENES.map((scene, index) => {
    const isLast = index === M2_REELS_SCENES.length - 1;
    const entry = M2_REELS_SUBTITLES[String(scene.id)];
    const audioSec = entry?.durationSeconds ?? 10.0;
    const baseFrames = Math.ceil(
      (audioSec + M2_REELS_AUDIO_BUFFER_SEC) * M2_REELS_FPS,
    );
    return {
      id: scene.id,
      durationInFrames: baseFrames + (isLast ? 0 : M2_REELS_TRANSITION_FRAMES),
      baseDurationInFrames: baseFrames,
      audioDurationSeconds: audioSec,
      audio:
        entry?.audioFile ??
        `audio/golang_modul02/reels/reels_${scene.id}.mp3`,
    };
  }),
};

export const m2ReelsTotalFrames = (props: GolangModul02ReelsProps): number => {
  const sum = props.segments.reduce((acc, s) => acc + s.durationInFrames, 0);
  const overlap =
    Math.max(0, props.segments.length - 1) * props.transitionDurationFrames;
  return Math.max(1, sum - overlap);
};

export const calculateM2ReelsMetadata: CalculateMetadataFunction<
  GolangModul02ReelsProps
> = async () => {
  const files = getStaticFiles();
  const total = M2_REELS_SCENES.length;

  const segments: M2ReelsSegment[] = await Promise.all(
    defaultM2ReelsProps.segments.map(async (segment, index) => {
      const isLast = index === total - 1;
      const file = files.find((f) =>
        new RegExp(
          `^audio/golang_modul02/reels/reels_${segment.id}\\.(mp3|wav)$`,
          "i",
        ).test(f.name),
      );
      if (!file) return segment;

      const seconds = await getAudioDurationInSeconds(file.src);
      if (!Number.isFinite(seconds) || seconds <= 0) return segment;

      const baseFrames = Math.ceil(
        (seconds + M2_REELS_AUDIO_BUFFER_SEC) * M2_REELS_FPS,
      );
      return {
        id: segment.id,
        durationInFrames: baseFrames + (isLast ? 0 : M2_REELS_TRANSITION_FRAMES),
        baseDurationInFrames: baseFrames,
        audioDurationSeconds: seconds,
        audio: file.name,
      };
    }),
  );

  const props: GolangModul02ReelsProps = {
    segments,
    transitionDurationFrames: M2_REELS_TRANSITION_FRAMES,
  };
  return {
    props,
    durationInFrames: m2ReelsTotalFrames(props),
  };
};
