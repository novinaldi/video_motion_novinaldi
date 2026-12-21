import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import { SceneDurationInfo } from "../../types";
import { MODUL13_CONFIG } from "../constants/modul13Config";

interface Modul13AudioLayerProps {
  sceneDurations: SceneDurationInfo[];
  transitionDurationFrames: number;
  totalDurationInFrames: number;
}

export const Modul13AudioLayer: React.FC<Modul13AudioLayerProps> = ({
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
        src={staticFile(MODUL13_CONFIG.bgmPath)}
        loop
        volume={(f) => {
          const fadeIn = MODUL13_CONFIG.bgmFadeInFrames;
          const fadeOut = MODUL13_CONFIG.bgmFadeOutFrames;
          const maxV = MODUL13_CONFIG.bgmVolume;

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
          key={`m13-trans-sfx-${idx}`}
          from={startFrame}
          durationInFrames={34}
          name={`Transition Whoosh ${idx + 1}`}
        >
          <Audio
            src={staticFile(MODUL13_CONFIG.sfx.transition)}
            volume={MODUL13_CONFIG.transitionSfxVolume}
          />
        </Sequence>
      ))}
    </>
  );
};
