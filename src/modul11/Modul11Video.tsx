import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { cube } from "@remotion/transitions/cube";
import { flip } from "@remotion/transitions/flip";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { CompositionProps } from "../types";
import { MODUL11_PARTS } from "./constants/modul11Data";
import { LightStage3D } from "./components/LightStage3D";
import { Modul11AudioLayer } from "./components/Modul11AudioLayer";
import { Part1Intro } from "./scenes/Part1Intro";
import { Part2Architecture } from "./scenes/Part2Architecture";
import { Part3LaravelSetup } from "./scenes/Part3LaravelSetup";
import { Part4SanctumServer } from "./scenes/Part4SanctumServer";
import { Part5MobileFetch } from "./scenes/Part5MobileFetch";
import { Part6RunRegister } from "./scenes/Part6RunRegister";
import { Part7RunLoginAuto } from "./scenes/Part7RunLoginAuto";
import { Part8RunLogoutOutro } from "./scenes/Part8RunLogoutOutro";

const PART_COMPONENTS: Record<number, React.FC> = {
  1: Part1Intro,
  2: Part2Architecture,
  3: Part3LaravelSetup,
  4: Part4SanctumServer,
  5: Part5MobileFetch,
  6: Part6RunRegister,
  7: Part7RunLoginAuto,
  8: Part8RunLogoutOutro,
};

export const Modul11Video: React.FC<CompositionProps> = ({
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
      config: { damping: 18, stiffness: 110 },
      durationInFrames: transitionDurationFrames,
    });

    const mod = index % 4;
    if (mod === 0) {
      return (
        <TransitionSeries.Transition
          key={`m11-trans-${index}`}
          presentation={cube({ direction: "from-right", perspective: 1600 })}
          timing={timing}
        />
      );
    }
    if (mod === 1) {
      return (
        <TransitionSeries.Transition
          key={`m11-trans-${index}`}
          presentation={flip({ direction: "from-right", perspective: 1400 })}
          timing={timing}
        />
      );
    }
    if (mod === 2) {
      return (
        <TransitionSeries.Transition
          key={`m11-trans-${index}`}
          presentation={slide({ direction: "from-right" })}
          timing={timing}
        />
      );
    }
    return (
      <TransitionSeries.Transition
        key={`m11-trans-${index}`}
        presentation={wipe({ direction: "from-bottom-left" })}
        timing={timing}
      />
    );
  };

  let accStart = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#F8FAFC" }}>
      <Modul11AudioLayer
        sceneDurations={sceneDurations}
        transitionDurationFrames={transitionDurationFrames}
        totalDurationInFrames={totalDurationInFrames}
      />

      <TransitionSeries>
        {sceneDurations.map((durationInfo, index) => {
          const isLast = index === sceneDurations.length - 1;
          const partMeta = MODUL11_PARTS.find((p) => p.id === durationInfo.id);
          const PartContent = PART_COMPONENTS[durationInfo.id];

          if (!partMeta || !PartContent) return null;

          const startFrame = accStart;
          accStart += durationInfo.durationInFrames - transitionDurationFrames;
          const globalProgress =
            (startFrame + durationInfo.baseDurationInFrames * 0.5) /
            totalDurationInFrames;

          return (
            <React.Fragment key={`m11-block-${durationInfo.id}`}>
              <TransitionSeries.Sequence
                durationInFrames={durationInfo.durationInFrames}
              >
                {durationInfo.hasAudio && durationInfo.audioFileName ? (
                  <Audio src={staticFile(`audio/${durationInfo.audioFileName}`)} />
                ) : null}

                <LightStage3D part={partMeta} globalProgress={globalProgress}>
                  <PartContent />
                </LightStage3D>
              </TransitionSeries.Sequence>

              {!isLast && renderTransition(index)}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
