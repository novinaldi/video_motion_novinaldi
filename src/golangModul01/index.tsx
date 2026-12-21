import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { GolangModul01Video } from './GolangModul01Video';
import { GO_FPS, defaultGoProps, goTotalFrames, calculateGoMetadata } from './metadata';

// Standalone entry keeps this tutorial independent of legacy remote font loaders.
const GoRoot: React.FC = () => <Composition
  id="GolangModul01Tutorial"
  component={GolangModul01Video}
  width={1920}
  height={1080}
  fps={GO_FPS}
  durationInFrames={goTotalFrames(defaultGoProps)}
  defaultProps={defaultGoProps}
  calculateMetadata={calculateGoMetadata}
/>;
registerRoot(GoRoot);
