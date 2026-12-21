import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import { SceneDurationInfo } from "../../types";
import { MODUL12_CONFIG } from "../constants/modul12Config";

interface Modul12AudioLayerProps {
  sceneDurations: SceneDurationInfo[];
  transitionDurationFrames: number;
  totalDurationInFrames: number;
}

/**
 * Mengatur lapisan audio global Modul 12:
 * 1. BGM lembut (11%) dengan fade-in & fade-out halus.
 * 2. SFX transisi (whoosh modern) di setiap perpindahan <TransitionSeries>.
 */
export const Modul12AudioLayer: React.FC<Modul12AudioLayerProps> = ({
  sceneDurations,
  transitionDurationFrames,
  totalDurationInFrames,
}) => {
  const transitionStartFrames: number[] = [];
  let acc = 0;

  for (let i = 0; i < sceneDurations.length - 1; i++) {
    acc += sceneDurations[i].durationInFrames - transitionDurationFrames;
    transitionStartFrames.push(Math.max(0, acc));
  }

  return (
    <>
      <Audio
        src={staticFile(MODUL12_CONFIG.bgmPath)}
        loop
        volume={(f) => {
          const fadeIn = MODUL12_CONFIG.bgmFadeInFrames;
          const fadeOut = MODUL12_CONFIG.bgmFadeOutFrames;
          const maxV = MODUL12_CONFIG.bgmVolume;

          if (f < fadeIn) {
            return interpolate(f, [0, fadeIn], [0, maxV], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          }
          if (f > totalDurationInFrames - fadeOut) {
            return interpolate(
              f,
              [totalDurationInFrames - fadeOut, totalDurationInFrames],
              [maxV, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            );
          }
          return maxV;
        }}
      />

      {transitionStartFrames.map((startFrame, idx) => (
        <Sequence
          key={`m12-trans-sfx-${idx}`}
          from={startFrame}
          durationInFrames={32}
          name={`Transition SFX ${idx + 1}`}
        >
          <Audio
            src={staticFile(MODUL12_CONFIG.sfx.transition)}
            volume={MODUL12_CONFIG.transitionSfxVolume}
          />
        </Sequence>
      ))}
    </>
  );
};
