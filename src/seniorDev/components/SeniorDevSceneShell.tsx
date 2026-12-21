import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SceneDurationInfo } from "../../types";
import { SeniorDevSceneDef } from "../constants/seniorDevData";
import { SENIOR_DEV_SUBTITLES } from "../utils/seniorDevAudio";
import { TalkingCartoonAvatar } from "./TalkingCartoonAvatar";
import { StoryWordCaption } from "./StoryWordCaption";

interface SeniorDevSceneShellProps {
  scene: SeniorDevSceneDef;
  durationInfo: SceneDurationInfo;
  layoutMode?: "hero" | "dock";
  children: React.ReactNode;
}

const MOOD_BACKGROUNDS: Record<
  SeniorDevSceneDef["mood"],
  { bg: string; glowTop: string; glowBottom: string }
> = {
  "warm-night": {
    bg: "linear-gradient(180deg, #070B16 0%, #10172A 48%, #1C1929 100%)",
    glowTop: "rgba(245, 158, 11, 0.22)",
    glowBottom: "rgba(56, 189, 248, 0.14)",
  },
  "midnight-focus": {
    bg: "linear-gradient(180deg, #060A15 0%, #0E162B 50%, #171E36 100%)",
    glowTop: "rgba(56, 189, 248, 0.18)",
    glowBottom: "rgba(245, 158, 11, 0.16)",
  },
  "crimson-debug": {
    bg: "linear-gradient(180deg, #0A0814 0%, #181022 50%, #1F121D 100%)",
    glowTop: "rgba(239, 68, 68, 0.22)",
    glowBottom: "rgba(245, 158, 11, 0.16)",
  },
  "ai-bright": {
    bg: "linear-gradient(180deg, #061826 0%, #0A2538 48%, #0C2D36 100%)",
    glowTop: "rgba(52, 211, 153, 0.26)",
    glowBottom: "rgba(56, 189, 248, 0.24)",
  },
  "golden-outro": {
    bg: "linear-gradient(180deg, #0A1120 0%, #151E32 45%, #231D1E 100%)",
    glowTop: "rgba(251, 191, 36, 0.26)",
    glowBottom: "rgba(52, 211, 153, 0.20)",
  },
};

export const SeniorDevSceneShell: React.FC<SeniorDevSceneShellProps> = ({
  scene,
  durationInfo,
  layoutMode = "dock",
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subtitleEntry = SENIOR_DEV_SUBTITLES[String(scene.id)];
  const words = subtitleEntry?.words ?? [];
  const audioSrc =
    durationInfo.hasAudio && durationInfo.audioFileName
      ? staticFile(durationInfo.audioFileName)
      : null;

  const palette = MOOD_BACKGROUNDS[scene.mood];

  // Top badge & headline smooth spring entrance
  const tagSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 140 },
  });
  const titleSpring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  const pulseA = interpolate(Math.sin(frame * 0.035), [-1, 1], [0.85, 1.15]);
  const pulseB = interpolate(Math.cos(frame * 0.028), [-1, 1], [0.85, 1.15]);

  return (
    <AbsoluteFill
      style={{
        width: 1080,
        height: 1920,
        background: palette.bg,
        padding: "54px 48px 56px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* Ambient Animated Background Orbs & Subtle Grid */}
      <div
        style={{
          position: "absolute",
          top: -180,
          right: -140,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${palette.glowTop} 0%, transparent 70%)`,
          transform: `scale(${pulseA})`,
          filter: "blur(65px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -180,
          left: -140,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${palette.glowBottom} 0%, transparent 70%)`,
          transform: `scale(${pulseB})`,
          filter: "blur(75px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.026) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.026) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          pointerEvents: "none",
        }}
      />

      {/* 1. TOP HEADER ZONE (Minimalist & Berwibawa — Tanpa kata "Scene" / "Naskah") */}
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
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 24px",
            borderRadius: 999,
            background: "rgba(15, 23, 42, 0.78)",
            border: `1.5px solid ${scene.accentHex}88`,
            boxShadow: `0 0 24px ${scene.accentHex}26`,
            transform: `translateY(${interpolate(tagSpring, [0, 1], [-18, 0])}px) scale(${tagSpring})`,
            opacity: tagSpring,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              background: scene.accentHex,
              boxShadow: `0 0 10px ${scene.accentHex}`,
            }}
          />
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: scene.accentHex,
              textTransform: "uppercase",
            }}
          >
            {scene.tag}
          </span>
        </div>

        <h1
          style={{
            margin: "16px 0 8px",
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 50,
            fontWeight: 900,
            lineHeight: 1.15,
            letterSpacing: "-0.025em",
            color: "#FFFFFF",
            textShadow: "0 6px 24px rgba(0,0,0,0.65)",
            maxWidth: 940,
            transform: `translateY(${interpolate(titleSpring, [0, 1], [18, 0])}px)`,
            opacity: titleSpring,
          }}
        >
          {scene.title}
        </h1>

        <p
          style={{
            margin: 0,
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 22,
            fontWeight: 600,
            color: "#94A3B8",
            maxWidth: 880,
            opacity: titleSpring,
          }}
        >
          {scene.subtitle}
        </p>
      </div>

      {/* 2. MIDDLE STORYTELLING VISUAL STAGE */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          flex: 1,
          width: "100%",
          margin: "24px 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>

      {/* 3. BOTTOM AREA: TALKING CARTOON + KINETIC WORD-BY-WORD CAPTION */}
      <div
        style={{
          position: "relative",
          zIndex: 15,
          display: "flex",
          alignItems: "center",
          gap: 20,
          width: "100%",
        }}
      >
        {layoutMode === "dock" && (
          <TalkingCartoonAvatar
            audioSrc={audioSrc}
            hasAudio={durationInfo.hasAudio}
            variant="dock"
            accentHex={scene.accentHex}
          />
        )}

        <StoryWordCaption
          words={words}
          highlights={scene.highlights}
          accentHex={scene.accentHex}
          compact={layoutMode === "dock"}
        />
      </div>
    </AbsoluteFill>
  );
};
