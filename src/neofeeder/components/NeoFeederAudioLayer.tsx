import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import { SceneDurationInfo } from "../../types";
import { NEOFEEDER_CONFIG } from "../constants/neofeederConfig";

interface NeoFeederAudioLayerProps {
  sceneDurations: SceneDurationInfo[];
  transitionDurationFrames: number;
  totalDurationInFrames: number;
}

/**
 * Mengatur lapisan audio global untuk NeoFeederStory:
 * 1. BGM lembut dengan fade-in & fade-out otomatis.
 * 2. SFX lipatan kertas (paper_flip.wav) di setiap pergantian scene 3D.
 */
export const NeoFeederAudioLayer: React.FC<NeoFeederAudioLayerProps> = ({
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
        src={staticFile(NEOFEEDER_CONFIG.bgmPath)}
        loop
        volume={(f) => {
          const fadeIn = NEOFEEDER_CONFIG.bgmFadeInFrames;
          const fadeOut = NEOFEEDER_CONFIG.bgmFadeOutFrames;
          const maxV = NEOFEEDER_CONFIG.bgmVolume;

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
          key={`neofeeder-trans-sfx-${idx}`}
          from={startFrame}
          durationInFrames={28}
          name={`Paper Flip Transition SFX ${idx + 1}`}
        >
          <Audio
            src={staticFile(NEOFEEDER_CONFIG.sfx.paperFlip)}
            volume={NEOFEEDER_CONFIG.transitionSfxVolume}
          />
        </Sequence>
      ))}
    </>
  );
};
