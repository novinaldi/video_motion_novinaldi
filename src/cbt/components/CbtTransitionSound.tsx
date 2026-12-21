import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { SceneDurationInfo } from "../../types";

interface CbtTransitionSoundProps {
  sceneDurations: SceneDurationInfo[];
  transitionDurationFrames: number;
}

export const CbtTransitionSound: React.FC<CbtTransitionSoundProps> = ({
  sceneDurations,
  transitionDurationFrames,
}) => {
  const transitionStartFrames: number[] = [];
  let accumulatedFrame = 0;

  for (let i = 0; i < sceneDurations.length - 1; i++) {
    accumulatedFrame +=
      sceneDurations[i].durationInFrames - transitionDurationFrames;
    transitionStartFrames.push(Math.max(0, accumulatedFrame));
  }

  return (
    <>
      {transitionStartFrames.map((startFrame, index) => (
        <Sequence
          key={`cbt-transition-sfx-${index}`}
          from={startFrame}
          durationInFrames={30}
          name={`CBT Transition SFX ${index + 1}`}
        >
          <Audio
            src={staticFile("audio/cbt_sfx/transition.wav")}
            volume={0.35}
          />
        </Sequence>
      ))}
    </>
  );
};
