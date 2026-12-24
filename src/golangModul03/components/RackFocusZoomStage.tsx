import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MODUL03_CONFIG, M3PhasePalette, withAlpha } from "../constants/modul03Config";
import { M3_SCENES, M3SceneDef } from "../constants/modul03LessonsData";
import { M3_SUBTITLES, M3WordTiming, getM3StepFrameRange } from "../utils/modul03Audio";
import { ThreeModul03Backdrop } from "./ThreeModul03Backdrop";
import { NovinaldiHalfBody3D } from "./NovinaldiHalfBody3D";

interface RackFocusZoomStageProps {
  scene: M3SceneDef;
  palette: M3PhasePalette;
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

const M3WordCaption: React.FC<{
  words: M3WordTiming[];
  highlights: string[];
  palette: M3PhasePalette;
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

  const chunkSize = 9;
  const chunkStart = Math.floor(activeIdx / chunkSize) * chunkSize;
  const visible = words.slice(chunkStart, chunkStart + chunkSize);

  const clean = (s: string) =>
    s.toLowerCase().replace(/[.,!?:;"'()—/\\`]/g, "");

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 82,
        borderRadius: 20,
        background: "rgba(7, 16, 28, 0.88)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: `1.6px solid ${withAlpha(palette.accent, 0.34)}`,
        boxShadow:
          "0 12px 28px rgba(0, 0, 0, 0.46), inset 0 1px 0 rgba(255,255,255,0.12)",
        padding: "0 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 18,
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: palette.accent,
          }}
        />
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12.5,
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
                fontSize: isCurrent ? 26 : 23.5,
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
                padding: isCurrent ? "3px 12px" : "3px 4px",
                borderRadius: 10,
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
          fontSize: 12.5,
          fontWeight: 700,
          color: "#94A3B8",
          flexShrink: 0,
        }}
      >
        {Math.round(((activeIdx + 1) / words.length) * 100)}%
      </div>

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
 * Panggung Tutorial 16:9 @ 60fps dengan:
 * - **Presenter Setengah Badan Ringkas** (`width: 246px` pada mode mentor) sehingga area kode SUPER LEBAR (~1.560px)!
 * - **Efek Rack Focus + Transisi Zoom In / Zoom Out** mulus 3 fase:
 *     Zoom In (~0.95s saat mulai mengetik) → Focus Hold → Zoom Out (~0.85s saat selesai mengetik)
 *   semuanya aman di dalam clipping viewport (`overflow: hidden`) tanpa pernah menimpa presenter.
 */
