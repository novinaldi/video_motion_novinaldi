import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  GOLANG_CONFIG,
  GoPhasePalette,
  withAlpha,
} from "../constants/golangConfig";
import { GO_SCENES, GoSceneDef } from "../constants/golangLessonsData";
import { GO_SUBTITLES, GoWordTiming } from "../utils/golangAudio";
import { GlassPaperCard3D } from "./GlassPaperCard3D";
import { GoPresenter3D } from "./GoPresenter3D";
import { GoWordCaption } from "./GoWordCaption";

interface PaperGlass3DStageProps {
  scene: GoSceneDef;
  palette: GoPhasePalette;
  activeStepIdx: number;
  baseDurationInFrames: number;
  audioSrc: string | null;
  hasAudio: boolean;
  children: React.ReactNode;
}

const pad2 = (n: number) => String(n).padStart(2, "0");

/**
 * Panggung Utama Hybrid 3D Diorama + Frosted Glass + Multi-Layer Paper-Cut (1920x1080 @ 30fps).
 * - 4 Lapisan Kertas Craft pada kedalaman Z berbeda (-220px .. -35px) + bayangan tepi potongan kertas.
 * - Ornamen 3D Frosted Glass Orbs & 3D Glass Torus Rings berputar halus di ruang perspektif 1800px.
 * - Tanpa kedipan (zero-blink), transisi lembut, dan zona konten luas untuk diagram & kode.
 */
