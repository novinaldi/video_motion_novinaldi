import React from "react";
import { Audio, interpolate, staticFile } from "remotion";
import { VIDEO_CONFIG } from "../../constants/config";

interface CbtBackgroundMusicProps {
  totalDurationInFrames: number;
}

export const CbtBackgroundMusic: React.FC<CbtBackgroundMusicProps> = ({
  totalDurationInFrames,
}) => {
  const fadeInFrames = VIDEO_CONFIG.bgmFadeInFrames;
  const fadeOutFrames = VIDEO_CONFIG.bgmFadeOutFrames;
  const maxVolume = 0.14;

  return (
    <Audio
      src={staticFile("audio/cbt_sfx/bgm.wav")}
      loop
      volume={(f) => {
        if (f < fadeInFrames) {
          return interpolate(f, [0, fadeInFrames], [0, maxVolume], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
        }
        if (f > totalDurationInFrames - fadeOutFrames) {
          return interpolate(
            f,
            [totalDurationInFrames - fadeOutFrames, totalDurationInFrames],
            [maxVolume, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
        }
        return maxVolume;
      }}
    />
  );
};