export const RackFocusZoomStage: React.FC<RackFocusZoomStageProps> = ({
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

  const subtitleEntry = M3_SUBTITLES[String(scene.id)];
  const words = subtitleEntry?.words ?? [];
  const activeStep = scene.steps[activeStepIdx] ?? scene.steps[0];
  const prevStep = activeStepIdx > 0 ? scene.steps[activeStepIdx - 1] : activeStep;

  // 3-phase Zoom In -> Hold -> Zoom Out calculation inside the active step
  const range = getM3StepFrameRange(
    scene.id,
    activeStepIdx,
    scene.steps.length,
    baseDurationInFrames,
  );
  const stepDur = Math.max(60, range.endFrame - range.startFrame);
  const stepElapsed = Math.max(0, Math.min(stepDur, frame - range.startFrame));

  let rackStrength: number;
  let rackZoom: number;
  let cameraPhaseLabel = "◎ FOCUS";

  if (activeStep.rackFocus.zoomInOut) {
    const zoomInFrames = Math.min(Math.round(fps * 0.95), Math.floor(stepDur * 0.22));
    const zoomOutFrames = Math.min(Math.round(fps * 0.85), Math.floor(stepDur * 0.20));
    const holdEnd = stepDur - zoomOutFrames;

    let envelope = 1;
    if (stepElapsed < zoomInFrames) {
      envelope = smoothstep(stepElapsed / Math.max(1, zoomInFrames));
      cameraPhaseLabel = "↗ ZOOM IN";
    } else if (stepElapsed > holdEnd) {
      envelope = 1 - smoothstep((stepElapsed - holdEnd) / Math.max(1, zoomOutFrames));
      cameraPhaseLabel = "↙ ZOOM OUT";
    } else {
      cameraPhaseLabel = activeStep.typingActive ? "● LIVE TYPING" : "◎ FOCUS HOLD";
    }

    rackStrength = activeStep.rackFocus.strength * envelope;
    rackZoom = 1 + (activeStep.rackFocus.zoom - 1) * envelope;
  } else {
    const blendT = smoothstep(stepElapsed / Math.round(fps * 1.1));
    rackStrength = interpolate(
      blendT,
      [0, 1],
      [prevStep.rackFocus.strength, activeStep.rackFocus.strength],
    );
    rackZoom = interpolate(
      blendT,
      [0, 1],
      [prevStep.rackFocus.zoom, activeStep.rackFocus.zoom],
    );
    if (activeStep.typingActive) cameraPhaseLabel = "● LIVE TYPING";
  }

  const slowDrift = rackStrength > 0.35 ? Math.sin(frame * 0.008) * 0.007 : 0;
  const finalZoom = rackZoom + slowDrift;

  const rackBlurPx = rackStrength * 4.2;
  const rackDimOpacity = rackStrength * 0.22;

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
        width: MODUL03_CONFIG.width,
        height: MODUL03_CONFIG.height,
        backgroundColor: palette.skyTop,
        overflow: "hidden",
        perspective: "1800px",
      }}
    >
      <ThreeModul03Backdrop
        palette={palette}
        shape={scene.threeShape}
        rackBlurPx={rackBlurPx}
        rackDimOpacity={rackDimOpacity}
      />

      {/* Outer Glass Rim */}
      <div
        style={{
          position: "absolute",
          inset: 14,
          borderRadius: 26,
          border: "1.8px solid rgba(255, 255, 255, 0.14)",
          pointerEvents: "none",
          zIndex: 30,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 12,
          width: "100%",
          height: "100%",
          padding: "22px 42px 24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 12,
          boxSizing: "border-box",
        }}
      >
        {/* Top 9-Segment Progress Bar */}
        <div style={{ display: "flex", gap: 7, width: "100%" }}>
          {M3_SCENES.map((s) => {
            const isPast = s.id < scene.id;
            const isCurrent = s.id === scene.id;
            return (
              <div
                key={s.id}
                style={{
                  flex: 1,
                  height: 5.5,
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
            gap: 18,
            opacity: headerEnter,
            transform: `translateY(${interpolate(headerEnter, [0, 1], [-10, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background: `linear-gradient(145deg, ${palette.accent} 0%, #0A2540 100%)`,
                border: "2px solid rgba(255,255,255,0.6)",
                boxShadow: "0 5px 0 rgba(0,0,0,0.45), 0 12px 24px rgba(0,0,0,0.35)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#06151E",
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: 22, fontWeight: 900, lineHeight: 1 }}>GO</span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 9.5,
                  fontWeight: 800,
                }}
              >
                M03
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    padding: "3px 12px",
                    borderRadius: 999,
                    background: palette.accentSoft,
                    border: `1.4px solid ${withAlpha(palette.accent, 0.45)}`,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: palette.accent,
                    letterSpacing: "0.06em",
                  }}
                >
                  {scene.badge}
                </span>
                <span style={{ fontSize: 14.5, color: "#CBD5E1", fontWeight: 500 }}>
                  {scene.subtitle}
                </span>
              </div>

              <h1
                style={{
                  margin: 0,
                  fontSize: 33,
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

          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            {rackStrength > 0.12 && (
              <div
                style={{
                  padding: "6px 13px",
                  borderRadius: 11,
                  background: "rgba(15, 23, 42, 0.86)",
                  border: `1.5px solid ${withAlpha(palette.accent, 0.55)}`,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  fontWeight: 700,
                  color: palette.accent,
                }}
              >
                {cameraPhaseLabel} • {finalZoom.toFixed(2)}×
              </div>
            )}

            {!hasAudio && (
              <div
                style={{
                  padding: "6px 12px",
                  borderRadius: 11,
                  background: "rgba(245, 158, 11, 0.16)",
                  border: "1.4px solid rgba(251, 191, 36, 0.45)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: "#FCD34D",
                }}
              >
                PREVIEW NASKAH
              </div>
            )}

            <div
              style={{
                padding: "7px 15px",
                borderRadius: 14,
                background: "rgba(9, 22, 34, 0.80)",
                border: `1.4px solid ${withAlpha(palette.accent, 0.35)}`,
                textAlign: "right",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 14.5,
                  fontWeight: 800,
                  color: palette.accent,
                }}
              >
                SCENE {pad2(scene.id)} / {pad2(M3_SCENES.length)}
              </div>
              <div style={{ fontSize: 12, color: "#94A3B8", fontWeight: 600 }}>
                Langkah {pad2(activeStepIdx + 1)} / {pad2(scene.steps.length)}
              </div>
            </div>
          </div>
        </div>

        {/* CENTER STAGE */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            alignItems: "stretch",
            gap: 20,
            overflow: "hidden",
            borderRadius: 22,
          }}
        >
          {scene.layoutMode === "hero" ? (
            <>
              {/* Compact Waist-Up Hero Presenter (keeps content HUGE and crystal clear) */}
              <div
                style={{
                  width: 356,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 14,
                  flexShrink: 0,
                }}
              >
                <NovinaldiHalfBody3D
                  palette={palette}
                  audioSrc={audioSrc}
                  hasAudio={hasAudio}
                  variant="hero"
                />
                <div
                  style={{
                    width: "100%",
                    borderRadius: 18,
                    background: "rgba(9, 22, 34, 0.82)",
                    border: `1.5px solid ${withAlpha(palette.accent, 0.35)}`,
                    padding: "13px 16px",
                    boxSizing: "border-box",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 5,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 11.5,
                        fontWeight: 800,
                        color: palette.accent,
                      }}
                    >
                      LANGKAH {pad2(activeStepIdx + 1)}
                    </span>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 11,
                        fontWeight: 700,
                        color: palette.accent,
                        background: palette.accentSoft,
                        padding: "2px 9px",
                        borderRadius: 999,
                      }}
                    >
                      {activeStep.chip}
                    </span>
                  </div>
                  <div style={{ fontSize: 16.5, fontWeight: 800, color: "#FFFFFF", marginBottom: 4 }}>
                    {activeStep.title}
                  </div>
                  <div style={{ fontSize: 13.5, color: "#CBD5E1", lineHeight: 1.38 }}>
                    {activeStep.summary}
                  </div>
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  overflow: "hidden",
                  borderRadius: 20,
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
            </>
          ) : (
            <>
              {/* SUPER-WIDE CODE & DIAGRAM VIEWPORT (~1.560px) */}
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  position: "relative",
                  zIndex: 14,
                  overflow: "hidden",
                  borderRadius: 20,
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

              {/* COMPACT RIGHT MENTOR DOCK (246px — Half-Body Small Presenter!) */}
              <div
                style={{
                  width: 246,
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  gap: 12,
                  zIndex: 10,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    borderRadius: 18,
                    background: "rgba(9, 22, 34, 0.80)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    border: `1.5px solid ${withAlpha(palette.accent, 0.35)}`,
                    boxShadow: "0 12px 26px rgba(0, 0, 0, 0.42)",
                    padding: "16px 16px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: 1 - rackStrength * 0.2,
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
                          fontSize: 11.5,
                          fontWeight: 800,
                          color: palette.accent,
                        }}
                      >
                        STEP {pad2(activeStepIdx + 1)}
                      </span>
                      <span
                        style={{
                          padding: "2px 8px",
                          borderRadius: 999,
                          background: palette.accentSoft,
                          color: palette.accent,
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 10.5,
                          fontWeight: 700,
                        }}
                      >
                        {activeStep.chip}
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: 18.5,
                        fontWeight: 800,
                        color: "#FFFFFF",
                        lineHeight: 1.25,
                        marginBottom: 8,
                      }}
                    >
                      {activeStep.title}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: "#CBD5E1",
                        lineHeight: 1.46,
                      }}
                    >
                      {activeStep.summary}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 5, paddingTop: 12 }}>
                    {scene.steps.map((_, idx) => (
                      <span
                        key={idx}
                        style={{
                          flex: idx === activeStepIdx ? 2.2 : 1,
                          height: 5,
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

                <NovinaldiHalfBody3D
                  palette={palette}
                  audioSrc={audioSrc}
                  hasAudio={hasAudio}
                  variant="mentor"
                  rackDim={rackStrength}
                />
              </div>
            </>
          )}
        </div>

        {/* BOTTOM SUBTITLE RIBBON */}
        <M3WordCaption
          words={words}
          highlights={scene.highlightKeywords}
          palette={palette}
        />
      </div>
    </AbsoluteFill>
  );
};
