import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { flip } from "@remotion/transitions/flip";
import { cube } from "@remotion/transitions/cube";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { fade } from "@remotion/transitions/fade";
import { CompositionProps, SceneDurationInfo } from "../types";
import { NeoFeederAudioLayer } from "./components/NeoFeederAudioLayer";
import { Scene1Intro3D } from "./scenes/Scene1Intro3D";
import { Scene2PatchBackup3D } from "./scenes/Scene2PatchBackup3D";
import { Scene3DockerMigration3D } from "./scenes/Scene3DockerMigration3D";
import { Scene4DevPlotTwist3D } from "./scenes/Scene4DevPlotTwist3D";
import { Scene5LiveSolution3D } from "./scenes/Scene5LiveSolution3D";
import { Scene6Outro3D } from "./scenes/Scene6Outro3D";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

export const NeoFeederStory: React.FC<CompositionProps> = ({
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
        return <Scene1Intro3D durationInfo={durationInfo} />;
      case 2:
        return <Scene2PatchBackup3D durationInfo={durationInfo} />;
      case 3:
        return <Scene3DockerMigration3D durationInfo={durationInfo} />;
      case 4:
        return <Scene4DevPlotTwist3D durationInfo={durationInfo} />;
      case 5:
        return <Scene5LiveSolution3D durationInfo={durationInfo} />;
      case 6:
        return <Scene6Outro3D durationInfo={durationInfo} />;
      default:
        return null;
    }
  };

  // Transisi 3D Paper-Flip & Cube yang menonjolkan kedalaman diorama
  const renderTransition = (index: number) => {
    const timing = springTiming({
      config: { damping: 200 },
      durationInFrames: transitionDurationFrames,
    });

    switch (index) {
      case 0:
        return (
          <TransitionSeries.Transition
            key={`nf-trans-${index}`}
            presentation={flip({ direction: "from-right", perspective: 1500 })}
            timing={timing}
          />
        );
      case 1:
        return (
          <TransitionSeries.Transition
            key={`nf-trans-${index}`}
            presentation={cube({ direction: "from-right", perspective: 1600 })}
            timing={timing}
          />
        );
      case 2:
        return (
          <TransitionSeries.Transition
            key={`nf-trans-${index}`}
            presentation={slide({ direction: "from-bottom" })}
            timing={timing}
          />
        );
      case 3:
        return (
          <TransitionSeries.Transition
            key={`nf-trans-${index}`}
            presentation={wipe({ direction: "from-bottom-left" })}
            timing={timing}
          />
        );
      default:
        return (
          <TransitionSeries.Transition
            key={`nf-trans-${index}`}
            presentation={fade()}
            timing={timing}
          />
        );
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#E7D8BE", fontFamily }}>
      <NeoFeederAudioLayer
        sceneDurations={sceneDurations}
        transitionDurationFrames={transitionDurationFrames}
        totalDurationInFrames={totalDurationInFrames}
      />

      <TransitionSeries>
        {sceneDurations.map((scene, index) => {
          const isLast = index === sceneDurations.length - 1;
          return (
            <React.Fragment key={`nf-scene-${scene.id}`}>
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
