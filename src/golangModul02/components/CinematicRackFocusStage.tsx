import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MODUL02_CONFIG, M2PhasePalette, withAlpha } from "../constants/modul02Config";
import { M2_SCENES, M2SceneDef } from "../constants/modul02LessonsData";
import { M2_SUBTITLES, M2WordTiming, getStepFrameRange } from "../utils/modul02Audio";
import { ThreeStudioBackdrop } from "./ThreeStudioBackdrop";
import { NovinaldiVolumetric3D } from "./NovinaldiVolumetric3D";

interface CinematicRackFocusStageProps {
  scene: M2SceneDef;
  palette: M2PhasePalette;
  activeStepIdx: number;
  baseDurationInFrames: number;
  audioSrc: string | null;
  hasAudio: boolean;
  children: React.ReactNode;
}

const pad2 = (n: number) => String(n).padStart(2, "0");

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

const M2WordCaption: React.FC<{
  words: M2WordTiming[];
  highlights: string[];
  palette: M2PhasePalette;
}> = ({ words, highlights, palette }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!words || words.length === 0) return null;

  const currentMs = (frame / fps) * 1000;
  let activeIdx = words.findIndex(
    (w) => currentMs >= w.startMs && currentMs <= w.endMs,
  );
  if (activeIdx === -1) {
    if (currentMs < words[0].startMs) activeIdx = 0;
    else {
      for (let i = words.length - 1; i >= 0; i--) {
        if (currentMs >= words[i].startMs) {
          activeIdx = i;
          break;
        }
      }
      if (activeIdx === -1) activeIdx = words.length - 1;
    }
  }

  const chunkSize = 8;
  const chunkStart = Math.floor(activeIdx / chunkSize) * chunkSize;
  const visible = words.slice(chunkStart, chunkStart + chunkSize);

  const clean = (s: string) =>
    s.toLowerCase().replace(/[.,!?:;"'()—/\\`]/g, "");

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 86,
        borderRadius: 22,
        background: "rgba(7, 18, 28, 0.86)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: `1.8px solid ${withAlpha(palette.accent, 0.34)}`,
        boxShadow: "0 14px 30px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255,255,255,0.12)",
        padding: "0 30px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20,
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 9, flexShrink: 0 }}>
        <span
          style={{
            width: 9,
            height: 9,
            borderRadius: "50%",
            background: palette.accent,
          }}
        />
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 13,
            fontWeight: 700,
            color: palette.accent,
            letterSpacing: "0.08em",
          }}
        >
          NARASI
        </span>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "4px 10px",
        }}
      >
        {visible.map((w) => {
          const isCurrent = w.index === activeIdx;
          const hasSpoken = w.index <= activeIdx;
          const isKeyword = highlights.some((h) => {
            const ch = clean(h);
            const cw = clean(w.word);
            return ch.length > 0 && cw.includes(ch);
          });

          return (
            <span
              key={w.index}
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: isCurrent ? 27.5 : 25,
                fontWeight: isCurrent ? 800 : 600,
                lineHeight: 1.2,
                color: isCurrent
                  ? isKeyword
                    ? "#06151E"
                    : "#FFFFFF"
                  : hasSpoken
                    ? "#CBD5E1"
                    : "#64748B",
                backgroundColor: isCurrent
                  ? isKeyword
                    ? palette.accent
                    : withAlpha(palette.accent, 0.22)
                  : "transparent",
                border: isCurrent
                  ? `1.5px solid ${palette.accent}`
                  : "1.5px solid transparent",
                padding: isCurrent ? "3px 13px" : "3px 5px",
                borderRadius: 11,
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>

      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 13,
          fontWeight: 700,
          color: "#94A3B8",
          flexShrink: 0,
        }}
      >
        {Math.round(((activeIdx + 1) / words.length) * 100)}%
      </div>

      {/* Bottom progress thread */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 3.5,
          background: "rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            width: `${((activeIdx + 1) / words.length) * 100}%`,
            height: "100%",
            background: palette.accent,
          }}
        />
      </div>
    </div>
  );
};

/**
 * Panggung Sinematik 16:9 @ 60fps dengan efek kamera **Rack Focus & Zoom**:
 * - Saat mengetik script kode, latar 3D Three.js & sidebar mentor otomatis sedikit blur/dim,
 *   lalu area editor melakukan zoom perlahan mengikuti origin langkah aktif (tanpa blink).
 */
