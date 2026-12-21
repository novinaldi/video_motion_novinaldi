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
import { NeoFeederSceneDef } from "../constants/neofeederData";
import { NEOFEEDER_SUBTITLES } from "../utils/neofeederAudio";
import { PaperCutCharacter3D } from "./PaperCutCharacter3D";
import { PaperCutWordCaption } from "./PaperCutWordCaption";

interface PaperCut3DStageProps {
  scene: NeoFeederSceneDef;
  durationInfo: SceneDurationInfo;
  characterImage: string;
  layoutMode?: "hero" | "dock";
  children: React.ReactNode;
}

/**
 * Diorama Paper Cut 3D Multi-Lapis (Shadowbox Theatre):
 * - 4 lapisan kertas craft pada kedalaman Z berbeda di dalam perspektif 3D.
 * - Tekstur serat kertas SVG halus + bayangan tepi potongan kertas nyata.
 * - Kamera 3D berayun parallax lembut untuk menegaskan efek kedalaman.
 */
export const PaperCut3DStage: React.FC<PaperCut3DStageProps> = ({
  scene,
  durationInfo,
  characterImage,
  layoutMode = "dock",
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subtitleEntry = NEOFEEDER_SUBTITLES[String(scene.id)];
  const words = subtitleEntry?.words ?? [];
  const audioSrc =
    durationInfo.hasAudio && durationInfo.audioFileName
      ? staticFile(durationInfo.audioFileName)
      : null;

  const [bgBack, layerMid1, layerMid2, layerFront] = scene.paperColors;
  const isDarkSky =
    scene.mood === "blueprint-docker" || scene.mood === "coral-alert";

  // Gentle 3D camera parallax sway
  const camRotateY = Math.sin(frame * 0.018) * 1.4;
  const camRotateX = Math.cos(frame * 0.015) * 0.9;
  const layer1Shift = Math.sin(frame * 0.018) * 14;
  const layer2Shift = Math.sin(frame * 0.018 + 0.6) * 22;
  const layer3Shift = Math.sin(frame * 0.018 + 1.2) * 30;

  const tagSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 135 },
  });
  const titleSpring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 14, stiffness: 125 },
  });

  return (
    <AbsoluteFill
      style={{
        width: 1080,
        height: 1920,
        backgroundColor: bgBack,
        overflow: "hidden",
        perspective: "1500px",
      }}
    >
      {/* 3D PARALLAX SHADOWBOX BACKDROP */}
      <div
        style={{
          position: "absolute",
          inset: -40,
          transformStyle: "preserve-3d",
          transform: `rotateX(${camRotateX}deg) rotateY(${camRotateY}deg)`,
          pointerEvents: "none",
        }}
      >
        {/* Static Pre-Baked Paper Grain Overlay (Zero CPU feTurbulence overhead) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${staticFile("images/neofeeder/paper_grain.png")})`,
            backgroundRepeat: "repeat",
            backgroundSize: "256px 256px",
            opacity: 0.9,
            zIndex: 5,
            pointerEvents: "none",
          }}
        />

        {/* Top Paper-Cut Cloud / Canopy Silhouette (Layer 1) */}
        <svg
          viewBox="0 0 1160 320"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            top: -10,
            left: -40,
            width: 1240,
            height: 280,
            transform: `translateZ(-110px) translateX(${layer1Shift}px)`,
          }}
        >
          <path
            d="M0,0 L1160,0 L1160,164 Q1010,224 860,169 Q700,114 540,184 Q370,239 210,164 Q95,124 0,184 Z"
            fill="rgba(15, 23, 42, 0.14)"
          />
          <path
            d="M0,0 L1160,0 L1160,153 Q1010,213 860,158 Q700,103 540,173 Q370,228 210,153 Q95,113 0,173 Z"
            fill="rgba(15, 23, 42, 0.12)"
          />
          <path
            d="M0,0 L1160,0 L1160,145 Q1010,205 860,150 Q700,95 540,165 Q370,220 210,145 Q95,105 0,165 Z"
            fill={layerMid1}
          />
          <path
            d="M0,0 L1160,0 L1160,103 Q970,153 810,109 Q640,67 470,126 Q295,173 145,111 Q60,87 0,123 Z"
            fill="rgba(15, 23, 42, 0.14)"
          />
          <path
            d="M0,0 L1160,0 L1160,92 Q970,142 810,98 Q640,56 470,115 Q295,162 145,100 Q60,76 0,112 Z"
            fill={layerMid2}
            opacity="0.92"
          />
        </svg>

        {/* Mid-Stage Paper-Cut Rolling Hills (Layer 2) */}
        <svg
          viewBox="0 0 1160 720"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            bottom: 340,
            left: -40,
            width: 1240,
            height: 700,
            transform: `translateZ(-65px) translateX(${layer2Shift}px)`,
          }}
        >
          <path
            d="M0,242 Q220,102 460,212 Q720,322 940,152 Q1060,77 1160,162 L1160,720 L0,720 Z"
            fill="rgba(15, 23, 42, 0.12)"
          />
          <path
            d="M0,260 Q220,120 460,230 Q720,340 940,170 Q1060,95 1160,180 L1160,720 L0,720 Z"
            fill={layerMid1}
          />
          <path
            d="M0,346 Q260,226 530,336 Q780,431 1160,266 L1160,720 L0,720 Z"
            fill="rgba(15, 23, 42, 0.14)"
          />
          <path
            d="M0,360 Q260,240 530,350 Q780,445 1160,280 L1160,720 L0,720 Z"
            fill={layerMid2}
          />
        </svg>

        {/* Foreground Curved Craft Stage Floor (Layer 3) */}
        <svg
          viewBox="0 0 1160 560"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            bottom: -10,
            left: -40,
            width: 1240,
            height: 580,
            transform: `translateZ(-20px) translateX(${layer3Shift}px)`,
          }}
        >
          <path
            d="M0,112 Q300,17 580,87 Q880,157 1160,57 L1160,560 L0,560 Z"
            fill="rgba(15, 23, 42, 0.14)"
          />
          <path
            d="M0,130 Q300,35 580,105 Q880,175 1160,75 L1160,560 L0,560 Z"
            fill={layerFront}
          />
          <path
            d="M0,136 Q300,41 580,111 Q880,181 1160,81"
            fill="none"
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="5"
          />
        </svg>

        {/* Floating Origami / Paper-Cut Geometric Confetti */}
        {[
          { left: 95, top: 340, size: 28, rot: 22, color: scene.accentHex },
          { left: 940, top: 410, size: 34, rot: -18, color: "#F59E0B" },
          { left: 130, top: 1320, size: 24, rot: 40, color: layerMid2 },
          { left: 920, top: 1260, size: 30, rot: -28, color: scene.accentHex },
        ].map((shape, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: shape.left,
              top:
                shape.top +
                Math.sin(frame * 0.045 + idx * 1.4) * 14,
              width: shape.size,
              height: shape.size,
              background: shape.color,
              borderRadius: idx % 2 === 0 ? 6 : "50% 0 50% 50%",
              border: "2px solid rgba(255,255,255,0.7)",
              transform: `rotate(${shape.rot + Math.sin(frame * 0.03 + idx) * 10}deg)`,
              boxShadow: "0 8px 16px rgba(15,23,42,0.22)",
              opacity: 0.78,
            }}
          />
        ))}
      </div>

      {/* Shadowbox Inner Vignette Frame (Cardstock Border) */}
      <div
        style={{
          position: "absolute",
          inset: 18,
          borderRadius: 42,
          border: "6px solid rgba(255, 253, 248, 0.55)",
          boxShadow: "inset 0 0 55px rgba(15, 23, 42, 0.18)",
          pointerEvents: "none",
          zIndex: 8,
        }}
      />

      {/* MAIN FOREGROUND CONTENT COLUMN */}
      <div
        style={{
          position: "relative",
          zIndex: 12,
          width: "100%",
          height: "100%",
          padding: "54px 48px 54px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        {/* 1. FOLDED PAPER HEADER ZONE */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Folded Paper Ticket Tag */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "9px 26px",
              borderRadius: 999,
              background: "#FFFDF8",
              border: `2.5px solid ${scene.accentHex}`,
              boxShadow: `0 6px 0 ${scene.accentHex}55, 0 14px 26px rgba(15, 23, 42, 0.22)`,
              transform: `translateY(${interpolate(
                tagSpring,
                [0, 1],
                [-18, 0]
              )}px) scale(${tagSpring})`,
              opacity: tagSpring,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: scene.accentHex,
              }}
            />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: "0.14em",
                color: scene.accentHex,
                textTransform: "uppercase",
              }}
            >
              {scene.tag}
            </span>
          </div>

          {/* Paper-Cut Layered Headline */}
          <div
            style={{
              margin: "14px 0 8px",
              padding: "10px 30px",
              borderRadius: 20,
              background: isDarkSky
                ? "rgba(15, 23, 42, 0.45)"
                : "rgba(255, 253, 248, 0.88)",
              border: isDarkSky
                ? "1.5px solid rgba(255,255,255,0.16)"
                : "2px solid rgba(255,255,255,0.95)",
              boxShadow: isDarkSky
                ? "0 12px 26px rgba(0,0,0,0.3)"
                : "0 6px 0 rgba(210, 196, 170, 0.65), 0 14px 26px rgba(15, 23, 42, 0.14)",
              transform: `translateY(${interpolate(
                titleSpring,
                [0, 1],
                [18, 0]
              )}px)`,
              opacity: titleSpring,
            }}
          >
            <h1
              style={{
                margin: 0,
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 50,
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: isDarkSky ? "#FFFDF8" : "#0F172A",
                maxWidth: 920,
              }}
            >
              {scene.title}
            </h1>
          </div>

          {/* Subtitle Pill */}
          <div
            style={{
              padding: "6px 20px",
              borderRadius: 12,
              background: isDarkSky
                ? "rgba(15, 23, 42, 0.55)"
                : "rgba(255, 253, 248, 0.78)",
              border: isDarkSky
                ? "1px solid rgba(255,255,255,0.18)"
                : "1px solid rgba(15,23,42,0.08)",
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 21,
              fontWeight: 700,
              color: isDarkSky ? "#E2E8F0" : "#334155",
              opacity: titleSpring,
            }}
          >
            {scene.subtitle}
          </div>
        </div>

        {/* 2. MIDDLE 3D DIORAMA STAGE */}
        <div
          style={{
            flex: 1,
            width: "100%",
            margin: "20px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {children}
        </div>

        {/* 3. BOTTOM AREA: DOCKED 3D CHARACTER + PAPER CUT CAPTION */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            width: "100%",
          }}
        >
          {layoutMode === "dock" && (
            <PaperCutCharacter3D
              imagePath={characterImage}
              audioSrc={audioSrc}
              hasAudio={durationInfo.hasAudio}
              variant="dock"
              accentHex={scene.accentHex}
            />
          )}

          <PaperCutWordCaption
            words={words}
            highlights={scene.highlights}
            accentHex={scene.accentHex}
            compact={layoutMode === "dock"}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
