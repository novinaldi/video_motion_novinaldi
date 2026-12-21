import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import { SceneDurationInfo } from "../../types";
import { SENIOR_DEV_CONFIG } from "../constants/seniorDevConfig";

interface SeniorDevAudioLayerProps {
  sceneDurations: SceneDurationInfo[];
  transitionDurationFrames: number;
  totalDurationInFrames: number;
}

/**
 * Mengatur lapisan audio global:
 * 1. Backsound (BGM) lembut bervolume 12% dengan fade-in halus di awal & fade-out di akhir.
 * 2. Efek suara transisi (whoosh modern) tepat di setiap pergantian scene pada <TransitionSeries>.
 */
export const SeniorDevAudioLayer: React.FC<SeniorDevAudioLayerProps> = ({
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
      {/* 1. Warm Storytelling BGM (Loop + Smooth Fade-In / Fade-Out) */}
      <Audio
        src={staticFile(SENIOR_DEV_CONFIG.bgmPath)}
        loop
        volume={(f) => {
          const fadeIn = SENIOR_DEV_CONFIG.bgmFadeInFrames;
          const fadeOut = SENIOR_DEV_CONFIG.bgmFadeOutFrames;
          const maxV = SENIOR_DEV_CONFIG.bgmVolume;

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

      {/* 2. Modern Whoosh Transition SFX di Setiap Pergantian Scene */}
      {transitionStartFrames.map((startFrame, idx) => (
        <Sequence
          key={`senior-trans-sfx-${idx}`}
          from={startFrame}
          durationInFrames={32}
          name={`Transition SFX ${idx + 1}`}
        >
          <Audio
            src={staticFile(SENIOR_DEV_CONFIG.sfx.transition)}
            volume={SENIOR_DEV_CONFIG.transitionSfxVolume}
          />
        </Sequence>
      ))}
    </>
  );
};
