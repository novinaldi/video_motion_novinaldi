import React from "react";
import { Audio, interpolate, staticFile } from "remotion";
import { VIDEO_CONFIG } from "../../constants/config";

interface BackgroundMusicProps {
  totalDurationInFrames: number;
}

export const BackgroundMusic: React.FC<BackgroundMusicProps> = ({
  totalDurationInFrames,
}) => {
  const fadeInFrames = VIDEO_CONFIG.bgmFadeInFrames;
  const fadeOutFrames = VIDEO_CONFIG.bgmFadeOutFrames;
  const maxVolume = VIDEO_CONFIG.bgmVolume; // 0.15 (15%)

  return (
    <Audio
      src={staticFile(VIDEO_CONFIG.bgmLocalPath)}
      loop
      volume={(f) => {
        // Fade-in di awal Scene 1
        if (f < fadeInFrames) {
          return interpolate(f, [0, fadeInFrames], [0, maxVolume], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
        }
        // Fade-out di akhir Scene 7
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
