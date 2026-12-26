import React from "react";
import { Composition, registerRoot } from "remotion";
import { GolangModul03Video } from "./GolangModul03Video";
import {
  M3_FPS,
  calculateM3Metadata,
  defaultM3Props,
  m3TotalFrames,
} from "./metadata";
import { GolangModul03ReelsVideo } from "./reels/GolangModul03ReelsVideo";
import {
  M3_REELS_FPS,
  M3_REELS_HEIGHT,
  M3_REELS_WIDTH,
  calculateM3ReelsMetadata,
  defaultM3ReelsProps,
  m3ReelsTotalFrames,
} from "./reels/reelsMetadata";
import { GolangModul03Thumbnail } from "./thumbnail/GolangModul03Thumbnail";

const GoModul03Root: React.FC = () => (
  <>
    <Composition
      id="GolangModul03Tutorial"
      component={GolangModul03Video}
      width={1920}
      height={1080}
      fps={M3_FPS}
      durationInFrames={m3TotalFrames(defaultM3Props)}
      defaultProps={defaultM3Props}
      calculateMetadata={calculateM3Metadata}
    />
    <Composition
      id="GolangModul03Reels"
      component={GolangModul03ReelsVideo}
      width={M3_REELS_WIDTH}
      height={M3_REELS_HEIGHT}
      fps={M3_REELS_FPS}
      durationInFrames={m3ReelsTotalFrames(defaultM3ReelsProps)}
      defaultProps={defaultM3ReelsProps}
      calculateMetadata={calculateM3ReelsMetadata}
    />
    <Composition
      id="GolangModul03Thumbnail"
      component={GolangModul03Thumbnail}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={1}
    />
  </>
);

registerRoot(GoModul03Root);
