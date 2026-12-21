import React from "react";
import {
  AbsoluteFill,
  Audio,
  Loop,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { BrightBackground } from "./components/layout/BrightBackground";
import { SubtitleCard } from "./components/subtitle/SubtitleCard";
import {
  AUDIO,
  VOICEOVER_AVAILABLE,
  VOICEOVER_VOLUME,
  voiceoverScene,
} from "./constants/assets";
import { SCENES, VIDEO } from "./constants/timeline";
import { Scene1Intro } from "./scenes/Scene1Intro";
import { Scene2LoginDashboard } from "./scenes/Scene2LoginDashboard";
import { Scene3Product } from "./scenes/Scene3Product";
import { Scene4MultiBranch } from "./scenes/Scene4MultiBranch";
import { Scene5Accounting } from "./scenes/Scene5Accounting";
import { Scene6Outro } from "./scenes/Scene6Outro";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

export const PosPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const end = VIDEO.durationInFrames;

  const musicVolume =
    AUDIO.backsound.volume *
    interpolate(frame, [0, 30, end - 45, end], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const renderScene = (id: number, duration: number) => {
    switch (id) {
      case 1:
        return <Scene1Intro durationInFrames={duration} />;
      case 2:
        return <Scene2LoginDashboard durationInFrames={duration} />;
      case 3:
        return <Scene3Product durationInFrames={duration} />;
      case 4:
        return <Scene4MultiBranch durationInFrames={duration} />;
      case 5:
        return <Scene5Accounting durationInFrames={duration} />;
      case 6:
        return <Scene6Outro durationInFrames={duration} />;
      default:
        return null;
    }
  };

  return (
    <AbsoluteFill style={{ fontFamily }}>
      {/* Strict Light Mode Background */}
      <BrightBackground />

      {/* Background music (looped smoothly across full duration) */}
      {AUDIO.backsound.available && (
        <Loop durationInFrames={2850}>
          <Audio src={AUDIO.backsound.src} volume={musicVolume} />
        </Loop>
      )}

      {/* 6 Scenes + Per-Scene Voiceover Audio */}
      {SCENES.map((s) => (
        <Sequence
          key={s.id}
          from={s.from}
          durationInFrames={s.duration}
          name={`Scene ${s.id} - ${s.title}`}
        >
          {VOICEOVER_AVAILABLE && (
            <Audio src={voiceoverScene(s.id)} volume={VOICEOVER_VOLUME} />
          )}
          {renderScene(s.id, s.duration)}
        </Sequence>
      ))}

      {/* Global Subtitle Card in Bottom 25% Zone */}
      <SubtitleCard />
    </AbsoluteFill>
  );
};