export const PaperGlass3DStage: React.FC<PaperGlass3DStageProps> = ({
  scene,
  palette,
  activeStepIdx,
  baseDurationInFrames,
  audioSrc,
  hasAudio,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subtitleEntry = GO_SUBTITLES[String(scene.id)];
  const words: GoWordTiming[] = subtitleEntry?.words ?? [];

  // Ultra-smooth 3D camera parallax sway
  const camRotY = Math.sin(frame * 0.012) * 1.15;
  const camRotX = Math.cos(frame * 0.01) * 0.75;
  const shiftFar = Math.sin(frame * 0.012) * 14;
  const shiftMid = Math.sin(frame * 0.012 + 0.6) * 24;
  const shiftNear = Math.sin(frame * 0.012 + 1.1) * 34;

  const headerEnter = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 120 },
  });

  const sceneProgress = interpolate(
    frame,
    [0, Math.max(1, baseDurationInFrames)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const activeStep = scene.steps[activeStepIdx] ?? scene.steps[0];

  const floatingGlassShapes = [
    { left: 68, top: 210, size: 54, radius: 16, z: -90, phase: 0.2, kind: "glass" },
    { left: 1790, top: 230, size: 64, radius: 99, z: -110, phase: 1.4, kind: "orb" },
    { left: 96, top: 880, size: 42, radius: 12, z: -75, phase: 2.5, kind: "paper" },
    { left: 1805, top: 840, size: 50, radius: 16, z: -95, phase: 3.7, kind: "glass" },
  ] as const;

  return (
    <AbsoluteFill
      style={{
        width: GOLANG_CONFIG.width,
        height: GOLANG_CONFIG.height,
        background: `linear-gradient(158deg, ${palette.skyTop} 0%, ${palette.skyBottom} 100%)`,
        overflow: "hidden",
        perspective: "1800px",
      }}
    >
      {/* 3D PARALLAX SHADOWBOX BACKDROP */}
      <div
        style={{
          position: "absolute",
          inset: -48,
          transformStyle: "preserve-3d",
          transform: `rotateX(${camRotX}deg) rotateY(${camRotY}deg)`,
          pointerEvents: "none",
        }}
      >
        {/* Pre-Baked Craft Paper Fiber Grain */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${staticFile(GOLANG_CONFIG.paperGrainPath)})`,
            backgroundRepeat: "repeat",
            backgroundSize: "256px 256px",
            opacity: 0.85,
            zIndex: 6,
          }}
        />

        {/* Layer 1 (Z = -220px): Soft Studio Glow Orbs + Far Paper Canopy */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateZ(-220px) translateX(${shiftFar}px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: -120,
              top: -120,
              width: 780,
              height: 780,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${withAlpha(
                palette.orb1,
                0.24,
              )} 0%, transparent 70%)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: -140,
              bottom: -100,
              width: 820,
              height: 820,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${withAlpha(
                palette.orb2,
                0.24,
              )} 0%, transparent 70%)`,
            }}
          />

          <svg
            viewBox="0 0 2020 1180"
            preserveAspectRatio="none"
            style={{ width: "100%", height: "100%" }}
          >
            {/* Offset Drop Shadow + Paper Cutout Right Terrace */}
            <path
              d="M1505,0 L2020,0 L2020,1180 L1740,1180 C1560,920 1830,660 1620,410 C1470,230 1480,95 1505,0 Z"
              fill="rgba(15, 23, 42, 0.08)"
            />
            <path
              d="M1525,0 L2020,0 L2020,1180 L1760,1180 C1580,920 1850,660 1640,410 C1490,230 1500,95 1525,0 Z"
              fill={palette.paperBack}
            />
          </svg>
        </div>

        {/* Layer 2 (Z = -145px): Mid Paper-Cut Curved Terraces */}
        <svg
          viewBox="0 0 2020 1180"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            transform: `translateZ(-145px) translateX(${shiftMid}px)`,
          }}
        >
          <path
            d="M1670,0 L2020,0 L2020,1180 L1850,1180 C1690,930 1920,690 1760,440 C1635,240 1645,95 1670,0 Z"
            fill="rgba(15, 23, 42, 0.09)"
          />
          <path
            d="M1692,0 L2020,0 L2020,1180 L1872,1180 C1712,930 1942,690 1782,440 C1657,240 1667,95 1692,0 Z"
            fill={palette.paperMid}
          />
          <path
            d="M1692,0 C1667,95 1657,240 1782,440 C1942,690 1712,930 1872,1180"
            fill="none"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="4"
          />

          {/* Bottom-Left Layered Hill */}
          <path
            d="M0,895 Q240,780 460,920 Q650,1040 820,1180 L0,1180 Z"
            fill="rgba(15, 23, 42, 0.08)"
          />
          <path
            d="M0,912 Q240,797 460,937 Q650,1057 820,1180 L0,1180 Z"
            fill={palette.paperBack}
          />
        </svg>

        {/* Layer 3 (Z = -85px): 3D Frosted Glass Rings, Orbs & Origami Accents */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateZ(-85px) translateX(${shiftMid * 0.65}px)`,
          }}
        >
          {/* Floating 3D Glass Torus Ring Top-Right */}
          <div
            style={{
              position: "absolute",
              right: 260,
              top: 165 + Math.sin(frame * 0.025) * 10,
              width: 118,
              height: 118,
              borderRadius: "50%",
              border: "14px solid rgba(255, 255, 255, 0.72)",
              boxShadow: `0 16px 32px rgba(15, 23, 42, 0.14), inset 0 4px 10px ${withAlpha(
                palette.orb1,
                0.35,
              )}`,
              transform: `rotateX(58deg) rotateZ(${frame * 0.45}deg)`,
              opacity: 0.78,
            }}
          />

          {/* Floating 3D Glass Torus Ring Bottom-Left */}
          <div
            style={{
              position: "absolute",
              left: 145,
              bottom: 185 + Math.cos(frame * 0.022) * 10,
              width: 88,
              height: 88,
              borderRadius: "50%",
              border: `11px solid ${withAlpha(palette.accent, 0.25)}`,
              boxShadow: "0 12px 24px rgba(15, 23, 42, 0.12)",
              transform: `rotateX(54deg) rotateZ(${-frame * 0.35}deg)`,
              opacity: 0.72,
            }}
          />

          {floatingGlassShapes.map((shape, idx) => {
            const floatY = Math.sin(frame * 0.025 + shape.phase) * 12;
            const rot = Math.sin(frame * 0.02 + shape.phase) * 12 + idx * 18;
            const isGlass = shape.kind !== "paper";
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: shape.left,
                  top: shape.top + floatY,
                  width: shape.size,
                  height: shape.size,
                  borderRadius: shape.radius,
                  background: isGlass
                    ? `linear-gradient(135deg, rgba(255,255,255,0.88) 0%, ${withAlpha(
                        palette.orb1,
                        0.32,
                      )} 100%)`
                    : palette.paperFront,
                  border: "2.5px solid rgba(255, 255, 255, 0.88)",
                  boxShadow:
                    "0 8px 0 rgba(15, 23, 42, 0.08), 0 18px 28px rgba(15, 23, 42, 0.14)",
                  transform: `translateZ(${shape.z}px) rotate(${rot}deg)`,
                  opacity: 0.75,
                }}
              />
            );
          })}
        </div>

        {/* Layer 4 (Z = -35px): Foreground Curved Paper Stage Accent */}
        <svg
          viewBox="0 0 2020 1180"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            transform: `translateZ(-35px) translateX(${shiftNear}px)`,
          }}
        >
          <path
            d="M1820,0 L2020,0 L2020,760 C1885,560 1945,320 1820,0 Z"
            fill={palette.paperFront}
            opacity="0.88"
          />
          <path
            d="M0,1010 Q180,930 390,1045 Q540,1130 640,1180 L0,1180 Z"
            fill={palette.paperFront}
            opacity="0.92"
          />
          <path
            d="M0,1010 Q180,930 390,1045 Q540,1130 640,1180"
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="4"
          />
        </svg>
      </div>

      {/* Outer Frosted Glass & Cardstock Shadowbox Frame */}
      <div
        style={{
          position: "absolute",
          inset: 14,
          borderRadius: 30,
          border: "4px solid rgba(255, 255, 255, 0.68)",
          boxShadow: "inset 0 0 42px rgba(15, 23, 42, 0.08)",
          pointerEvents: "none",
          zIndex: 8,
        }}
      />

      {/* MAIN FOREGROUND STAGE */}
      <div
        style={{
          position: "relative",
          zIndex: 12,
          width: "100%",
          height: "100%",
          padding: "26px 48px 30px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 16,
          boxSizing: "border-box",
        }}
      >
        {/* 0. TOP CHAPTER PROGRESS STRIP (9 FROSTED GLASS SEGMENTS) */}
        <div style={{ display: "flex", gap: 8, width: "100%" }}>
          {GO_SCENES.map((s) => {
            const isPast = s.id < scene.id;
            const isCurrent = s.id === scene.id;
            return (
              <div
                key={s.id}
                style={{
                  flex: 1,
                  height: 7,
                  borderRadius: 99,
                  background: "rgba(15, 23, 42, 0.10)",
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
                    background: palette.accent,
                    boxShadow: isCurrent
                      ? `0 0 8px ${withAlpha(palette.accent, 0.65)}`
                      : "none",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* 1. HEADER ZONE (3D GO EMBLEM + TITLE + BAB PILL) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            opacity: headerEnter,
            transform: `translateY(${interpolate(headerEnter, [0, 1], [-12, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* 3D Extruded GO Cube Badge */}
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: 20,
                background: `linear-gradient(145deg, ${palette.accent} 0%, #0F3E52 100%)`,
                border: "2.5px solid rgba(255,255,255,0.85)",
                boxShadow: `0 7px 0 ${withAlpha(
                  palette.accent,
                  0.38,
                )}, 0 16px 26px rgba(15,23,42,0.18)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                  fontSize: 27,
                  fontWeight: 900,
                  lineHeight: 1,
                  letterSpacing: "-0.04em",
                }}
              >
                GO
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  fontWeight: 700,
                  opacity: 0.9,
                  marginTop: 2,
                }}
              >
                1.27
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    padding: "4px 14px",
                    borderRadius: 999,
                    background: "rgba(255, 255, 255, 0.88)",
                    border: `1.5px solid ${withAlpha(palette.accent, 0.45)}`,
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    fontSize: 13.5,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    color: palette.accent,
                  }}
                >
                  {scene.badge}
                </span>
                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    fontSize: 16,
                    fontWeight: 600,
                    color: "#475569",
                  }}
                >
                  {scene.subtitle}
                </span>
              </div>

              <h1
                style={{
                  margin: 0,
                  fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                  fontSize: 38,
                  fontWeight: 900,
                  lineHeight: 1.12,
                  letterSpacing: "-0.025em",
                  color: "#0F172A",
                }}
              >
                {scene.title}
              </h1>
            </div>
          </div>

          {/* Right Frosted Glass Bab Indicator */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
            {!hasAudio && (
              <div
                style={{
                  padding: "9px 16px",
                  borderRadius: 14,
                  background: "rgba(254, 243, 199, 0.88)",
                  border: "1.5px solid rgba(217, 119, 6, 0.35)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#92400E",
                }}
              >
                PREVIEW NASKAH
              </div>
            )}
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 18,
                background: "rgba(255, 255, 255, 0.86)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: `2px solid ${withAlpha(palette.accent, 0.32)}`,
                boxShadow: `0 6px 0 ${palette.kraftShadow}, 0 12px 24px rgba(15,23,42,0.10)`,
                textAlign: "right",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 18,
                  fontWeight: 800,
                  color: palette.accent,
                }}
              >
                BAB {pad2(scene.id)} / {pad2(GO_SCENES.length)}
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#64748B",
                }}
              >
                Langkah {pad2(activeStepIdx + 1)} / {pad2(scene.steps.length)}
              </div>
            </div>
          </div>
        </div>

        {/* 2. CENTER 3D DIORAMA STAGE + PRESENTER */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            alignItems: "stretch",
            gap: 28,
            perspective: "1600px",
          }}
        >
          {scene.layoutMode === "hero" ? (
            <>
              <div
                style={{
                  width: 490,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <GoPresenter3D
                  pose={scene.pose}
                  palette={palette}
                  audioSrc={audioSrc}
                  hasAudio={hasAudio}
                  variant="hero"
                />
              </div>
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                {children}
              </div>
            </>
          ) : (
            <>
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                {children}
              </div>

              {/* Right Sidebar Dock: 3D Presenter + Active Step Glass-Paper Card */}
              <div
                style={{
                  width: 344,
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <GoPresenter3D
                  pose={scene.pose}
                  palette={palette}
                  audioSrc={audioSrc}
                  hasAudio={hasAudio}
                  variant="dock"
                />

                <GlassPaperCard3D
                  palette={palette}
                  delayFrames={6}
                  padding="20px 22px"
                  tiltY={-2}
                  accentTopBar
                  style={{ flex: 1 }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      height: "100%",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: 10,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: 13,
                            fontWeight: 800,
                            color: palette.accent,
                            letterSpacing: "0.08em",
                          }}
                        >
                          LANGKAH {pad2(activeStepIdx + 1)}
                        </span>
                        {activeStep.chip && (
                          <span
                            style={{
                              padding: "3px 10px",
                              borderRadius: 999,
                              background: palette.accentSoft,
                              color: palette.accent,
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: 12,
                              fontWeight: 700,
                            }}
                          >
                            {activeStep.chip}
                          </span>
                        )}
                      </div>

                      <h3
                        style={{
                          margin: "0 0 10px",
                          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                          fontSize: 22,
                          fontWeight: 800,
                          lineHeight: 1.24,
                          color: "#0F172A",
                        }}
                      >
                        {activeStep.title}
                      </h3>

                      <p
                        style={{
                          margin: 0,
                          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                          fontSize: 17,
                          fontWeight: 500,
                          lineHeight: 1.48,
                          color: "#334155",
                        }}
                      >
                        {activeStep.caption}
                      </p>
                    </div>

                    {/* Step Progress Pills */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        paddingTop: 14,
                        borderTop: "1.5px solid rgba(15, 23, 42, 0.08)",
                      }}
                    >
                      {scene.steps.map((_, idx) => (
                        <span
                          key={idx}
                          style={{
                            flex: idx === activeStepIdx ? 2.2 : 1,
                            height: 8,
                            borderRadius: 99,
                            background:
                              idx <= activeStepIdx
                                ? palette.accent
                                : "rgba(15, 23, 42, 0.12)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </GlassPaperCard3D>
              </div>
            </>
          )}
        </div>

        {/* 3. BOTTOM SUBTITLE RIBBON */}
        <GoWordCaption
          words={words}
          highlights={scene.highlightKeywords}
          palette={palette}
        />
      </div>
    </AbsoluteFill>
  );
};
