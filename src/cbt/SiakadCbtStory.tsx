import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { CompositionProps } from "../types";
import { CbtBackgroundMusic } from "./components/CbtBackgroundMusic";
import { CbtTransitionSound } from "./components/CbtTransitionSound";
import { CBT_SCENES_DATA } from "./constants/cbtScenesData";
import { CbtSceneShell } from "./components/CbtSceneShell";

export const SiakadCbtStory: React.FC<CompositionProps> = ({
  sceneDurations,
  transitionDurationFrames,
}) => {
  const sumSequenceFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalOverlap =
    Math.max(0, sceneDurations.length - 1) * transitionDurationFrames;
  const totalDurationInFrames = Math.max(1, sumSequenceFrames - totalOverlap);

  const renderTransition = (index: number) => {
    const timing = springTiming({
      config: { damping: 200 },
      durationInFrames: transitionDurationFrames,
    });

    const mod = index % 3;
    if (mod === 0) {
      return (
        <TransitionSeries.Transition
          key={`cbt-trans-${index}`}
          presentation={slide({ direction: "from-right" })}
          timing={timing}
        />
      );
    }
    if (mod === 1) {
      return (
        <TransitionSeries.Transition
          key={`cbt-trans-${index}`}
          presentation={wipe({ direction: "from-bottom-left" })}
          timing={timing}
        />
      );
    }
    return (
      <TransitionSeries.Transition
        key={`cbt-trans-${index}`}
        presentation={flip()}
        timing={timing}
      />
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#060B19" }}>
      {/* Backsound dengan fade-in & fade-out lembut agar suara Novinaldi dominan jelas */}
      <CbtBackgroundMusic totalDurationInFrames={totalDurationInFrames} />

      {/* SFX transisi di setiap pergantian antar 12 scene */}
      <CbtTransitionSound
        sceneDurations={sceneDurations}
        transitionDurationFrames={transitionDurationFrames}
      />

      <TransitionSeries>
        {sceneDurations.map((scene, index) => {
          const isLast = index === sceneDurations.length - 1;
          const sceneConfig = CBT_SCENES_DATA.find((c) => c.id === scene.id);

          if (!sceneConfig) return null;

          return (
            <React.Fragment key={`cbt-scene-block-${scene.id}`}>
              <TransitionSeries.Sequence
                durationInFrames={scene.durationInFrames}
              >
                {scene.hasAudio && (
                  <Audio
                    src={staticFile(
                      `audio/${scene.audioFileName || `voice${scene.id}.wav`}`
                    )}
                  />
                )}
                <CbtSceneShell
                  sceneConfig={sceneConfig}
                  durationInfo={scene}
                />
              </TransitionSeries.Sequence>

              {!isLast && renderTransition(index)}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
