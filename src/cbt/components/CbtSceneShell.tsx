import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { SceneDurationInfo } from "../../types";
import { THEME } from "../../constants/theme";
import { BackgroundGradient } from "../../components/layout/BackgroundGradient";
import { SceneBadge } from "../../components/header/SceneBadge";
import { AnimatedHeadline } from "../../components/header/AnimatedHeadline";
import { TalkingRobot } from "../../components/narrator/TalkingRobot";
import { CbtSceneConfig } from "../constants/cbtScenesData";
import subtitlesRaw from "../constants/cbtSubtitles.json";
import { CbtSubtitleEntry } from "../utils/cbtAudioDuration";
import { TopLeftCreatorBadge } from "./TopLeftCreatorBadge";
import { TopRightSchoolLogo } from "./TopRightSchoolLogo";
import { InteractiveScreenshotStage } from "./InteractiveScreenshotStage";
import { CbtOutroShowcase } from "./CbtOutroShowcase";
import { WordByWordCaption } from "./WordByWordCaption";

interface CbtSceneShellProps {
  sceneConfig: CbtSceneConfig;
  durationInfo: SceneDurationInfo;
}

const SUBTITLES_MAP = subtitlesRaw as Record<string, CbtSubtitleEntry>;

const ACCENT_HEX_MAP: Record<CbtSceneConfig["accentColor"], string> = {
  crimson: THEME.colors.crimsonLight,
  amber: THEME.colors.goldLight,
  cyan: THEME.colors.cyanLight,
  gold: THEME.colors.goldLight,
  emerald: THEME.colors.emeraldLight,
};

export const CbtSceneShell: React.FC<CbtSceneShellProps> = ({
  sceneConfig,
  durationInfo,
}) => {
  const audioFile = durationInfo.audioFileName || `voice${sceneConfig.id}.wav`;
  const audioSrc = durationInfo.hasAudio
    ? staticFile(`audio/${audioFile}`)
    : null;

  const accentHex = ACCENT_HEX_MAP[sceneConfig.accentColor];
  const subtitleEntry = SUBTITLES_MAP[String(sceneConfig.id)];
  const subtitleWords = subtitleEntry?.words ?? [];

  return (
    <AbsoluteFill
      style={{
        width: 1080,
        height: 1920,
        padding: "30px 40px 36px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <BackgroundGradient />

      {/* 1. TOP BRANDING BAR: Foto Novinaldi (Kiri Atas) + Logo SIAKAD ProfilPt (Kanan Atas) */}
      <div
        style={{
          position: "relative",
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          marginBottom: 14,
        }}
      >
        <TopLeftCreatorBadge
          audioSrc={audioSrc}
          hasAudio={durationInfo.hasAudio}
        />
        <TopRightSchoolLogo />
      </div>

      {/* 2. SCENE HEADER ZONE */}
      <div
        style={{
          position: "relative",
          zIndex: 15,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          width: "100%",
        }}
      >
        <SceneBadge badgeText={sceneConfig.badge} />
        <AnimatedHeadline
          text={sceneConfig.title}
          highlightWords={sceneConfig.highlights}
          size={42}
        />
        <p
          style={{
            margin: "2px 0 0",
            fontFamily: "'Inter', sans-serif",
            fontSize: 20,
            fontWeight: 600,
            color: "#94A3B8",
            letterSpacing: "0.01em",
          }}
        >
          {sceneConfig.subtitle}
        </p>
      </div>

      {/* 3. MIDDLE INTERACTIVE STAGE */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          flex: 1,
          minHeight: 0,
          width: "100%",
          margin: "16px 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {sceneConfig.isOutro ? (
          <CbtOutroShowcase sfxEvents={sceneConfig.sfxEvents} />
        ) : (
          <InteractiveScreenshotStage
            screenshot={sceneConfig.screenshot || "images/Screenshot_1.png"}
            url={sceneConfig.url}
            accentColor={accentHex}
            cameraKeyframes={sceneConfig.cameraKeyframes}
            cursorKeyframes={sceneConfig.cursorKeyframes}
            callouts={sceneConfig.callouts}
            sfxEvents={sceneConfig.sfxEvents}
            shakeAtFrame={sceneConfig.shakeAtFrame}
          />
        )}
      </div>

      {/* 4. BOTTOM NARRATOR ROBOT + KINETIC WORD-BY-WORD CAPTION DOCK */}
      <div
        style={{
          position: "relative",
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          gap: 16,
          width: "100%",
        }}
      >
        <TalkingRobot
          audioSrc={audioSrc}
          hasAudio={durationInfo.hasAudio}
          isWaving={sceneConfig.id === 12}
          scale={0.84}
        />

        <WordByWordCaption
          words={subtitleWords}
          highlights={sceneConfig.highlights}
          accentColor={accentHex}
        />
      </div>
    </AbsoluteFill>
  );
};
