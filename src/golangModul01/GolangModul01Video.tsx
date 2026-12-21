import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { cube } from "@remotion/transitions/cube";
import { flip } from "@remotion/transitions/flip";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { GOLANG_CONFIG } from "./constants/golangConfig";
import { GO_SCENES, GoSceneDef } from "./constants/golangLessonsData";
import { GoSegmentDuration, GolangModul01VideoProps } from "./metadata";
import { getActiveStepFromProgress } from "./utils/golangAudio";
import { GoAudioLayer } from "./components/GoAudioLayer";
import { PaperGlass3DStage } from "./components/PaperGlass3DStage";
import { GoVisualDiorama } from "./components/GoVisualDioramas";

const { fontFamily: jakartaFamily } = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

loadMono("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

const GoSceneRenderer: React.FC<{
  scene: GoSceneDef;
  segment: GoSegmentDuration;
}> = ({ scene, segment }) => {
  const frame = useCurrentFrame();
  const palette = GOLANG_CONFIG.palettes[scene.phase];
  const progress01 = frame / Math.max(1, segment.baseDurationInFrames);
  const activeStepIdx = getActiveStepFromProgress(
    scene.id,
    scene.steps.length,
    progress01,
  );
  const audioSrc =
    segment.hasAudio && segment.audio ? staticFile(segment.audio) : null;

  return (
    <PaperGlass3DStage
      scene={scene}
      palette={palette}
      activeStepIdx={activeStepIdx}
      baseDurationInFrames={segment.baseDurationInFrames}
      audioSrc={audioSrc}
      hasAudio={segment.hasAudio}
    >
      <GoVisualDiorama
        scene={scene}
        palette={palette}
        activeStepIdx={activeStepIdx}
        progress01={progress01}
      />
    </PaperGlass3DStage>
  );
};

export const GolangModul01Video: React.FC<GolangModul01VideoProps> = ({
  segments,
  transitionDurationFrames,
}) => {
  const sumSequenceFrames = segments.reduce(
    (acc, s) => acc + s.durationInFrames,
    0,
  );
  const totalOverlap =
    Math.max(0, segments.length - 1) * transitionDurationFrames;
  const totalDurationInFrames = Math.max(1, sumSequenceFrames - totalOverlap);

  const renderTransition = (kind: GoSceneDef["transitionKind"], index: number) => {
    const timing = springTiming({
      config: { damping: 200 },
      durationInFrames: transitionDurationFrames,
    });

    switch (kind) {
      case "cube":
        return (
          <TransitionSeries.Transition
            key={`go-trans-${index}`}
            presentation={cube({ direction: "from-right", perspective: 1700 })}
            timing={timing}
          />
        );
      case "flip":
        return (
          <TransitionSeries.Transition
            key={`go-trans-${index}`}
            presentation={flip({ direction: "from-right", perspective: 1600 })}
            timing={timing}
          />
        );
      case "slide":
        return (
          <TransitionSeries.Transition
            key={`go-trans-${index}`}
            presentation={slide({ direction: "from-right" })}
            timing={timing}
          />
        );
      default:
        return (
          <TransitionSeries.Transition
            key={`go-trans-${index}`}
            presentation={fade()}
            timing={timing}
          />
        );
    }
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: GOLANG_CONFIG.palettes.foundation.skyTop,
        fontFamily: jakartaFamily,
      }}
    >
      <GoAudioLayer
        segments={segments}
        transitionDurationFrames={transitionDurationFrames}
        totalDurationInFrames={totalDurationInFrames}
      />

      <TransitionSeries>
        {segments.map((segment, index) => {
          const scene = GO_SCENES.find((s) => s.id === segment.id);
          if (!scene) return null;
          const isLast = index === segments.length - 1;

          return (
            <React.Fragment key={`go-scene-${segment.id}`}>
              <TransitionSeries.Sequence durationInFrames={segment.durationInFrames}>
                {segment.hasAudio && segment.audio ? (
                  <Audio src={staticFile(segment.audio)} volume={1.0} />
                ) : null}
                <GoSceneRenderer scene={scene} segment={segment} />
              </TransitionSeries.Sequence>

              {!isLast && renderTransition(scene.transitionKind, index)}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
