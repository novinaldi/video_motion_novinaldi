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
import { Modul12Mood, Modul12SceneDef } from "../constants/modul12Data";
import { MODUL12_SUBTITLES } from "../utils/modul12Audio";
import { TalkingCartoonAvatar } from "./TalkingCartoonAvatar";
import { WordByWordCaption } from "./WordByWordCaption";

interface Modul12SceneShellProps {
  scene: Modul12SceneDef;
  durationInfo: SceneDurationInfo;
  layoutMode?: "hero" | "dock";
  children: React.ReactNode;
}

const MOOD_BACKGROUNDS: Record<
  Modul12Mood,
  { bg: string; glowTop: string; glowBottom: string }
> = {
  "intro-blue": {
    bg: "linear-gradient(180deg, #050B1A 0%, #0D1933 48%, #10203E 100%)",
    glowTop: "rgba(37, 99, 235, 0.28)",
    glowBottom: "rgba(56, 189, 248, 0.20)",
  },
  "backend-cyan": {
    bg: "linear-gradient(180deg, #040D1A 0%, #091B30 48%, #0C2538 100%)",
    glowTop: "rgba(6, 182, 212, 0.26)",
    glowBottom: "rgba(37, 99, 235, 0.20)",
  },
  "fix-amber": {
    bg: "linear-gradient(180deg, #090C18 0%, #16182C 48%, #1E1826 100%)",
    glowTop: "rgba(245, 158, 11, 0.24)",
    glowBottom: "rgba(244, 63, 94, 0.16)",
  },
  "demo-emerald": {
    bg: "linear-gradient(180deg, #05121B 0%, #09202D 48%, #0B2A30 100%)",
    glowTop: "rgba(16, 185, 129, 0.26)",
    glowBottom: "rgba(56, 189, 248, 0.18)",
  },
  "demo-indigo": {
    bg: "linear-gradient(180deg, #060B1E 0%, #0F1736 48%, #151E42 100%)",
    glowTop: "rgba(96, 165, 250, 0.26)",
    glowBottom: "rgba(99, 102, 241, 0.22)",
  },
  "outro-gold": {
    bg: "linear-gradient(180deg, #080E1F 0%, #121B32 45%, #1F1B24 100%)",
    glowTop: "rgba(251, 191, 36, 0.28)",
    glowBottom: "rgba(16, 185, 129, 0.20)",
  },
};

export const Modul12SceneShell: React.FC<Modul12SceneShellProps> = ({
  scene,
  durationInfo,
  layoutMode = "dock",
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subtitleEntry = MODUL12_SUBTITLES[String(scene.id)];
  const words = subtitleEntry?.words ?? [];
  const audioSrc =
    durationInfo.hasAudio && durationInfo.audioFileName
      ? staticFile(durationInfo.audioFileName)
      : null;

  const palette = MOOD_BACKGROUNDS[scene.mood];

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
        padding: "52px 46px 52px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* Ambient Animated Background Orbs */}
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
      {/* Subtle Blueprint Tech Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          pointerEvents: "none",
        }}
      />

      {/* 1. HEADER ZONE */}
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
            padding: "8px 22px",
            borderRadius: 999,
            background: "rgba(15, 23, 42, 0.80)",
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
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: scene.accentHex,
              textTransform: "uppercase",
            }}
          >
            {scene.tag}
          </span>
        </div>

        <h1
          style={{
            margin: "14px 0 6px",
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 47,
            fontWeight: 900,
            lineHeight: 1.15,
            letterSpacing: "-0.025em",
            color: "#FFFFFF",
            textShadow: "0 6px 24px rgba(0,0,0,0.65)",
            maxWidth: 960,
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
            fontSize: 21,
            fontWeight: 600,
            color: "#94A3B8",
            maxWidth: 900,
            opacity: titleSpring,
          }}
        >
          {scene.subtitle}
        </p>
      </div>

      {/* 2. MIDDLE VISUAL STAGE */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          flex: 1,
          width: "100%",
          margin: "22px 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>

      {/* 3. BOTTOM AREA: TALKING CARTOON AVATAR + WORD-BY-WORD CAPTION */}
      <div
        style={{
          position: "relative",
          zIndex: 15,
          display: "flex",
          alignItems: "center",
          gap: 18,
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

        <WordByWordCaption
          words={words}
          highlights={scene.highlights}
          accentHex={scene.accentHex}
          compact={layoutMode === "dock"}
        />
      </div>
    </AbsoluteFill>
  );
};
