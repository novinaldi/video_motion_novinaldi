import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { VIDEO_CONFIG } from "../../constants/config";
import { SceneDurationInfo } from "../../types";

interface TransitionSoundProps {
  sceneDurations: SceneDurationInfo[];
  transitionDurationFrames: number;
}

/**
 * Memutar efek suara modern cyber whoosh / swipe SFX tepat di setiap pergantian
 * transisi antar-scene pada <TransitionSeries>.
 */
export const TransitionSound: React.FC<TransitionSoundProps> = ({
  sceneDurations,
  transitionDurationFrames,
}) => {
  const transitionStartFrames: number[] = [];
  let accumulatedFrame = 0;

  for (let i = 0; i < sceneDurations.length - 1; i++) {
    // Pada <TransitionSeries>, transisi ke-(i+1) dimulai pada akhir scene ke-i dikurangi durasi overlap transisi
    accumulatedFrame += sceneDurations[i].durationInFrames - transitionDurationFrames;
    transitionStartFrames.push(Math.max(0, accumulatedFrame));
  }

  return (
    <>
      {transitionStartFrames.map((startFrame, index) => (
        <Sequence
          key={`transition-sfx-${index}`}
          from={startFrame}
          durationInFrames={35}
          name={`Transition SFX ${index + 1}`}
        >
          <Audio
            src={staticFile(VIDEO_CONFIG.sfxLocalPath)}
            volume={VIDEO_CONFIG.sfxVolume}
          />
        </Sequence>
      ))}
    </>
  );
};
