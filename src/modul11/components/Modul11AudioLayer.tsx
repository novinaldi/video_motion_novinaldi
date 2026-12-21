import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import { SceneDurationInfo } from "../../types";
import { MODUL11_CONFIG } from "../constants/modul11Config";

interface Modul11AudioLayerProps {
  sceneDurations: SceneDurationInfo[];
  transitionDurationFrames: number;
  totalDurationInFrames: number;
}

export const Modul11AudioLayer: React.FC<Modul11AudioLayerProps> = ({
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
      {/* Gentle Bright BGM Loop */}
      <Audio
        src={staticFile("audio/sfx/bgm.wav")}
        loop
        volume={(f) => {
          const fadeIn = MODUL11_CONFIG.bgmFadeInFrames;
          const fadeOut = MODUL11_CONFIG.bgmFadeOutFrames;
          const maxV = MODUL11_CONFIG.bgmVolume;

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

      {/* Silky Transition Whoosh SFX */}
      {transitionStartFrames.map((startFrame, idx) => (
        <Sequence
          key={`m11-trans-sfx-${idx}`}
          from={startFrame}
          durationInFrames={30}
        >
          <Audio src={staticFile("audio/sfx/transition.wav")} volume={0.32} />
        </Sequence>
      ))}
    </>
  );
};
