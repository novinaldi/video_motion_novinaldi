import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import {
  TransitionPresentation,
  TransitionSeries,
  springTiming,
} from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { flip } from "@remotion/transitions/flip";
import { fade } from "@remotion/transitions/fade";
import { SceneDurationInfo } from "../types";
import { SiakadOrientation } from "./constants/siakadSecurityConfig";
import { SIAKAD_SECURITY_SCENES } from "./constants/siakadSecurityData";
import { SiakadAudioLayer } from "./components/SiakadAudioLayer";
import { Scene1Opening } from "./scenes/Scene1Opening";
import { Scene2Checkpoint } from "./scenes/Scene2Checkpoint";
import { Scene3AuthGuard } from "./scenes/Scene3AuthGuard";
import { Scene4DashboardFeeder } from "./scenes/Scene4DashboardFeeder";
import { Scene5SessionsAudit } from "./scenes/Scene5SessionsAudit";
import { Scene6QrVerification } from "./scenes/Scene6QrVerification";
import { Scene7PromoClosing } from "./scenes/Scene7PromoClosing";

export type SiakadSecurityCompositionProps = {
  orientation: SiakadOrientation;
  sceneDurations: SceneDurationInfo[];
  transitionDurationFrames: number;
  availableScreens: Record<string, boolean>;
};

const SCENE_COMPONENTS = [
  Scene1Opening,
  Scene2Checkpoint,
  Scene3AuthGuard,
  Scene4DashboardFeeder,
  Scene5SessionsAudit,
  Scene6QrVerification,
  Scene7PromoClosing,
];

export const SiakadSecurityVideo: React.FC<SiakadSecurityCompositionProps> = ({
  orientation,
  sceneDurations,
  transitionDurationFrames,
  availableScreens,
}) => {
  const timing = springTiming({
    config: { damping: 200 },
    durationInFrames: transitionDurationFrames,
  });

  const sumFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalOverlap =
    Math.max(0, sceneDurations.length - 1) * transitionDurationFrames;
  const totalDurationInFrames = Math.max(1, sumFrames - totalOverlap);

  return (
    <AbsoluteFill>
      <SiakadAudioLayer
        sceneDurations={sceneDurations}
        transitionDurationFrames={transitionDurationFrames}
        totalDurationInFrames={totalDurationInFrames}
      />

      <TransitionSeries>
        {SIAKAD_SECURITY_SCENES.map((scene, idx) => {
          const durInfo = sceneDurations[idx];
          const durationInFrames = durInfo?.durationInFrames ?? 360;
          const baseFrames = durInfo?.baseDurationInFrames ?? durationInFrames;
          const hasAudio = Boolean(durInfo?.hasAudio && durInfo?.audioFileName);
          const audioSrc = hasAudio ? staticFile(durInfo.audioFileName) : null;
          const SceneComponent = SCENE_COMPONENTS[idx];

          const presentation = (
            idx % 3 === 0
              ? flip({ direction: "from-right", perspective: 1500 })
              : idx % 3 === 1
              ? slide({ direction: "from-right" })
              : fade()
          ) as unknown as TransitionPresentation<Record<string, unknown>>;

          return (
            <React.Fragment key={scene.id}>
              <TransitionSeries.Sequence durationInFrames={durationInFrames}>
                <SceneComponent
                  scene={scene}
                  orientation={orientation}
                  durationInFrames={baseFrames}
                  audioSrc={audioSrc}
                  hasAudio={hasAudio}
                  availableScreens={availableScreens}
                />
              </TransitionSeries.Sequence>

              {idx < SIAKAD_SECURITY_SCENES.length - 1 && (
                <TransitionSeries.Transition
                  timing={timing}
                  presentation={presentation}
                />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
