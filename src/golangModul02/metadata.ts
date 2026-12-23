import { CalculateMetadataFunction, getStaticFiles } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { MODUL02_CONFIG } from "./constants/modul02Config";
import { M2_SCENES } from "./constants/modul02LessonsData";
import { getEstimatedM2SceneFrames } from "./utils/modul02Audio";

export const M2_FPS = MODUL02_CONFIG.fps;

export type M2SegmentDuration = {
  id: number;
  durationInFrames: number;
  baseDurationInFrames: number;
  hasAudio: boolean;
  audioDurationSeconds: number;
  audio: string | null;
};

export type GolangModul02VideoProps = {
  segments: M2SegmentDuration[];
  transitionDurationFrames: number;
};

export const defaultM2Props: GolangModul02VideoProps = {
  transitionDurationFrames: MODUL02_CONFIG.transitionDurationFrames,
  segments: M2_SCENES.map((scene, index) => {
    const isLast = index === M2_SCENES.length - 1;
    const total = getEstimatedM2SceneFrames(scene.id, isLast);
    const base =
      total - (isLast ? 0 : MODUL02_CONFIG.transitionDurationFrames);
    return {
      id: scene.id,
      durationInFrames: total,
      baseDurationInFrames: base,
      hasAudio: false,
      audioDurationSeconds: base / M2_FPS,
      audio: null,
    };
  }),
};

export const m2TotalFrames = (props: GolangModul02VideoProps): number => {
  const sum = props.segments.reduce((acc, s) => acc + s.durationInFrames, 0);
  const overlap =
    Math.max(0, props.segments.length - 1) * props.transitionDurationFrames;
  return Math.max(1, sum - overlap);
};

export const calculateM2Metadata: CalculateMetadataFunction<
  GolangModul02VideoProps
> = async () => {
  const files = getStaticFiles();
  const totalScenes = M2_SCENES.length;
  const transFrames = MODUL02_CONFIG.transitionDurationFrames;

  const segments: M2SegmentDuration[] = await Promise.all(
    defaultM2Props.segments.map(async (segment, index) => {
      const isLast = index === totalScenes - 1;
      const candidates = files.filter((file) =>
        new RegExp(
          `^audio/golang_modul02/voice${segment.id}\\.(mp3|wav)$`,
          "i",
        ).test(file.name),
      );
      if (candidates.length > 1) {
        throw new Error(
          `Audio ganda untuk voice${segment.id} Modul 02. Pilih MP3 atau WAV saja.`,
        );
      }
      const file = candidates[0];
      if (!file) return segment;

      const seconds = await getAudioDurationInSeconds(file.src);
      if (!Number.isFinite(seconds) || seconds <= 0) {
        throw new Error(`Audio tidak valid: ${file.name}`);
      }

      const baseFrames = Math.ceil(
        (seconds + MODUL02_CONFIG.audioBufferSeconds) * M2_FPS,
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

  const props: GolangModul02VideoProps = {
    segments,
    transitionDurationFrames: transFrames,
  };
  return {
    props,
    durationInFrames: m2TotalFrames(props),
  };
};
