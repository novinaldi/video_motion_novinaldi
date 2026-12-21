import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { cube } from "@remotion/transitions/cube";
import { flip } from "@remotion/transitions/flip";
import { fade } from "@remotion/transitions/fade";
import { CompositionProps, SceneDurationInfo } from "../types";
import { SeniorDevAudioLayer } from "./components/SeniorDevAudioLayer";
import { Scene1Opening } from "./scenes/Scene1Opening";
import { Scene2FamilyDeadline } from "./scenes/Scene2FamilyDeadline";
import { Scene3SeminarPrep } from "./scenes/Scene3SeminarPrep";
import { Scene4BugHunt } from "./scenes/Scene4BugHunt";
import { Scene5AiCopilot } from "./scenes/Scene5AiCopilot";
import { Scene6Outro } from "./scenes/Scene6Outro";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

export const SeniorDevStory: React.FC<CompositionProps> = ({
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

  const renderScene = (id: number, durationInfo: SceneDurationInfo) => {
    switch (id) {
      case 1:
        return <Scene1Opening durationInfo={durationInfo} />;
      case 2:
        return <Scene2FamilyDeadline durationInfo={durationInfo} />;
      case 3:
        return <Scene3SeminarPrep durationInfo={durationInfo} />;
      case 4:
        return <Scene4BugHunt durationInfo={durationInfo} />;
      case 5:
        return <Scene5AiCopilot durationInfo={durationInfo} />;
      case 6:
        return <Scene6Outro durationInfo={durationInfo} />;
      default:
        return null;
    }
  };

  // Variasi transisi modern & profesional berbasis springTiming
  const renderTransition = (index: number) => {
    const timing = springTiming({
      config: { damping: 200 },
      durationInFrames: transitionDurationFrames,
    });

    switch (index) {
      case 0:
        return (
          <TransitionSeries.Transition
            key={`sdev-trans-${index}`}
            presentation={slide({ direction: "from-right" })}
            timing={timing}
          />
        );
      case 1:
        return (
          <TransitionSeries.Transition
            key={`sdev-trans-${index}`}
            presentation={wipe({ direction: "from-bottom-left" })}
            timing={timing}
          />
        );
      case 2:
        return (
          <TransitionSeries.Transition
            key={`sdev-trans-${index}`}
            presentation={cube({ direction: "from-right", perspective: 1600 })}
            timing={timing}
          />
        );
      case 3:
        return (
          <TransitionSeries.Transition
            key={`sdev-trans-${index}`}
            presentation={flip({ direction: "from-right", perspective: 1400 })}
            timing={timing}
          />
        );
      default:
        return (
          <TransitionSeries.Transition
            key={`sdev-trans-${index}`}
            presentation={fade()}
            timing={timing}
          />
        );
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#070B16", fontFamily }}>
      {/* 1. Global BGM (Fade-In & Fade-Out) + Transition Whoosh SFX */}
      <SeniorDevAudioLayer
        sceneDurations={sceneDurations}
        transitionDurationFrames={transitionDurationFrames}
        totalDurationInFrames={totalDurationInFrames}
      />

      {/* 2. Rangkaian 6 Scene Storytelling dengan Transisi Modern */}
      <TransitionSeries>
        {sceneDurations.map((scene, index) => {
          const isLast = index === sceneDurations.length - 1;
          return (
            <React.Fragment key={`sdev-scene-${scene.id}`}>
              <TransitionSeries.Sequence
                durationInFrames={scene.durationInFrames}
              >
                {scene.hasAudio && scene.audioFileName && (
                  <Audio src={staticFile(scene.audioFileName)} volume={1.0} />
                )}
                {renderScene(scene.id, scene)}
              </TransitionSeries.Sequence>

              {!isLast && renderTransition(index)}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
