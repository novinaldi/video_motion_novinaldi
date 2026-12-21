import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { cube } from "@remotion/transitions/cube";
import { flip } from "@remotion/transitions/flip";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { fade } from "@remotion/transitions/fade";
import { CompositionProps, SceneDurationInfo } from "../types";
import { Modul13AudioLayer } from "./components/Modul13AudioLayer";
import { Scene1Opening3D } from "./scenes/Scene1Opening3D";
import { Scene2DatabaseERD3D } from "./scenes/Scene2DatabaseERD3D";
import { Scene3BackendWebP3D } from "./scenes/Scene3BackendWebP3D";
import { Scene4MobileKatalog3D } from "./scenes/Scene4MobileKatalog3D";
import { Scene5FormQuickAddLock3D } from "./scenes/Scene5FormQuickAddLock3D";
import { Scene6ClosingTugas3D } from "./scenes/Scene6ClosingTugas3D";

const { fontFamily } = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

loadMono("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

export const Modul13Video: React.FC<CompositionProps> = ({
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
        return <Scene1Opening3D durationInfo={durationInfo} />;
      case 2:
        return <Scene2DatabaseERD3D durationInfo={durationInfo} />;
      case 3:
        return <Scene3BackendWebP3D durationInfo={durationInfo} />;
      case 4:
        return <Scene4MobileKatalog3D durationInfo={durationInfo} />;
      case 5:
        return <Scene5FormQuickAddLock3D durationInfo={durationInfo} />;
      case 6:
        return <Scene6ClosingTugas3D durationInfo={durationInfo} />;
      default:
        return null;
    }
  };

  // Transisi 3D Smooth Ala Algrafika (damping: 200 -> zero bounce flicker)
  const renderTransition = (index: number) => {
    const timing = springTiming({
      config: { damping: 200 },
      durationInFrames: transitionDurationFrames,
    });

    switch (index) {
      case 0:
        return (
          <TransitionSeries.Transition
            key={`m13-trans-${index}`}
            presentation={cube({ direction: "from-right", perspective: 1600 })}
            timing={timing}
          />
        );
      case 1:
        return (
          <TransitionSeries.Transition
            key={`m13-trans-${index}`}
            presentation={flip({ direction: "from-right", perspective: 1500 })}
            timing={timing}
          />
        );
      case 2:
        return (
          <TransitionSeries.Transition
            key={`m13-trans-${index}`}
            presentation={slide({ direction: "from-right" })}
            timing={timing}
          />
        );
      case 3:
        return (
          <TransitionSeries.Transition
            key={`m13-trans-${index}`}
            presentation={wipe({ direction: "from-bottom-left" })}
            timing={timing}
          />
        );
      default:
        return (
          <TransitionSeries.Transition
            key={`m13-trans-${index}`}
            presentation={fade()}
            timing={timing}
          />
        );
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#F0F7FF", fontFamily }}>
      <Modul13AudioLayer
        sceneDurations={sceneDurations}
        transitionDurationFrames={transitionDurationFrames}
        totalDurationInFrames={totalDurationInFrames}
      />

      <TransitionSeries>
        {sceneDurations.map((scene, index) => {
          const isLast = index === sceneDurations.length - 1;
          return (
            <React.Fragment key={`m13-scene-${scene.id}`}>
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
