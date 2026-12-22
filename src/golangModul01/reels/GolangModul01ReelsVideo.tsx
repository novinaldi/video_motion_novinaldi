import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { cube } from "@remotion/transitions/cube";
import { flip } from "@remotion/transitions/flip";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { GOLANG_CONFIG } from "../constants/golangConfig";
import { GoTransitionKind } from "../constants/golangLessonsData";
import { GO_REELS_SCENES, GoReelsSceneDef } from "./reelsData";
import { GoReelsSegment, GolangReelsVideoProps } from "./reelsMetadata";
import { ReelsPaperGlassStage } from "./ReelsPaperGlassStage";
import { ReelsDioramas } from "./ReelsDioramas";

const { fontFamily: jakartaFamily } = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

loadMono("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

const ReelsAudioLayer: React.FC<{
  segments: GoReelsSegment[];
  transitionDurationFrames: number;
  totalDurationInFrames: number;
}> = ({ segments, transitionDurationFrames, totalDurationInFrames }) => {
  const transitionStartFrames: number[] = [];
  const sceneStartFrames: number[] = [];
  let cursor = 0;

  for (let i = 0; i < segments.length; i++) {
    sceneStartFrames.push(cursor);
    if (i < segments.length - 1) {
      const tStart = Math.max(
        0,
        cursor + segments[i].durationInFrames - transitionDurationFrames,
      );
      transitionStartFrames.push(tStart);
      cursor += segments[i].durationInFrames - transitionDurationFrames;
    }
  }

  return (
    <>
      <Audio
        src={staticFile(GOLANG_CONFIG.bgmPath)}
        loop
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(
            f,
            [Math.max(0, totalDurationInFrames - 45), totalDurationInFrames],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          return 0.06 * fadeIn * fadeOut;
        }}
      />

      {transitionStartFrames.map((startFrame, idx) => (
        <Sequence
          key={`reels-whoosh-${idx}`}
          from={startFrame}
          durationInFrames={30}
        >
          <Audio
            src={staticFile(GOLANG_CONFIG.sfx.whoosh)}
            volume={GOLANG_CONFIG.whooshVolume}
          />
        </Sequence>
      ))}

      {[4, 5].map((sid) => {
        const idx = segments.findIndex((s) => s.id === sid);
        if (idx === -1) return null;
        return (
          <Sequence
            key={`reels-chime-${sid}`}
            from={sceneStartFrames[idx] + 12}
            durationInFrames={30}
          >
            <Audio
              src={staticFile(GOLANG_CONFIG.sfx.chime)}
              volume={GOLANG_CONFIG.chimeVolume}
            />
          </Sequence>
        );
      })}
    </>
  );
};

const ReelsSceneRenderer: React.FC<{
  scene: GoReelsSceneDef;
  segment: GoReelsSegment;
}> = ({ scene, segment }) => {
  const frame = useCurrentFrame();
  const palette = GOLANG_CONFIG.palettes[scene.phase];
  const progress01 = frame / Math.max(1, segment.baseDurationInFrames);
  const audioSrc = staticFile(segment.audio);

  return (
    <ReelsPaperGlassStage
      scene={scene}
      palette={palette}
      baseDurationInFrames={segment.baseDurationInFrames}
      audioSrc={audioSrc}
    >
      <ReelsDioramas
        scene={scene}
        palette={palette}
        audioSrc={audioSrc}
        progress01={progress01}
      />
    </ReelsPaperGlassStage>
  );
};

export const GolangModul01ReelsVideo: React.FC<GolangReelsVideoProps> = ({
  segments,
  transitionDurationFrames,
}) => {
  const sum = segments.reduce((acc, s) => acc + s.durationInFrames, 0);
  const overlap = Math.max(0, segments.length - 1) * transitionDurationFrames;
  const totalDurationInFrames = Math.max(1, sum - overlap);

  const renderTransition = (kind: GoTransitionKind, index: number) => {
    const timing = springTiming({
      config: { damping: 200 },
      durationInFrames: transitionDurationFrames,
    });

    switch (kind) {
      case "cube":
        return (
          <TransitionSeries.Transition
            key={`reels-trans-${index}`}
            presentation={cube({ direction: "from-right", perspective: 1500 })}
            timing={timing}
          />
        );
      case "flip":
        return (
          <TransitionSeries.Transition
            key={`reels-trans-${index}`}
            presentation={flip({ direction: "from-right", perspective: 1500 })}
            timing={timing}
          />
        );
      case "slide":
        return (
          <TransitionSeries.Transition
            key={`reels-trans-${index}`}
            presentation={slide({ direction: "from-bottom" })}
            timing={timing}
          />
        );
      default:
        return (
          <TransitionSeries.Transition
            key={`reels-trans-${index}`}
            presentation={fade()}
            timing={timing}
          />
        );
    }
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: GOLANG_CONFIG.palettes.foundation.skyTop,
        fontFamily: jakartaFamily,
      }}
    >
      <ReelsAudioLayer
        segments={segments}
        transitionDurationFrames={transitionDurationFrames}
        totalDurationInFrames={totalDurationInFrames}
      />

      <TransitionSeries>
        {segments.map((segment, index) => {
          const scene = GO_REELS_SCENES.find((s) => s.id === segment.id);
          if (!scene) return null;
          const isLast = index === segments.length - 1;

          return (
            <React.Fragment key={`reels-scene-${segment.id}`}>
              <TransitionSeries.Sequence durationInFrames={segment.durationInFrames}>
                <Audio src={staticFile(segment.audio)} volume={1.0} />
                <ReelsSceneRenderer scene={scene} segment={segment} />
              </TransitionSeries.Sequence>

              {!isLast && renderTransition(scene.transitionKind, index)}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
