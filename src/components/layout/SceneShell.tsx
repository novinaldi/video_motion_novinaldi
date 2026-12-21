import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { SceneData, SceneDurationInfo } from "../../types";
import { THEME } from "../../constants/theme";
import { BackgroundGradient } from "./BackgroundGradient";
import { SceneBadge } from "../header/SceneBadge";
import { AnimatedHeadline } from "../header/AnimatedHeadline";
import { CreatorProfile } from "../narrator/CreatorProfile";
import { TalkingRobot } from "../narrator/TalkingRobot";
import { SubtitleBox } from "../narrator/SubtitleBox";

interface SceneShellProps {
  scene: SceneData;
  durationInfo: SceneDurationInfo;
  highlightWords?: string[];
  topSlot?: React.ReactNode;
  children: React.ReactNode;
}

export const SceneShell: React.FC<SceneShellProps> = ({
  scene,
  durationInfo,
  highlightWords = [],
  topSlot,
  children,
}) => {
  const audioFile = durationInfo.audioFileName || scene.audioFileName;
  const audioSrc = durationInfo.hasAudio
    ? staticFile(`audio/${audioFile}`)
    : null;

  const accentHexMap: Record<SceneData["accentColor"], string> = {
    crimson: THEME.colors.crimsonLight,
    amber: THEME.colors.goldLight,
    cyan: THEME.colors.cyanLight,
    gold: THEME.colors.goldLight,
    emerald: THEME.colors.emeraldLight,
  };

  const accentHex = accentHexMap[scene.accentColor];

  return (
    <AbsoluteFill
      style={{
        width: 1080,
        height: 1920,
        padding: "42px 46px 48px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <BackgroundGradient />

      {/* 1. TOP HEADER ZONE */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          width: "100%",
        }}
      >
        <SceneBadge badgeText={scene.badge} />
        <AnimatedHeadline
          text={scene.title}
          highlightWords={highlightWords}
          size={46}
        />
        <p
          style={{
            margin: "2px 0 0",
            fontFamily: "'Inter', sans-serif",
            fontSize: 21,
            fontWeight: 600,
            color: "#94A3B8",
            letterSpacing: "0.01em",
          }}
        >
          {scene.subtitle}
        </p>

        {topSlot && (
          <div
            style={{
              marginTop: 18,
              display: "flex",
              justifyContent: "center",
              width: "100%",
            }}
          >
            {topSlot}
          </div>
        )}
      </div>

      {/* 2. MIDDLE VECTOR ANIMATION STAGE */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          flex: 1,
          width: "100%",
          margin: "18px 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>

      {/* 3. BOTTOM SPEAKER BADGE + TALKING ROBOT + SUBTITLE DOCK */}
      <div
        style={{
          position: "relative",
          zIndex: 15,
          display: "flex",
          alignItems: "center",
          gap: 14,
          width: "100%",
        }}
      >
        {/* Mode Speaker Badge (Semua Scene) dengan Audio-Reactive Glow Ring */}
        <CreatorProfile
          mode="badge"
          audioSrc={audioSrc}
          hasAudio={durationInfo.hasAudio}
        />

        {/* Audio-Reactive Talking Robot */}
        <TalkingRobot
          audioSrc={audioSrc}
          hasAudio={durationInfo.hasAudio}
          isWaving={scene.id === 7}
          scale={0.86}
        />

        {/* Dynamic Subtitle Box */}
        <SubtitleBox
          narration={scene.narration}
          highlights={scene.highlights}
          accentColor={accentHex}
        />
      </div>
    </AbsoluteFill>
  );
};
