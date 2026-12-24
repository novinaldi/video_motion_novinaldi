import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import { MODUL03_CONFIG } from "../constants/modul03Config";
import { M3_SCENES } from "../constants/modul03LessonsData";
import { M3SegmentDuration } from "../metadata";
import { getM3StepFrameRange } from "../utils/modul03Audio";

interface Modul03AudioLayerProps {
  segments: M3SegmentDuration[];
  transitionDurationFrames: number;
  totalDurationInFrames: number;
}

export const Modul03AudioLayer: React.FC<Modul03AudioLayerProps> = ({
  segments,
  transitionDurationFrames,
  totalDurationInFrames,
}) => {
  const starts: number[] = [];
  let cursor = 0;
  for (let i = 0; i < segments.length; i++) {
    starts.push(cursor);
    cursor +=
      segments[i].durationInFrames -
      (i < segments.length - 1 ? transitionDurationFrames : 0);
  }

  const transitionFrames = segments
    .slice(0, -1)
    .map((seg, i) => starts[i] + seg.durationInFrames - transitionDurationFrames);

  const chimeFrames: number[] = [];
  segments.forEach((seg, idx) => {
    if (seg.id === 6 || seg.id === 9) chimeFrames.push(starts[idx] + 12);
    if (seg.id === 7) {
      const range = getM3StepFrameRange(7, 4, 5, seg.baseDurationInFrames);
      chimeFrames.push(starts[idx] + range.startFrame + 10);
    }
  });

  const typingBlocks: { key: string; from: number; duration: number }[] = [];
  segments.forEach((seg, idx) => {
    const scene = M3_SCENES.find((s) => s.id === seg.id);
    if (!scene) return;
    scene.steps.forEach((step, stepIdx) => {
      if (!step.typingActive) return;
      const { startFrame, endFrame } = getM3StepFrameRange(
        scene.id,
        stepIdx,
        scene.steps.length,
        seg.baseDurationInFrames,
      );
      const dur = Math.max(24, Math.floor((endFrame - startFrame) * 0.70));
      typingBlocks.push({
        key: `m3-type-${scene.id}-${stepIdx}`,
        from: starts[idx] + startFrame + 10,
        duration: dur,
      });
    });
  });

  return (
    <>
      <Audio
        loop
        src={staticFile(MODUL03_CONFIG.bgmPath)}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, MODUL03_CONFIG.bgmFadeInFrames], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(
            f,
            [totalDurationInFrames - MODUL03_CONFIG.bgmFadeOutFrames, totalDurationInFrames],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          return MODUL03_CONFIG.bgmVolume * Math.min(fadeIn, fadeOut);
        }}
      />

      {transitionFrames.map((from, idx) => (
        <Sequence key={`m3-w-${idx}`} from={Math.max(0, from)} durationInFrames={45}>
          <Audio src={staticFile(MODUL03_CONFIG.sfx.whoosh)} volume={MODUL03_CONFIG.whooshVolume} />
        </Sequence>
      ))}

      {chimeFrames.map((from, idx) => (
        <Sequence key={`m3-c-${idx}`} from={Math.max(0, from)} durationInFrames={90}>
          <Audio src={staticFile(MODUL03_CONFIG.sfx.chime)} volume={MODUL03_CONFIG.chimeVolume} />
        </Sequence>
      ))}

      {typingBlocks.map((b) => (
        <Sequence key={b.key} from={Math.max(0, b.from)} durationInFrames={b.duration}>
          <Audio
            loop
            src={staticFile(MODUL03_CONFIG.sfx.typing)}
            volume={(lf) => {
              const fin = interpolate(lf, [0, 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const fout = interpolate(lf, [Math.max(0, b.duration - 18), b.duration], [1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return MODUL03_CONFIG.typingVolume * Math.min(fin, fout);
            }}
          />
        </Sequence>
      ))}
    </>
  );
};
