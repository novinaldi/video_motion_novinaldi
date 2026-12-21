export interface SceneData {
  id: number;
  badge: string;
  topicTag: string;
  title: string;
  subtitle: string;
  narration: string;
  highlights: string[];
  audioFileName: string;
  fallbackDurationSeconds: number;
  accentColor: "crimson" | "amber" | "cyan" | "gold" | "emerald";
}

export interface SceneDurationInfo {
  id: number;
  /** Durasi efektif sequence di dalam TransitionSeries (termasuk kompensasi overlap transisi) */
  durationInFrames: number;
  /** Durasi murni scene sebelum kompensasi overlap transisi */
  baseDurationInFrames: number;
  hasAudio: boolean;
  audioDurationSeconds: number;
  audioFileName: string;
}

export type CompositionProps = {
  [key: string]: unknown;
  sceneDurations: SceneDurationInfo[];
  transitionDurationFrames: number;
};
