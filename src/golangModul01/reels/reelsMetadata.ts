import { CalculateMetadataFunction, getStaticFiles } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import reelsSubtitlesJson from "./reelsSubtitles.json";
import { GO_REELS_SCENES } from "./reelsData";

export const REELS_WIDTH = 1080;
export const REELS_HEIGHT = 1920;
export const REELS_FPS = 30;
export const REELS_TRANSITION_FRAMES = 15;
export const REELS_AUDIO_BUFFER_SEC = 0.25;

export type GoReelsWord = {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
};

export type GoReelsSubtitleEntry = {
  id: number;
  audioFile: string;
  durationSeconds: number;
  text: string;
  words: GoReelsWord[];
};

const subtitlesData = reelsSubtitlesJson as {
  totalAudioSeconds: number;
  scenes: Record<string, GoReelsSubtitleEntry>;
};

export const REELS_SUBTITLES = subtitlesData.scenes;

export type GoReelsSegment = {
  id: number;
  durationInFrames: number;
  baseDurationInFrames: number;
  audioDurationSeconds: number;
  audio: string;
};

export type GolangReelsVideoProps = {
  segments: GoReelsSegment[];
  transitionDurationFrames: number;
};

export const defaultReelsProps: GolangReelsVideoProps = {
  transitionDurationFrames: REELS_TRANSITION_FRAMES,
  segments: GO_REELS_SCENES.map((scene, index) => {
    const isLast = index === GO_REELS_SCENES.length - 1;
    const entry = REELS_SUBTITLES[String(scene.id)];
    const audioSec = entry?.durationSeconds ?? 11.0;
    const baseFrames = Math.ceil((audioSec + REELS_AUDIO_BUFFER_SEC) * REELS_FPS);
    return {
      id: scene.id,
      durationInFrames: baseFrames + (isLast ? 0 : REELS_TRANSITION_FRAMES),
      baseDurationInFrames: baseFrames,
      audioDurationSeconds: audioSec,
      audio: entry?.audioFile ?? `audio/golang_modul01/reels/reels_${scene.id}.mp3`,
    };
  }),
};

export const reelsTotalFrames = (props: GolangReelsVideoProps): number => {
  const sum = props.segments.reduce((acc, s) => acc + s.durationInFrames, 0);
  const overlap =
    Math.max(0, props.segments.length - 1) * props.transitionDurationFrames;
  return Math.max(1, sum - overlap);
};

export const calculateReelsMetadata: CalculateMetadataFunction<
  GolangReelsVideoProps
> = async () => {
  const files = getStaticFiles();
  const total = GO_REELS_SCENES.length;

  const segments: GoReelsSegment[] = await Promise.all(
    defaultReelsProps.segments.map(async (segment, index) => {
      const isLast = index === total - 1;
      const file = files.find((f) =>
        new RegExp(`^audio/golang_modul01/reels/reels_${segment.id}\\.(mp3|wav)$`, "i").test(
          f.name,
        ),
      );
      if (!file) {
        return segment;
      }

      const seconds = await getAudioDurationInSeconds(file.src);
      if (!Number.isFinite(seconds) || seconds <= 0) {
        return segment;
      }

      const baseFrames = Math.ceil(
        (seconds + REELS_AUDIO_BUFFER_SEC) * REELS_FPS,
      );
      return {
        id: segment.id,
        durationInFrames: baseFrames + (isLast ? 0 : REELS_TRANSITION_FRAMES),
        baseDurationInFrames: baseFrames,
        audioDurationSeconds: seconds,
        audio: file.name,
      };
    }),
  );

  const props: GolangReelsVideoProps = {
    segments,
    transitionDurationFrames: REELS_TRANSITION_FRAMES,
  };
  return {
    props,
    durationInFrames: reelsTotalFrames(props),
  };
};
