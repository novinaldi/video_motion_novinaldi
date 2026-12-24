import { CalculateMetadataFunction, getStaticFiles } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { MODUL03_CONFIG } from "./constants/modul03Config";
import { M3_SCENES } from "./constants/modul03LessonsData";
import { getEstimatedM3SceneFrames } from "./utils/modul03Audio";

export const M3_FPS = MODUL03_CONFIG.fps;

export type M3SegmentDuration = {
  id: number;
  durationInFrames: number;
  baseDurationInFrames: number;
  hasAudio: boolean;
  audioDurationSeconds: number;
  audio: string | null;
};

export type GolangModul03VideoProps = {
  segments: M3SegmentDuration[];
  transitionDurationFrames: number;
};

export const defaultM3Props: GolangModul03VideoProps = {
  transitionDurationFrames: MODUL03_CONFIG.transitionDurationFrames,
  segments: M3_SCENES.map((scene, index) => {
    const isLast = index === M3_SCENES.length - 1;
    const total = getEstimatedM3SceneFrames(scene.id, isLast);
    const base = total - (isLast ? 0 : MODUL03_CONFIG.transitionDurationFrames);
    return {
      id: scene.id,
      durationInFrames: total,
      baseDurationInFrames: base,
      hasAudio: false,
      audioDurationSeconds: base / M3_FPS,
      audio: null,
    };
  }),
};

export const m3TotalFrames = (props: GolangModul03VideoProps): number => {
  const sum = props.segments.reduce((acc, s) => acc + s.durationInFrames, 0);
  const overlap =
    Math.max(0, props.segments.length - 1) * props.transitionDurationFrames;
  return Math.max(1, sum - overlap);
};

export const calculateM3Metadata: CalculateMetadataFunction<
  GolangModul03VideoProps
> = async () => {
  const files = getStaticFiles();
  const totalScenes = M3_SCENES.length;
  const transFrames = MODUL03_CONFIG.transitionDurationFrames;

  const segments: M3SegmentDuration[] = await Promise.all(
    defaultM3Props.segments.map(async (segment, index) => {
      const isLast = index === totalScenes - 1;
      const candidates = files.filter((file) =>
        new RegExp(
          `^audio/golang_modul03/voice${segment.id}\\.(mp3|wav)$`,
          "i",
        ).test(file.name),
      );
      if (candidates.length > 1) {
        throw new Error(
          `Audio ganda untuk voice${segment.id} Modul 03. Pilih MP3 atau WAV saja.`,
        );
      }
      const file = candidates[0];
      if (!file) return segment;

      const seconds = await getAudioDurationInSeconds(file.src);
      if (!Number.isFinite(seconds) || seconds <= 0) {
        throw new Error(`Audio tidak valid: ${file.name}`);
      }

      const baseFrames = Math.ceil(
        (seconds + MODUL03_CONFIG.audioBufferSeconds) * M3_FPS,
      );
      return {
        id: segment.id,
        durationInFrames: baseFrames + (isLast ? 0 : transFrames),
        baseDurationInFrames: baseFrames,
        hasAudio: true,
        audioDurationSeconds: seconds,
        audio: file.name,
      };
    }),
  );

  const props: GolangModul03VideoProps = {
    segments,
    transitionDurationFrames: transFrames,
  };
  return {
    props,
    durationInFrames: m3TotalFrames(props),
  };
};
