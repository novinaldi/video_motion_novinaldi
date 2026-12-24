import React from "react";
import { Composition, registerRoot } from "remotion";
import { GolangModul02Video } from "./GolangModul02Video";
import {
  M2_FPS,
  calculateM2Metadata,
  defaultM2Props,
  m2TotalFrames,
} from "./metadata";
import { GolangModul02ReelsVideo } from "./reels/GolangModul02ReelsVideo";
import {
  M2_REELS_FPS,
  M2_REELS_HEIGHT,
  M2_REELS_WIDTH,
  calculateM2ReelsMetadata,
  defaultM2ReelsProps,
  m2ReelsTotalFrames,
} from "./reels/reelsMetadata";
import { GolangModul02Thumbnail } from "./thumbnail/GolangModul02Thumbnail";
import { GolangModul02Thumbnail9x16 } from "./thumbnail/GolangModul02Thumbnail9x16";

const GoModul02Root: React.FC = () => (
  <>
    <Composition
      id="GolangModul02Tutorial"
      component={GolangModul02Video}
      width={1920}
      height={1080}
      fps={M2_FPS}
      durationInFrames={m2TotalFrames(defaultM2Props)}
      defaultProps={defaultM2Props}
      calculateMetadata={calculateM2Metadata}
    />
    <Composition
      id="GolangModul02Reels"
      component={GolangModul02ReelsVideo}
      width={M2_REELS_WIDTH}
      height={M2_REELS_HEIGHT}
      fps={M2_REELS_FPS}
      durationInFrames={m2ReelsTotalFrames(defaultM2ReelsProps)}
      defaultProps={defaultM2ReelsProps}
      calculateMetadata={calculateM2ReelsMetadata}
    />
    <Composition
      id="GolangModul02Thumbnail"
      component={GolangModul02Thumbnail}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={1}
    />
    <Composition
      id="GolangModul02Thumbnail9x16"
      component={GolangModul02Thumbnail9x16}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={1}
    />
  </>
);

registerRoot(GoModul02Root);
