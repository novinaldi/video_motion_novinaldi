import React from "react";
import {
  Audio,
  Sequence,
  getStaticFiles,
  interpolate,
  staticFile,
} from "remotion";
import { SceneDurationInfo } from "../../types";

interface SiakadAudioLayerProps {
  sceneDurations: SceneDurationInfo[];
  transitionDurationFrames: number;
  totalDurationInFrames: number;
}

const BGM_PATH = "audio/siakad_security/bgm_siakad.wav";
const WHOOSH_PATH = "audio/siakad_security/whoosh_3d.wav";

export const SiakadAudioLayer: React.FC<SiakadAudioLayerProps> = ({
  sceneDurations,
  transitionDurationFrames,
  totalDurationInFrames,
}) => {
  const availableSet = new Set(getStaticFiles().map((f) => f.name));
  const hasBgm = availableSet.has(BGM_PATH);
  const hasWhoosh = availableSet.has(WHOOSH_PATH);

  const transitionStartFrames: number[] = [];
  let acc = 0;
  for (let i = 0; i < sceneDurations.length - 1; i++) {
    acc += sceneDurations[i].durationInFrames - transitionDurationFrames;
    transitionStartFrames.push(Math.max(0, acc));
  }

  return (
    <>
      {hasBgm && (
        <Audio
          src={staticFile(BGM_PATH)}
          loop
          volume={(f) => {
            const fadeIn = 90;
            const fadeOut = 90;
            const maxV = 0.08;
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
      )}

      {hasWhoosh &&
        transitionStartFrames.map((startFrame, idx) => (
          <Sequence
            key={`siakad-trans-sfx-${idx}`}
            from={startFrame}
            durationInFrames={34}
            name={`Transition Whoosh ${idx + 1}`}
          >
            <Audio src={staticFile(WHOOSH_PATH)} volume={0.16} />
          </Sequence>
        ))}
    </>
  );
};
