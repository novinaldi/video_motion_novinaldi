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
import { MODUL13_SCENES, Modul13SceneDef } from "../constants/modul13Data";
import { MODUL13_SUBTITLES } from "../utils/modul13Audio";
import { AlgrafikaPresenter3D } from "./AlgrafikaPresenter3D";
import { AlgrafikaWordCaption } from "./AlgrafikaWordCaption";

interface Algrafika3DStageProps {
  scene: Modul13SceneDef;
  durationInfo: SceneDurationInfo;
  layoutMode?: "hero" | "dock";
  children: React.ReactNode;
}

/**
 * Panggung Studio 3D Algrafika Ultra-Modern (1080x1920 @ 60fps):
 * - Perspektif 3D 1600px + kamera parallax lembut + step progress indicator modern.
 * - Geometri 3D clay & torus glass ring melayang di berbagai kedalaman Z.
 */
export const Algrafika3DStage: React.FC<Algrafika3DStageProps> = ({
  scene,
  durationInfo,
  layoutMode = "dock",
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subtitleEntry = MODUL13_SUBTITLES[String(scene.id)];
  const words = subtitleEntry?.words ?? [];
  const audioSrc =
    durationInfo.hasAudio && durationInfo.audioFileName
      ? staticFile(durationInfo.audioFileName)
      : null;

  const [bgTop, bgBottom, orb1, orb2] = scene.stageColors;
  const isDark = Boolean(scene.isDarkStage);

  const camRotateY = Math.sin(frame * 0.015) * 1.45;
  const camRotateX = Math.cos(frame * 0.013) * 0.9;

  const tagSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 140 },
  });
  const titleSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const sceneProgress = interpolate(
    frame,
    [0, Math.max(1, durationInfo.baseDurationInFrames)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const floatingProps = [
    { left: 66, top: 276, size: 52, radius: 18, rot: 16, color: orb1, z: -90 },
    { left: 952, top: 318, size: 60, radius: 99, rot: -18, color: orb2, z: -70 },
    { left: 82, top: 1365, size: 46, radius: 15, rot: 32, color: orb2, z: -80 },
    { left: 944, top: 1300, size: 56, radius: 20, rot: -26, color: orb1, z: -100 },
  ];

  const activeAccent = isDark ? "#38BDF8" : scene.accentHex;

  return (
    <AbsoluteFill
      style={{
        width: 1080,
        height: 1920,
        background: `linear-gradient(165deg, ${bgTop} 0%, ${bgBottom} 100%)`,
        overflow: "hidden",
        perspective: "1600px",
      }}
    >
      {/* 3D PARALLAX STUDIO BACKDROP */}
      <div
        style={{
          position: "absolute",
          inset: -36,
          transformStyle: "preserve-3d",
          transform: `rotateX(${camRotateX}deg) rotateY(${camRotateY}deg)`,
          pointerEvents: "none",
        }}
      >
        {/* Soft 3-Point Studio Mesh Glow Orbs */}
        <div
          style={{
            position: "absolute",
            left: -150,
            top: -120,
            width: 720,
            height: 720,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${orb1}5A 0%, transparent 68%)`,
            transform: `translateZ(-130px) translateY(${Math.sin(frame * 0.018) * 18}px)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -170,
            bottom: 170,
            width: 760,
            height: 760,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${orb2}52 0%, transparent 70%)`,
            transform: `translateZ(-110px) translateY(${Math.cos(frame * 0.016) * 18}px)`,
          }}
        />

        {/* Modern 3D Floating Torus Ring */}
        <div
          style={{
            position: "absolute",
            right: 84,
            top: 235 + Math.sin(frame * 0.03) * 12,
            width: 96,
            height: 96,
            borderRadius: "50%",
            border: `12px solid ${isDark ? "rgba(56,189,248,0.28)" : "rgba(255,255,255,0.75)"}`,
            boxShadow: `0 12px 24px rgba(15,23,42,0.12), inset 0 4px 10px rgba(255,255,255,0.6)`,
            transform: `translateZ(-75px) rotateX(52deg) rotateZ(${frame * 0.4}deg)`,
            opacity: isDark ? 0.5 : 0.72,
          }}
        />

        {/* Soft Perspective Studio Grid Floor */}
        <div
          style={{
            position: "absolute",
            left: -100,
            right: -100,
            bottom: -140,
            height: 740,
            backgroundImage: isDark
              ? "linear-gradient(to right, rgba(56,189,248,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.12) 1px, transparent 1px)"
              : "linear-gradient(to right, rgba(37,99,235,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.08) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            transform: "translateZ(-80px) rotateX(68deg)",
            transformOrigin: "bottom center",
            opacity: 0.85,
          }}
        />

        {/* Floating 3D Clay Geometric Shapes */}
        {floatingProps.map((item, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: item.left,
              top: item.top + Math.sin(frame * 0.038 + idx * 1.5) * 15,
              width: item.size,
              height: item.size,
              borderRadius: item.radius,
              background: `linear-gradient(135deg, #FFFFFF 0%, ${item.color} 100%)`,
              border: "2.5px solid rgba(255,255,255,0.88)",
              boxShadow: `0 8px 0 rgba(15,23,42,0.12), 0 18px 28px rgba(15,23,42,0.16), inset 0 3px 6px rgba(255,255,255,0.85)`,
              transform: `translateZ(${item.z}px) rotate(${
                item.rot + Math.sin(frame * 0.028 + idx) * 9
              }deg)`,
              opacity: isDark ? 0.42 : 0.75,
            }}
          />
        ))}
      </div>

      {/* Subtle Modern Outer Glass Rim */}
      <div
        style={{
          position: "absolute",
          inset: 16,
          borderRadius: 42,
          border: isDark
            ? "2px solid rgba(56, 189, 248, 0.24)"
            : "4px solid rgba(255, 255, 255, 0.68)",
          pointerEvents: "none",
          zIndex: 8,
        }}
      />

      {/* MAIN VERTICAL 9:16 CONTENT */}
      <div
        style={{
          position: "relative",
          zIndex: 12,
          width: "100%",
          height: "100%",
          padding: "40px 46px 46px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        {/* 0. TOP STORY STEP PROGRESS BAR (MODERN REELS/SHORTS FEEL) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            width: "100%",
            marginBottom: 14,
          }}
        >
          {MODUL13_SCENES.map((s) => {
            const isPast = s.id < scene.id;
            const isCurrent = s.id === scene.id;
            return (
              <div
                key={s.id}
                style={{
                  flex: 1,
                  height: 7,
                  borderRadius: 99,
                  background: isDark
                    ? "rgba(255,255,255,0.16)"
                    : "rgba(15,23,42,0.12)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: isPast
                      ? "100%"
                      : isCurrent
                      ? `${Math.round(sceneProgress * 100)}%`
                      : "0%",
                    borderRadius: 99,
                    background: activeAccent,
                    boxShadow: isCurrent ? `0 0 10px ${activeAccent}` : "none",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* 1. HEADER ZONE (3D CLAY PILL) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 22px",
              borderRadius: 999,
              background: isDark ? "#0F172A" : "#FFFFFF",
              border: `2.5px solid ${activeAccent}`,
              boxShadow: `0 6px 0 ${
                isDark ? "rgba(56,189,248,0.35)" : `${scene.accentHex}38`
              }, 0 12px 24px rgba(15, 23, 42, 0.14)`,
              transform: `translateY(${interpolate(
                tagSpring,
                [0, 1],
                [-14, 0]
              )}px) scale(${tagSpring})`,
              opacity: tagSpring,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: activeAccent,
              }}
            />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 16.5,
                fontWeight: 900,
                letterSpacing: "0.11em",
                color: activeAccent,
                textTransform: "uppercase",
              }}
            >
              {scene.tag}
            </span>
          </div>

          <div
            style={{
              margin: "11px 0 8px",
              padding: "10px 28px",
              borderRadius: 24,
              background: isDark
                ? "rgba(15, 23, 42, 0.84)"
                : "rgba(255, 255, 255, 0.92)",
              border: isDark
                ? "2px solid rgba(56, 189, 248, 0.30)"
                : "2px solid rgba(255, 255, 255, 0.98)",
              boxShadow: isDark
                ? "0 8px 0 rgba(2,6,23,0.7), 0 16px 32px rgba(0,0,0,0.4)"
                : "0 7px 0 rgba(148,163,184,0.28), 0 16px 28px rgba(15,23,42,0.10)",
              transform: `translateY(${interpolate(
                titleSpring,
                [0, 1],
                [14, 0]
              )}px)`,
              opacity: titleSpring,
            }}
          >
            <h1
              style={{
                margin: 0,
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 43,
                fontWeight: 900,
                lineHeight: 1.14,
                letterSpacing: "-0.025em",
                color: isDark ? "#F8FAFC" : "#0F172A",
                maxWidth: 920,
              }}
            >
              {scene.title}
            </h1>
          </div>

          <div
            style={{
              padding: "6px 20px",
              borderRadius: 14,
              background: isDark
                ? "rgba(30, 41, 59, 0.80)"
                : "rgba(255, 255, 255, 0.80)",
              border: isDark
                ? "1px solid rgba(148,163,184,0.25)"
                : "1px solid rgba(15,23,42,0.08)",
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 19.5,
              fontWeight: 700,
              color: isDark ? "#CBD5E1" : "#334155",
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
            margin: "14px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {children}
        </div>

        {/* 3. BOTTOM AREA: DOCKED 3D PRESENTER + WORD-BY-WORD CAPTION */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            width: "100%",
          }}
        >
          {layoutMode === "dock" && (
            <AlgrafikaPresenter3D
              pose={scene.pose}
              audioSrc={audioSrc}
              hasAudio={durationInfo.hasAudio}
              variant="dock"
              accentHex={scene.accentHex}
              isDarkStage={isDark}
            />
          )}

          <AlgrafikaWordCaption
            words={words}
            highlights={scene.highlights}
            accentHex={scene.accentHex}
            compact={layoutMode === "dock"}
            isDarkStage={isDark}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
