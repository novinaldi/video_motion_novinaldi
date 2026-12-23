import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { cube } from "@remotion/transitions/cube";
import { flip } from "@remotion/transitions/flip";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { MODUL02_CONFIG } from "./constants/modul02Config";
import { M2_SCENES, M2SceneDef } from "./constants/modul02LessonsData";
import { GolangModul02VideoProps, M2SegmentDuration } from "./metadata";
import { getActiveStepFromProgress } from "./utils/modul02Audio";
import { Modul02AudioLayer } from "./components/Modul02AudioLayer";
import { CinematicRackFocusStage } from "./components/CinematicRackFocusStage";
import { Modul02Diorama } from "./components/Modul02Dioramas";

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

const M2SceneRenderer: React.FC<{
  scene: M2SceneDef;
  segment: M2SegmentDuration;
}> = ({ scene, segment }) => {
  const frame = useCurrentFrame();
  const palette = MODUL02_CONFIG.palettes[scene.phase];
  const progress01 = frame / Math.max(1, segment.baseDurationInFrames);
  const activeStepIdx = getActiveStepFromProgress(
    scene.id,
    scene.steps.length,
    progress01,
  );
  const audioSrc =
    segment.hasAudio && segment.audio ? staticFile(segment.audio) : null;

  return (
    <CinematicRackFocusStage
      scene={scene}
      palette={palette}
      activeStepIdx={activeStepIdx}
      baseDurationInFrames={segment.baseDurationInFrames}
      audioSrc={audioSrc}
      hasAudio={segment.hasAudio}
    >
      <Modul02Diorama
        scene={scene}
        palette={palette}
        activeStepIdx={activeStepIdx}
        baseDurationInFrames={segment.baseDurationInFrames}
      />
    </CinematicRackFocusStage>
  );
};

export const GolangModul02Video: React.FC<GolangModul02VideoProps> = ({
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

  const renderTransition = (kind: M2SceneDef["transitionKind"], index: number) => {
    const timing = springTiming({
      config: { damping: 200 },
      durationInFrames: transitionDurationFrames,
    });

    switch (kind) {
      case "cube":
        return (
          <TransitionSeries.Transition
            key={`m2-trans-${index}`}
            presentation={cube({ direction: "from-right", perspective: 1800 })}
            timing={timing}
          />
        );
      case "flip":
        return (
          <TransitionSeries.Transition
            key={`m2-trans-${index}`}
            presentation={flip({ direction: "from-right", perspective: 1700 })}
            timing={timing}
          />
        );
      case "slide":
        return (
          <TransitionSeries.Transition
            key={`m2-trans-${index}`}
            presentation={slide({ direction: "from-right" })}
            timing={timing}
          />
        );
      default:
        return (
          <TransitionSeries.Transition
            key={`m2-trans-${index}`}
            presentation={fade()}
            timing={timing}
          />
        );
    }
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: MODUL02_CONFIG.palettes.intro.skyTop,
        fontFamily: jakartaFamily,
      }}
    >
      <Modul02AudioLayer
        segments={segments}
        transitionDurationFrames={transitionDurationFrames}
        totalDurationInFrames={totalDurationInFrames}
      />

      <TransitionSeries>
        {segments.map((segment, index) => {
          const scene = M2_SCENES.find((s) => s.id === segment.id);
          if (!scene) return null;
          const isLast = index === segments.length - 1;

          return (
            <React.Fragment key={`m2-scene-${segment.id}`}>
              <TransitionSeries.Sequence durationInFrames={segment.durationInFrames}>
                {segment.hasAudio && segment.audio ? (
                  <Audio src={staticFile(segment.audio)} volume={1.0} />
                ) : null}
                <M2SceneRenderer scene={scene} segment={segment} />
              </TransitionSeries.Sequence>

              {!isLast && renderTransition(scene.transitionKind, index)}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
