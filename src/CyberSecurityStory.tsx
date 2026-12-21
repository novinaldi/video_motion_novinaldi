import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { CompositionProps, SceneDurationInfo } from "./types";
import { BackgroundMusic } from "./components/audio/BackgroundMusic";
import { TransitionSound } from "./components/audio/TransitionSound";
import { Scene1CyberAttack } from "./scenes/Scene1CyberAttack";
import { Scene2CodingMyth } from "./scenes/Scene2CodingMyth";
import { Scene3HouseHighway } from "./scenes/Scene3HouseHighway";
import { Scene4FatalGap } from "./scenes/Scene4FatalGap";
import { Scene5ServerOverload } from "./scenes/Scene5ServerOverload";
import { Scene6ShieldEncryption } from "./scenes/Scene6ShieldEncryption";
import { Scene7Conclusion } from "./scenes/Scene7Conclusion";

export const CyberSecurityStory: React.FC<CompositionProps> = ({
  sceneDurations,
  transitionDurationFrames,
}) => {
  // Hitung total durasi komposisi di dalam <TransitionSeries>
  const sumSequenceFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalOverlap =
    Math.max(0, sceneDurations.length - 1) * transitionDurationFrames;
  const totalDurationInFrames = Math.max(1, sumSequenceFrames - totalOverlap);

  const renderSceneComponent = (
    id: number,
    durationInfo: SceneDurationInfo
  ) => {
    switch (id) {
      case 1:
        return <Scene1CyberAttack durationInfo={durationInfo} />;
      case 2:
        return <Scene2CodingMyth durationInfo={durationInfo} />;
      case 3:
        return <Scene3HouseHighway durationInfo={durationInfo} />;
      case 4:
        return <Scene4FatalGap durationInfo={durationInfo} />;
      case 5:
        return <Scene5ServerOverload durationInfo={durationInfo} />;
      case 6:
        return <Scene6ShieldEncryption durationInfo={durationInfo} />;
      case 7:
        return <Scene7Conclusion durationInfo={durationInfo} />;
      default:
        return null;
    }
  };

  // Variasi transisi modern antar-scene: slide('from-right'), wipe('from-bottom-left'), dan flip()
  const renderTransition = (index: number) => {
    const timing = springTiming({
      config: { damping: 200 },
      durationInFrames: transitionDurationFrames,
    });

    const mod = index % 3;
    if (mod === 0) {
      return (
        <TransitionSeries.Transition
          key={`trans-${index}`}
          presentation={slide({ direction: "from-right" })}
          timing={timing}
        />
      );
    }
    if (mod === 1) {
      return (
        <TransitionSeries.Transition
          key={`trans-${index}`}
          presentation={wipe({ direction: "from-bottom-left" })}
          timing={timing}
        />
      );
    }
    return (
      <TransitionSeries.Transition
        key={`trans-${index}`}
        presentation={flip()}
        timing={timing}
      />
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#060B19" }}>
      {/* 1. Backsound Upbeat Cyber-Tech Storytelling (Volume 0.15 + Fade-in Scene 1 & Fade-out Scene 7) */}
      <BackgroundMusic totalDurationInFrames={totalDurationInFrames} />

      {/* 2. SFX Cyber Whoosh / Swipe di Setiap Pergantian Transisi Scene */}
      <TransitionSound
        sceneDurations={sceneDurations}
        transitionDurationFrames={transitionDurationFrames}
      />

      {/* 3. Rangkaian 7 Scene dengan <TransitionSeries> Modern */}
      <TransitionSeries>
        {sceneDurations.map((scene, index) => {
          const isLast = index === sceneDurations.length - 1;
          return (
            <React.Fragment key={`scene-block-${scene.id}`}>
              <TransitionSeries.Sequence
                durationInFrames={scene.durationInFrames}
              >
                {/* Putar rekaman voice_[id].wav jika tersedia */}
                {scene.hasAudio && (
                  <Audio
                    src={staticFile(
                      `audio/${scene.audioFileName || `voice_${scene.id}.wav`}`
                    )}
                  />
                )}
                {renderSceneComponent(scene.id, scene)}
              </TransitionSeries.Sequence>

              {!isLast && renderTransition(index)}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
