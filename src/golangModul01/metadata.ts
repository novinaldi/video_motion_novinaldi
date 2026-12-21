import { CalculateMetadataFunction, getStaticFiles } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { GOLANG_CONFIG } from "./constants/golangConfig";
import { GO_SCENES } from "./constants/golangLessonsData";
import { getEstimatedSceneFrames } from "./utils/golangAudio";

export const GO_FPS = GOLANG_CONFIG.fps;

export type GoSegmentDuration = {
  id: number;
  durationInFrames: number;
  baseDurationInFrames: number;
  hasAudio: boolean;
  audioDurationSeconds: number;
  audio: string | null;
};

export type GolangModul01VideoProps = {
  segments: GoSegmentDuration[];
  transitionDurationFrames: number;
};

export const defaultGoProps: GolangModul01VideoProps = {
  transitionDurationFrames: GOLANG_CONFIG.transitionDurationFrames,
  segments: GO_SCENES.map((scene, index) => {
    const isLast = index === GO_SCENES.length - 1;
    const totalFrames = getEstimatedSceneFrames(scene.id, isLast);
    const baseFrames =
      totalFrames - (isLast ? 0 : GOLANG_CONFIG.transitionDurationFrames);
    return {
      id: scene.id,
      durationInFrames: totalFrames,
      baseDurationInFrames: baseFrames,
      hasAudio: false,
      audioDurationSeconds: baseFrames / GO_FPS,
      audio: null,
    };
  }),
};

export const goTotalFrames = (props: GolangModul01VideoProps): number => {
  const sum = props.segments.reduce(
    (total, segment) => total + segment.durationInFrames,
    0,
  );
  const overlap =
    Math.max(0, props.segments.length - 1) * props.transitionDurationFrames;
  return Math.max(1, sum - overlap);
};

export const calculateGoMetadata: CalculateMetadataFunction<
  GolangModul01VideoProps
> = async () => {
  const files = getStaticFiles();
  const totalScenes = GO_SCENES.length;
  const transFrames = GOLANG_CONFIG.transitionDurationFrames;

  const segments: GoSegmentDuration[] = await Promise.all(
    defaultGoProps.segments.map(async (segment, index) => {
      const isLast = index === totalScenes - 1;
      const candidates = files.filter((file) =>
        new RegExp(
          `^audio/golang_modul01/voice${segment.id}\\.(mp3|wav)$`,
          "i",
        ).test(file.name),
      );
      if (candidates.length > 1) {
        throw new Error(
          `Audio ganda untuk voice${segment.id}. Pilih MP3 atau WAV saja.`,
        );
      }
      const file = candidates[0];
      if (!file) {
        return segment;
      }

      const seconds = await getAudioDurationInSeconds(file.src);
      if (!Number.isFinite(seconds) || seconds <= 0) {
        throw new Error(`Audio tidak valid: ${file.name}`);
      }

      const baseFrames = Math.ceil(
        (seconds + GOLANG_CONFIG.audioBufferSeconds) * GO_FPS,
      );
      const durationInFrames = baseFrames + (isLast ? 0 : transFrames);

      return {
        id: segment.id,
        durationInFrames,
        baseDurationInFrames: baseFrames,
        hasAudio: true,
        audioDurationSeconds: seconds,
        audio: file.name,
      };
    }),
  );

  const props: GolangModul01VideoProps = {
    segments,
    transitionDurationFrames: transFrames,
  };
  return {
    props,
    durationInFrames: goTotalFrames(props),
  };
};
