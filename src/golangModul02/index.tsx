import React from "react";
import { Composition, registerRoot } from "remotion";
import { GolangModul02Video } from "./GolangModul02Video";
import {
  M2_FPS,
  calculateM2Metadata,
  defaultM2Props,
  m2TotalFrames,
} from "./metadata";

const GoModul02Root: React.FC = () => (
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
);

registerRoot(GoModul02Root);
