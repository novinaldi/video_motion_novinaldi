import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile } from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { cube } from "@remotion/transitions/cube";
import { flip } from "@remotion/transitions/flip";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { MODUL03_CONFIG } from "../constants/modul03Config";
import { M3_REELS_SCENES, M3ReelsSceneDef } from "./reelsData";
import { GolangModul03ReelsProps } from "./reelsMetadata";
import { ReelsModul03Stage } from "./ReelsModul03Stage";
import { ReelsModul03Diorama } from "./ReelsModul03Dioramas";

const { fontFamily: jakartaFamily } = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

export const GolangModul03ReelsVideo: React.FC<GolangModul03ReelsProps> = ({
  segments,
  transitionDurationFrames,
}) => {
  const starts: number[] = [];
  let cursor = 0;
  for (let i = 0; i < segments.length; i++) {
    starts.push(cursor);
    cursor +=
      segments[i].durationInFrames -
      (i < segments.length - 1 ? transitionDurationFrames : 0);
  }
  const totalDurationInFrames = Math.max(1, cursor);

  const transitionFrames = segments
    .slice(0, -1)
    .map((seg, i) => starts[i] + seg.durationInFrames - transitionDurationFrames);

  const renderTransition = (
    kind: M3ReelsSceneDef["transitionKind"],
    index: number,
  ) => {
    const timing = springTiming({
      config: { damping: 200 },
      durationInFrames: transitionDurationFrames,
    });
    switch (kind) {
      case "cube":
        return (
          <TransitionSeries.Transition
            key={`m3r-trans-${index}`}
            presentation={cube({ direction: "from-right", perspective: 1500 })}
            timing={timing}
          />
        );
      case "flip":
        return (
          <TransitionSeries.Transition
            key={`m3r-trans-${index}`}
            presentation={flip({ direction: "from-right", perspective: 1500 })}
            timing={timing}
          />
        );
      case "slide":
        return (
          <TransitionSeries.Transition
            key={`m3r-trans-${index}`}
            presentation={slide({ direction: "from-right" })}
            timing={timing}
          />
        );
      default:
        return (
          <TransitionSeries.Transition
            key={`m3r-trans-${index}`}
            presentation={fade()}
            timing={timing}
          />
        );
    }
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: MODUL03_CONFIG.palettes.intro.skyTop,
        fontFamily: jakartaFamily,
      }}
    >
      {/* 1. Ambient BGM */}
      <Audio
        loop
        src={staticFile(MODUL03_CONFIG.bgmPath)}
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
          return MODUL03_CONFIG.bgmVolume * Math.min(fadeIn, fadeOut);
        }}
      />

      {/* 2. Transition Whoosh SFX */}
      {transitionFrames.map((from, idx) => (
        <Sequence key={`m3r-w-${idx}`} from={Math.max(0, from)} durationInFrames={25}>
          <Audio src={staticFile(MODUL03_CONFIG.sfx.whoosh)} volume={MODUL03_CONFIG.whooshVolume} />
        </Sequence>
      ))}

      {/* 3. Closing Chime SFX */}
      {segments.length >= 5 && (
        <Sequence from={Math.max(0, starts[4] + 8)} durationInFrames={45}>
          <Audio src={staticFile(MODUL03_CONFIG.sfx.chime)} volume={MODUL03_CONFIG.chimeVolume} />
        </Sequence>
      )}

      {/* 4. Subtle Mechanical Typing SFX during Clips 2 & 3 */}
      {segments.map((seg, idx) => {
        const scene = M3_REELS_SCENES.find((s) => s.id === seg.id);
        if (!scene?.typingActive) return null;
        const dur = Math.max(20, Math.floor(seg.baseDurationInFrames * 0.62));
        return (
          <Sequence
            key={`m3r-type-${seg.id}`}
            from={Math.max(0, starts[idx] + 10)}
            durationInFrames={dur}
          >
            <Audio
              loop
              src={staticFile(MODUL03_CONFIG.sfx.typing)}
              volume={(lf) => {
                const fin = interpolate(lf, [0, 8], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const fout = interpolate(lf, [Math.max(0, dur - 12), dur], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return MODUL03_CONFIG.typingVolume * Math.min(fin, fout);
              }}
            />
          </Sequence>
        );
      })}

      {/* 5. Vertical 9:16 Scene Series */}
      <TransitionSeries>
        {segments.map((segment, index) => {
          const scene = M3_REELS_SCENES.find((s) => s.id === segment.id);
          if (!scene) return null;
          const palette = MODUL03_CONFIG.palettes[scene.phase];
          const isLast = index === segments.length - 1;
          const audioSrc =
            segment.hasAudio && segment.audio ? staticFile(segment.audio) : null;

          return (
            <React.Fragment key={`m3r-scene-${segment.id}`}>
              <TransitionSeries.Sequence durationInFrames={segment.durationInFrames}>
                {audioSrc ? <Audio src={audioSrc} volume={1.0} /> : null}
                <ReelsModul03Stage
                  scene={scene}
                  palette={palette}
                  baseDurationInFrames={segment.baseDurationInFrames}
                  audioSrc={audioSrc}
                  hasAudio={segment.hasAudio}
                >
                  <ReelsModul03Diorama
                    scene={scene}
                    palette={palette}
                    baseDurationInFrames={segment.baseDurationInFrames}
                  />
                </ReelsModul03Stage>
              </TransitionSeries.Sequence>

              {!isLast && renderTransition(scene.transitionKind, index)}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