export const CinematicRackFocusStage: React.FC<CinematicRackFocusStageProps> = ({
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

  const subtitleEntry = M2_SUBTITLES[String(scene.id)];
  const words = subtitleEntry?.words ?? [];
  const activeStep = scene.steps[activeStepIdx] ?? scene.steps[0];
  const prevStep =
    activeStepIdx > 0 ? scene.steps[activeStepIdx - 1] : activeStep;

  // Smooth Rack Focus interpolation over 1.2s (72 frames @ 60fps) on step entry
  const range = getStepFrameRange(
    scene.id,
    activeStepIdx,
    scene.steps.length,
    baseDurationInFrames,
  );
  const stepElapsed = Math.max(0, frame - range.startFrame);
  const blendT = smoothstep(stepElapsed / Math.round(fps * 1.2));

  const rackStrength = interpolate(
    blendT,
    [0, 1],
    [prevStep.rackFocus.strength, activeStep.rackFocus.strength],
  );
  const rackZoom = interpolate(
    blendT,
    [0, 1],
    [prevStep.rackFocus.zoom, activeStep.rackFocus.zoom],
  );

  // Subtle breathing camera push while focusing into code (keeps motion cinematic)
  const slowDriftZoom =
    rackStrength > 0.35 ? Math.sin(frame * 0.009) * 0.012 : 0;
  const finalZoom = rackZoom + slowDriftZoom;

  const rackBlurPx = rackStrength * 4.6;
  const rackDimOpacity = rackStrength * 0.24;

  const headerEnter = spring({
    frame,
    fps,
    config: { damping: 22, stiffness: 120 },
  });

  const sceneProgress = interpolate(
    frame,
    [0, Math.max(1, baseDurationInFrames)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        width: MODUL02_CONFIG.width,
        height: MODUL02_CONFIG.height,
        backgroundColor: palette.skyTop,
        overflow: "hidden",
        perspective: "1800px",
      }}
    >
      {/* 1. REAL-TIME 3D THREE.JS + PAPER-CUT BACKDROP (receives Rack Focus blur) */}
      <ThreeStudioBackdrop
        palette={palette}
        shape={scene.threeShape}
        rackBlurPx={rackBlurPx}
        rackDimOpacity={rackDimOpacity}
      />

      {/* Outer Frosted Glass Frame Rim */}
      <div
        style={{
          position: "absolute",
          inset: 14,
          borderRadius: 28,
          border: "2px solid rgba(255, 255, 255, 0.14)",
          pointerEvents: "none",
          zIndex: 30,
        }}
      />

      {/* 2. FOREGROUND TUTORIAL LAYOUT */}
      <div
        style={{
          position: "relative",
          zIndex: 12,
          width: "100%",
          height: "100%",
          padding: "24px 48px 26px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 14,
          boxSizing: "border-box",
        }}
      >
        {/* Top 8-Segment Chapter Progress Strip */}
        <div style={{ display: "flex", gap: 8, width: "100%" }}>
          {M2_SCENES.map((s) => {
            const isPast = s.id < scene.id;
            const isCurrent = s.id === scene.id;
            return (
              <div
                key={s.id}
                style={{
                  flex: 1,
                  height: 6,
                  borderRadius: 99,
                  background: "rgba(255, 255, 255, 0.14)",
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
                    boxShadow: isCurrent ? `0 0 10px ${palette.accent}` : "none",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Header Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            opacity: headerEnter,
            transform: `translateY(${interpolate(headerEnter, [0, 1], [-10, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 18,
                background: `linear-gradient(145deg, ${palette.accent} 0%, #0A3A4A 100%)`,
                border: "2px solid rgba(255,255,255,0.6)",
                boxShadow: `0 6px 0 rgba(0,0,0,0.45), 0 14px 26px rgba(0,0,0,0.35)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#06151E",
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: 25, fontWeight: 900, lineHeight: 1 }}>GO</span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  fontWeight: 800,
                }}
              >
                M02
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    padding: "4px 14px",
                    borderRadius: 999,
                    background: palette.accentSoft,
                    border: `1.5px solid ${withAlpha(palette.accent, 0.45)}`,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 13,
                    fontWeight: 700,
                    color: palette.accent,
                    letterSpacing: "0.06em",
                  }}
                >
                  {scene.badge}
                </span>
                <span style={{ fontSize: 15.5, color: "#CBD5E1", fontWeight: 500 }}>
                  {scene.subtitle}
                </span>
              </div>

              <h1
                style={{
                  margin: 0,
                  fontSize: 36,
                  fontWeight: 900,
                  lineHeight: 1.12,
                  letterSpacing: "-0.025em",
                  color: "#FFFFFF",
                }}
              >
                {scene.title}
              </h1>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
            {rackStrength > 0.45 && (
              <div
                style={{
                  padding: "7px 14px",
                  borderRadius: 12,
                  background: "rgba(15, 23, 42, 0.85)",
                  border: `1.5px solid ${withAlpha(palette.accent, 0.55)}`,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: palette.accent,
                }}
              >
                {activeStep.typingActive ? "● LIVE TYPING" : "◎ FOCUS"} • {finalZoom.toFixed(2)}×
              </div>
            )}

            {!hasAudio && (
              <div
                style={{
                  padding: "7px 14px",
                  borderRadius: 12,
                  background: "rgba(245, 158, 11, 0.16)",
                  border: "1.5px solid rgba(251, 191, 36, 0.45)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: "#FCD34D",
                }}
              >
                PREVIEW NASKAH
              </div>
            )}

            <div
              style={{
                padding: "8px 18px",
                borderRadius: 16,
                background: "rgba(9, 22, 34, 0.80)",
                border: `1.5px solid ${withAlpha(palette.accent, 0.35)}`,
                textAlign: "right",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 16,
                  fontWeight: 800,
                  color: palette.accent,
                }}
              >
                SCENE {pad2(scene.id)} / {pad2(M2_SCENES.length)}
              </div>
              <div style={{ fontSize: 12.5, color: "#94A3B8", fontWeight: 600 }}>
                Langkah {pad2(activeStepIdx + 1)} / {pad2(scene.steps.length)}
              </div>
            </div>
          </div>
        </div>

        {/* 3. CENTER STAGE WITH CINEMATIC RACK FOCUS & ZOOM */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            alignItems: "stretch",
            gap: 24,
            overflow: "hidden",
            borderRadius: 24,
            padding: "4px 4px",
          }}
        >
          {scene.layoutMode === "hero" ? (
            <>
              <div
                style={{
                  width: 550,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <NovinaldiVolumetric3D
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
                  transform: `scale(${finalZoom})`,
                  transformOrigin: `${activeStep.rackFocus.originX} ${activeStep.rackFocus.originY}`,
                }}
              >
                {children}
              </div>
            </>
          ) : (
            <>
              {/* Zoomable Content / Zed IDE Stage inside a clean clipping viewport */}
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  position: "relative",
                  zIndex: 14,
                  overflow: "hidden",
                  borderRadius: 22,
                  padding: "2px 2px",
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    transform: `scale(${finalZoom.toFixed(4)})`,
                    transformOrigin: `${activeStep.rackFocus.originX} ${activeStep.rackFocus.originY}`,
                    willChange: "transform",
                  }}
                >
                  {children}
                </div>
              </div>

              {/* Right Mentor Dock (subtly softens during deep Rack Focus zoom) */}
              <div
                style={{
                  width: 344,
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                  zIndex: 10,
                }}
              >
                <NovinaldiVolumetric3D
                  palette={palette}
                  audioSrc={audioSrc}
                  hasAudio={hasAudio}
                  variant="mentor"
                  rackDim={rackStrength}
                />

                <div
                  style={{
                    flex: 1,
                    borderRadius: 22,
                    background: "rgba(9, 22, 34, 0.80)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    border: `1.6px solid ${withAlpha(palette.accent, 0.35)}`,
                    boxShadow: "0 14px 28px rgba(0, 0, 0, 0.42)",
                    padding: "16px 20px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: 1 - rackStrength * 0.25,
                    filter:
                      rackStrength > 0.45
                        ? `blur(${(rackStrength * 1.4).toFixed(2)}px)`
                        : undefined,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 12,
                          fontWeight: 800,
                          color: palette.accent,
                          letterSpacing: "0.08em",
                        }}
                      >
                        LANGKAH {pad2(activeStepIdx + 1)}
                      </span>
                      <span
                        style={{
                          padding: "3px 10px",
                          borderRadius: 999,
                          background: palette.accentSoft,
                          color: palette.accent,
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 11.5,
                          fontWeight: 700,
                        }}
                      >
                        {activeStep.chip}
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: 20,
                        fontWeight: 800,
                        color: "#FFFFFF",
                        lineHeight: 1.24,
                        marginBottom: 6,
                      }}
                    >
                      {activeStep.title}
                    </div>
                    <div
                      style={{
                        fontSize: 15,
                        color: "#CBD5E1",
                        lineHeight: 1.44,
                      }}
                    >
                      {activeStep.summary}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 6, paddingTop: 10 }}>
                    {scene.steps.map((_, idx) => (
                      <span
                        key={idx}
                        style={{
                          flex: idx === activeStepIdx ? 2.2 : 1,
                          height: 6,
                          borderRadius: 99,
                          background:
                            idx <= activeStepIdx
                              ? palette.accent
                              : "rgba(255,255,255,0.16)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* 4. BOTTOM SUBTITLE RIBBON */}
        <M2WordCaption
          words={words}
          highlights={scene.highlightKeywords}
          palette={palette}
        />
      </div>
    </AbsoluteFill>
  );
};
