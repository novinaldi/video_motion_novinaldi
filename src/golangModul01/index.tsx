import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { GolangModul01Video } from './GolangModul01Video';
import { GO_FPS, defaultGoProps, goTotalFrames, calculateGoMetadata } from './metadata';
import { GolangModul01ReelsVideo } from './reels/GolangModul01ReelsVideo';
import {
  REELS_FPS,
  REELS_HEIGHT,
  REELS_WIDTH,
  calculateReelsMetadata,
  defaultReelsProps,
  reelsTotalFrames,
} from './reels/reelsMetadata';
import { GolangModul01Thumbnail } from './thumbnail/GolangModul01Thumbnail';
import { GolangModul01Thumbnail9x16 } from './thumbnail/GolangModul01Thumbnail9x16';

// Standalone entry keeps this tutorial independent of legacy remote font loaders.
const GoRoot: React.FC = () => (
  <>
    <Composition
      id="GolangModul01Tutorial"
      component={GolangModul01Video}
      width={1920}
      height={1080}
      fps={GO_FPS}
      durationInFrames={goTotalFrames(defaultGoProps)}
      defaultProps={defaultGoProps}
      calculateMetadata={calculateGoMetadata}
    />
    <Composition
      id="GolangModul01Reels"
      component={GolangModul01ReelsVideo}
      width={REELS_WIDTH}
      height={REELS_HEIGHT}
      fps={REELS_FPS}
      durationInFrames={reelsTotalFrames(defaultReelsProps)}
      defaultProps={defaultReelsProps}
      calculateMetadata={calculateReelsMetadata}
    />
    <Composition
      id="GolangModul01Thumbnail"
      component={GolangModul01Thumbnail}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={1}
    />
    <Composition
      id="GolangModul01Thumbnail9x16"
      component={GolangModul01Thumbnail9x16}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={1}
    />
  </>
);
registerRoot(GoRoot);
