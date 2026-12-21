import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { STARLA_CONFIG } from "./constants/starlaConfig";
import { StarlaCompositionProps } from "./utils/starlaAudio";
import { getInterpolatedStarlaTheme, withAlpha } from "./utils/starlaTheme";
import { PaperCut3DWorld } from "./components/PaperCut3DWorld";
import { CreatorBadgeTopRight } from "./components/CreatorBadgeTopRight";
import { PaperCutLaravelIDE } from "./components/PaperCutLaravelIDE";
import { PaperCutLyricRibbon } from "./components/PaperCutLyricRibbon";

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

/**
 * Komposisi utama StarlaLaravelStory (9:16, 1080x1920, 60 fps):
 * - Audio murni dari public/audio/starla.MP3 tanpa SFX tambahan.
 * - Diorama Paper-Cut 3D super smooth tanpa efek blink.
 * - Editor PHP / Laravel yang mengetik kode sinkron dengan lirik lagu.
 * - Foto "novinaldi.jfif" + nama "Novinaldi" di sudut kanan atas.
 */
export const StarlaLaravelVideo: React.FC<StarlaCompositionProps> = ({
  durationSeconds,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentSec = frame / fps;
  const theme = getInterpolatedStarlaTheme(currentSec);

  const headerEnter = interpolate(frame, [0, Math.round(fps * 0.85)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const headerY = interpolate(headerEnter, [0, 1], [-16, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.skyTop,
        fontFamily: jakartaFamily,
        overflow: "hidden",
      }}
    >
      {/* Audio murni dari starla.MP3 */}
      <Audio src={staticFile(STARLA_CONFIG.audioPath)} volume={1.0} />

      {/* 3D Layered Paper-Cut Shadowbox World */}
      <PaperCut3DWorld theme={theme} currentSec={currentSec} />

      {/* Top-Left Act & Title Paper Pill (balances Top-Right Novinaldi badge) */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 44,
          zIndex: 35,
          opacity: headerEnter,
          transform: `translateY(${headerY}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 10,
          maxWidth: 600,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            background: theme.cardPaper,
            border: `2px solid ${withAlpha(theme.accent, 0.28)}`,
            boxShadow:
              "0 5px 0 rgba(190, 174, 146, 0.72), 0 12px 24px rgba(15, 23, 42, 0.14)",
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              background: theme.accent,
            }}
          />
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.09em",
              color: theme.accent,
              textTransform: "uppercase",
            }}
          >
            {theme.label}
          </span>
        </div>

        <div
          style={{
            padding: "8px 20px",
            borderRadius: 18,
            background: "rgba(255, 253, 248, 0.90)",
            border: "2px solid rgba(255, 255, 255, 0.95)",
            boxShadow:
              "0 5px 0 rgba(190, 174, 146, 0.65), 0 12px 22px rgba(15, 23, 42, 0.12)",
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 27,
              fontWeight: 900,
              color: "#0F172A",
              letterSpacing: "-0.025em",
            }}
          >
            Surat Cinta Untuk Starla
          </span>
        </div>
      </div>

      {/* Top-Right Creator Badge: novinaldi.jfif + "Novinaldi" */}
      <CreatorBadgeTopRight theme={theme} />

      {/* Centerpiece: 3D Paper-Cut PHP Laravel Typing IDE */}
      <PaperCutLaravelIDE theme={theme} currentSec={currentSec} />

      {/* Bottom: 3D Paper-Cut Synced Lyric Ribbon & Smoothed Acoustic Bars */}
      <PaperCutLyricRibbon
        theme={theme}
        currentSec={currentSec}
        totalDurationSec={durationSeconds}
      />
    </AbsoluteFill>
  );
};
