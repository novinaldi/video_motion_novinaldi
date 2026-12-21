import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { cube } from "@remotion/transitions/cube";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { fade } from "@remotion/transitions/fade";
import { CompositionProps, SceneDurationInfo } from "../types";
import { Modul12AudioLayer } from "./components/Modul12AudioLayer";
import { Scene1Opening } from "./scenes/Scene1Opening";
import { Scene2BackendWebP } from "./scenes/Scene2BackendWebP";
import { Scene3ExpoFormDataFix } from "./scenes/Scene3ExpoFormDataFix";
import { Scene4DemoUpdateProfile } from "./scenes/Scene4DemoUpdateProfile";
import { Scene5DemoPasswordPhoto } from "./scenes/Scene5DemoPasswordPhoto";
import { Scene6ClosingChecklist } from "./scenes/Scene6ClosingChecklist";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

export type Modul12CompositionProps = CompositionProps & {
  hasDemoVideo?: boolean;
};

export const Modul12Video: React.FC<Modul12CompositionProps> = ({
  sceneDurations,
  transitionDurationFrames,
  hasDemoVideo = false,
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
        return <Scene2BackendWebP durationInfo={durationInfo} />;
      case 3:
        return <Scene3ExpoFormDataFix durationInfo={durationInfo} />;
      case 4:
        return (
          <Scene4DemoUpdateProfile
            durationInfo={durationInfo}
            hasDemoVideo={hasDemoVideo}
          />
        );
      case 5:
        return (
          <Scene5DemoPasswordPhoto
            durationInfo={durationInfo}
            hasDemoVideo={hasDemoVideo}
          />
        );
      case 6:
        return <Scene6ClosingChecklist durationInfo={durationInfo} />;
      default:
        return null;
    }
  };

  const renderTransition = (index: number) => {
    const timing = springTiming({
      config: { damping: 200 },
      durationInFrames: transitionDurationFrames,
    });

    switch (index) {
      case 0:
        return (
          <TransitionSeries.Transition
            key={`m12-trans-${index}`}
            presentation={slide({ direction: "from-right" })}
            timing={timing}
          />
        );
      case 1:
        return (
          <TransitionSeries.Transition
            key={`m12-trans-${index}`}
            presentation={cube({ direction: "from-right", perspective: 1600 })}
            timing={timing}
          />
        );
      case 2:
        return (
          <TransitionSeries.Transition
            key={`m12-trans-${index}`}
            presentation={wipe({ direction: "from-bottom-left" })}
            timing={timing}
          />
        );
      case 3:
        return (
          <TransitionSeries.Transition
            key={`m12-trans-${index}`}
            presentation={flip({ direction: "from-right", perspective: 1400 })}
            timing={timing}
          />
        );
      default:
        return (
          <TransitionSeries.Transition
            key={`m12-trans-${index}`}
            presentation={fade()}
            timing={timing}
          />
        );
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#050B1A", fontFamily }}>
      <Modul12AudioLayer
        sceneDurations={sceneDurations}
        transitionDurationFrames={transitionDurationFrames}
        totalDurationInFrames={totalDurationInFrames}
      />

      <TransitionSeries>
        {sceneDurations.map((scene, index) => {
          const isLast = index === sceneDurations.length - 1;
          return (
            <React.Fragment key={`m12-scene-${scene.id}`}>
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
