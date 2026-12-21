import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { STARLA_CONFIG, StarlaActTheme } from "../constants/starlaConfig";

interface PaperCut3DWorldProps {
  theme: StarlaActTheme;
  currentSec: number;
}

/**
 * Diorama Paper-Cut 3D Multi-Lapis (Shadowbox Theatre):
 * - 4 lapis kertas craft pada kedalaman Z berbeda (-180px s/d -25px) di dalam perspective 1600px.
 * - Gerakan parallax sangat lambat dan tenang (tanpa blink, tanpa flash, tanpa guncangan).
 * - Tekstur serat kertas pre-baked (paper_grain.png) dengan nol beban CPU.
 */
export const PaperCut3DWorld: React.FC<PaperCut3DWorldProps> = ({
  theme,
  currentSec,
}) => {
  const frame = useCurrentFrame();

  // Ultra-slow organic 3D camera breathing (1 full cycle ~ 15 seconds)
  const camRotateY = Math.sin(frame * 0.007) * 1.45;
  const camRotateX = Math.cos(frame * 0.006) * 0.95;

  // Subtle parallax shifts per Z-depth layer
  const shiftFar = Math.sin(frame * 0.007) * 10;
  const shiftMid = Math.sin(frame * 0.007 + 0.5) * 18;
  const shiftNear = Math.sin(frame * 0.007 + 1.0) * 26;

  // Gentle push-in as the song builds toward the chorus
  const chorusDepthBoost = Math.min(1, Math.max(0, (currentSec - 45) / 20)) * 22;

  const origamiDecor = [
    { left: 78, top: 310, size: 28, baseRot: 18, phase: 0.2, shape: "diamond" },
    { left: 965, top: 360, size: 32, baseRot: -16, phase: 1.5, shape: "petal" },
    { left: 90, top: 1290, size: 26, baseRot: 32, phase: 2.8, shape: "petal" },
    { left: 952, top: 1220, size: 30, baseRot: -24, phase: 4.1, shape: "diamond" },
  ] as const;

  return (
    <AbsoluteFill
      style={{
        width: STARLA_CONFIG.width,
        height: STARLA_CONFIG.height,
        background: `linear-gradient(180deg, ${theme.skyTop} 0%, ${theme.skyBottom} 100%)`,
        overflow: "hidden",
        perspective: "1600px",
      }}
    >
      {/* 3D Shadowbox World Container */}
      <div
        style={{
          position: "absolute",
          inset: -52,
          transformStyle: "preserve-3d",
          transform: `translateZ(${chorusDepthBoost}px) rotateX(${camRotateX}deg) rotateY(${camRotateY}deg)`,
          pointerEvents: "none",
        }}
      >
        {/* Static Pre-Baked Craft Paper Fiber Texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${staticFile(STARLA_CONFIG.paperGrainPath)})`,
            backgroundRepeat: "repeat",
            backgroundSize: "256px 256px",
            opacity: 0.72,
            zIndex: 6,
          }}
        />

        {/* Layer 1 (Z = -180px): Paper-Cut Sun/Moon Medallion & Upper Canopy Clouds */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateZ(-180px) translateX(${shiftFar}px)`,
          }}
        >
          {/* Paper-Cut Sun / Moon Halo */}
          <div
            style={{
              position: "absolute",
              top: 155,
              left: "50%",
              width: 340,
              height: 340,
              marginLeft: -170,
              borderRadius: "50%",
              background: theme.accentSoft,
              boxShadow:
                "0 12px 45px rgba(15, 23, 42, 0.08), inset 0 0 0 18px rgba(255,255,255,0.45)",
              opacity: 0.75,
            }}
          />

          <svg
            viewBox="0 0 1200 320"
            preserveAspectRatio="none"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: 290,
            }}
          >
            <path
              d="M0,0 L1200,0 L1200,152 Q1030,218 855,156 Q685,98 510,174 Q330,235 165,152 Q70,115 0,168 Z"
              fill="rgba(15, 23, 42, 0.09)"
            />
            <path
              d="M0,0 L1200,0 L1200,138 Q1030,204 855,142 Q685,84 510,160 Q330,221 165,138 Q70,101 0,154 Z"
              fill={theme.hillBack}
              opacity="0.72"
            />
            <path
              d="M0,0 L1200,0 L1200,92 Q980,145 810,98 Q620,48 440,114 Q260,165 110,98 Q45,76 0,108 Z"
              fill="rgba(255, 253, 248, 0.65)"
            />
          </svg>
        </div>

        {/* Layer 2 (Z = -115px): Distant Paper-Cut Rolling Hills */}
        <svg
          viewBox="0 0 1200 760"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            bottom: 330,
            left: 0,
            width: "100%",
            height: 760,
            transform: `translateZ(-115px) translateX(${shiftMid}px)`,
          }}
        >
          <path
            d="M0,248 Q230,112 490,226 Q760,336 990,164 Q1100,96 1200,172 L1200,760 L0,760 Z"
            fill="rgba(15, 23, 42, 0.10)"
          />
          <path
            d="M0,264 Q230,128 490,242 Q760,352 990,180 Q1100,112 1200,188 L1200,760 L0,760 Z"
            fill={theme.hillBack}
          />
          <path
            d="M0,368 Q280,242 560,354 Q830,450 1200,280 L1200,760 L0,760 Z"
            fill="rgba(15, 23, 42, 0.11)"
          />
          <path
            d="M0,382 Q280,256 560,368 Q830,464 1200,294 L1200,760 L0,760 Z"
            fill={theme.hillMid}
          />
        </svg>

        {/* Layer 3 (Z = -65px): Origami Paper Shapes & Soft Envelope Silhouette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateZ(-65px) translateX(${shiftMid * 0.7}px)`,
          }}
        >
          {origamiDecor.map((item, idx) => {
            const floatY = Math.sin(frame * 0.02 + item.phase) * 10;
            const swayRot = Math.sin(frame * 0.015 + item.phase) * 5;
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: item.left,
                  top: item.top + floatY,
                  width: item.size,
                  height: item.size,
                  background: idx % 2 === 0 ? theme.accent : theme.cardPaper,
                  borderRadius:
                    item.shape === "diamond" ? 6 : "50% 0 50% 50%",
                  border: "2px solid rgba(255,255,255,0.8)",
                  boxShadow: "0 10px 18px rgba(15, 23, 42, 0.16)",
                  transform: `rotate(${item.baseRot + swayRot}deg)`,
                  opacity: 0.72,
                }}
              />
            );
          })}
        </div>

        {/* Layer 4 (Z = -25px): Foreground Curved Paper Stage Floor */}
        <svg
          viewBox="0 0 1200 560"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            bottom: -12,
            left: 0,
            width: "100%",
            height: 560,
            transform: `translateZ(-25px) translateX(${shiftNear}px)`,
          }}
        >
          <path
            d="M0,114 Q310,20 600,92 Q900,164 1200,62 L1200,560 L0,560 Z"
            fill="rgba(15, 23, 42, 0.13)"
          />
          <path
            d="M0,130 Q310,36 600,108 Q900,180 1200,78 L1200,560 L0,560 Z"
            fill={theme.hillFront}
          />
          <path
            d="M0,134 Q310,40 600,112 Q900,184 1200,82"
            fill="none"
            stroke="rgba(255, 253, 248, 0.7)"
            strokeWidth="4"
          />
        </svg>
      </div>

      {/* Cardstock Inner Shadowbox Frame */}
      <div
        style={{
          position: "absolute",
          inset: 16,
          borderRadius: 40,
          border: "5px solid rgba(255, 253, 248, 0.65)",
          boxShadow: "inset 0 0 48px rgba(15, 23, 42, 0.14)",
          pointerEvents: "none",
          zIndex: 8,
        }}
      />
    </AbsoluteFill>
  );
};
