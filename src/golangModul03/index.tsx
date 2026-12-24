import React from "react";
import { Composition, registerRoot } from "remotion";
import { GolangModul03Video } from "./GolangModul03Video";
import {
  M3_FPS,
  calculateM3Metadata,
  defaultM3Props,
  m3TotalFrames,
} from "./metadata";

const GoModul03Root: React.FC = () => (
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
);

registerRoot(GoModul03Root);
