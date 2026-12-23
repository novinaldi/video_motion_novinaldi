import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import { MODUL02_CONFIG } from "../constants/modul02Config";
import { M2_SCENES } from "../constants/modul02LessonsData";
import { M2SegmentDuration } from "../metadata";
import { getStepFrameRange } from "../utils/modul02Audio";

interface Modul02AudioLayerProps {
  segments: M2SegmentDuration[];
  transitionDurationFrames: number;
  totalDurationInFrames: number;
}

/**
 * Layer audio sinematik Modul 02:
 * - BGM ambient super pelan (~5%)
 * - SFX transisi glass whoosh di setiap perpindahan scene
 * - SFX code chime saat milestone praktikum/output
 * - SFX ketikan mekanikal super lirih (~6.5%) HANYA saat langkah live-typing aktif
 */
export const Modul02AudioLayer: React.FC<Modul02AudioLayerProps> = ({
  segments,
  transitionDurationFrames,
  totalDurationInFrames,
}) => {
  // Calculate absolute start frame of each scene accounting for TransitionSeries overlaps
  const starts: number[] = [];
  let cursor = 0;
  for (let i = 0; i < segments.length; i++) {
    starts.push(cursor);
    cursor += segments[i].durationInFrames - (i < segments.length - 1 ? transitionDurationFrames : 0);
  }

  const transitionFrames = segments
    .slice(0, -1)
    .map((seg, i) => starts[i] + seg.durationInFrames - transitionDurationFrames);

  // Success chime milestones: Scene 6 start, Scene 7 terminal output step, Scene 8 start
  const chimeFrames: number[] = [];
  segments.forEach((seg, idx) => {
    if (seg.id === 6 || seg.id === 8) {
      chimeFrames.push(starts[idx] + 12);
    }
    if (seg.id === 7) {
      const range = getStepFrameRange(7, 4, 5, seg.baseDurationInFrames);
      chimeFrames.push(starts[idx] + range.startFrame + 10);
    }
  });

  // Collect mechanical typing ranges strictly for steps with typingActive === true
  const typingBlocks: { key: string; from: number; duration: number }[] = [];
  segments.forEach((seg, idx) => {
    const scene = M2_SCENES.find((s) => s.id === seg.id);
    if (!scene) return;
    scene.steps.forEach((step, stepIdx) => {
      if (!step.typingActive) return;
      const { startFrame, endFrame } = getStepFrameRange(
        scene.id,
        stepIdx,
        scene.steps.length,
        seg.baseDurationInFrames,
      );
      const dur = Math.max(24, Math.floor((endFrame - startFrame) * 0.72));
      typingBlocks.push({
        key: `typing-${scene.id}-${stepIdx}`,
        from: starts[idx] + startFrame + 8,
        duration: dur,
      });
    });
  });

  return (
    <>
      {/* 1. Ambient Tech BGM Loop */}
      <Audio
        loop
        src={staticFile(MODUL02_CONFIG.bgmPath)}
        volume={(f) => {
          const fadeIn = interpolate(
            f,
            [0, MODUL02_CONFIG.bgmFadeInFrames],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const fadeOut = interpolate(
            f,
            [totalDurationInFrames - MODUL02_CONFIG.bgmFadeOutFrames, totalDurationInFrames],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          return MODUL02_CONFIG.bgmVolume * Math.min(fadeIn, fadeOut);
        }}
      />

      {/* 2. Transition Glass Whoosh SFX */}
      {transitionFrames.map((frameStart, idx) => (
        <Sequence key={`whoosh-${idx}`} from={Math.max(0, frameStart)} durationInFrames={45}>
          <Audio src={staticFile(MODUL02_CONFIG.sfx.whoosh)} volume={MODUL02_CONFIG.whooshVolume} />
        </Sequence>
      ))}

      {/* 3. Milestone Code Chime SFX */}
      {chimeFrames.map((frameStart, idx) => (
        <Sequence key={`chime-${idx}`} from={Math.max(0, frameStart)} durationInFrames={90}>
          <Audio src={staticFile(MODUL02_CONFIG.sfx.chime)} volume={MODUL02_CONFIG.chimeVolume} />
        </Sequence>
      ))}

      {/* 4. Super-Subtle Mechanical Keyboard Typing SFX (only during live-typing steps) */}
      {typingBlocks.map((b) => (
        <Sequence key={b.key} from={Math.max(0, b.from)} durationInFrames={b.duration}>
          <Audio
            loop
            src={staticFile(MODUL02_CONFIG.sfx.typing)}
            volume={(localF) => {
              const fadeIn = interpolate(localF, [0, 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const fadeOut = interpolate(localF, [Math.max(0, b.duration - 18), b.duration], [1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return MODUL02_CONFIG.typingVolume * Math.min(fadeIn, fadeOut);
            }}
          />
        </Sequence>
      ))}
    </>
  );
};
