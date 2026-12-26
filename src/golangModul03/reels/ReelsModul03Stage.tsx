import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { M3PhasePalette, withAlpha } from "../constants/modul03Config";
import { ThreeModul03Backdrop } from "../components/ThreeModul03Backdrop";
import { NovinaldiHalfBody3D } from "../components/NovinaldiHalfBody3D";
import { M3_REELS_SCENES, M3ReelsSceneDef } from "./reelsData";
import { M3_REELS_SUBTITLES, M3ReelsWord } from "./reelsMetadata";

interface ReelsModul03StageProps {
  scene: M3ReelsSceneDef;
  palette: M3PhasePalette;
  baseDurationInFrames: number;
  audioSrc: string | null;
  hasAudio: boolean;
  children: React.ReactNode;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

const M3ReelsWordCaption: React.FC<{
  words: M3ReelsWord[];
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

  const chunkSize = 4;
  const chunkStart = Math.floor(activeIdx / chunkSize) * chunkSize;
  const visible = words.slice(chunkStart, chunkStart + chunkSize);

  const clean = (s: string) =>
    s.toLowerCase().replace(/[.,!?:;"'()—/\\`]/g, "");

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 152,
        borderRadius: 28,
        background: "rgba(6, 16, 28, 0.88)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: `2.5px solid ${withAlpha(palette.accent, 0.45)}`,
        boxShadow:
          "0 18px 36px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.14)",
        padding: "0 26px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "8px 14px",
        overflow: "hidden",
        boxSizing: "border-box",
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
              fontSize: isCurrent ? 43 : 39,
              fontWeight: 900,
              lineHeight: 1.15,
              color: isCurrent
                ? isKeyword
                  ? "#05141C"
                  : "#FFFFFF"
                : hasSpoken
                  ? "#CBD5E1"
                  : "#64748B",
              backgroundColor: isCurrent
                ? isKeyword
                  ? palette.accent
                  : withAlpha(palette.accent, 0.24)
                : "transparent",
              border: isCurrent
                ? `2px solid ${palette.accent}`
                : "2px solid transparent",
              padding: isCurrent ? "4px 17px" : "4px 6px",
              borderRadius: 16,
            }}
          >
            {w.word}
          </span>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 5,
          background: "rgba(255,255,255,0.1)",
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

export const ReelsModul03Stage: React.FC<ReelsModul03StageProps> = ({
  scene,
  palette,
  baseDurationInFrames,
  audioSrc,
  hasAudio,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subtitleEntry = M3_REELS_SUBTITLES[String(scene.id)];
  const words = subtitleEntry?.words ?? [];

  const enter = spring({
    frame,
    fps,
    config: { damping: 22, stiffness: 120 },
  });

  // 3-phase Zoom In -> Focus Hold -> Zoom Out within each coding clip
  const safeDur = Math.max(60, baseDurationInFrames);
  const zoomInFrames = Math.round(fps * 0.9);
  const zoomOutFrames = Math.round(fps * 0.85);
  const holdEnd = safeDur - zoomOutFrames;

  let env = 0;
  let camLabel = "◎ FOCUS";
  if (scene.rackStrength > 0.05) {
    if (frame < zoomInFrames) {
      env = smoothstep(frame / Math.max(1, zoomInFrames));
      camLabel = "↗ ZOOM IN";
    } else if (frame > holdEnd) {
      env = 1 - smoothstep((frame - holdEnd) / Math.max(1, zoomOutFrames));
      camLabel = "↙ ZOOM OUT";
    } else {
      env = 1;
      camLabel = scene.typingActive ? "● LIVE" : "◎ FOCUS";
    }
  }

  const rackStrength = scene.rackStrength * env;
  const finalZoom = 1 + (scene.rackZoom - 1) * env;

  const sceneProgress = interpolate(
    frame,
    [0, Math.max(1, baseDurationInFrames)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        width: 1080,
        height: 1920,
        backgroundColor: palette.skyTop,
        overflow: "hidden",
      }}
    >
      <ThreeModul03Backdrop
        palette={palette}
        shape={scene.threeShape}
        rackBlurPx={rackStrength * 4.2}
        rackDimOpacity={rackStrength * 0.22}
      />

      {/* Safe-zone vertical layout */}
      <div
        style={{
          position: "relative",
          zIndex: 12,
          width: "100%",
          height: "100%",
          padding: "110px 52px 195px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 22,
          boxSizing: "border-box",
        }}
      >
        {/* Top Progress + Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            opacity: enter,
            transform: `translateY(${interpolate(enter, [0, 1], [-12, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", gap: 10, width: "100%" }}>
            {M3_REELS_SCENES.map((s) => {
              const isPast = s.id < scene.id;
              const isCurrent = s.id === scene.id;
              return (
                <div
                  key={s.id}
                  style={{
                    flex: 1,
                    height: 8,
                    borderRadius: 99,
                    background: "rgba(255,255,255,0.16)",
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
                      background: palette.accent,
                      borderRadius: 99,
                    }}
                  />
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                background: palette.accentSoft,
                border: `2px solid ${withAlpha(palette.accent, 0.52)}`,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 19.5,
                fontWeight: 800,
                color: palette.accent,
                letterSpacing: "0.06em",
              }}
            >
              {scene.badge}
            </span>

            {rackStrength > 0.15 ? (
              <span
                style={{
                  padding: "7px 15px",
                  borderRadius: 12,
                  background: "rgba(15, 23, 42, 0.85)",
                  border: `1.5px solid ${withAlpha(palette.accent, 0.5)}`,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 16.5,
                  fontWeight: 700,
                  color: palette.accent,
                }}
              >
                {camLabel} {finalZoom.toFixed(2)}×
              </span>
            ) : !hasAudio ? (
              <span
                style={{
                  padding: "7px 14px",
                  borderRadius: 12,
                  background: "rgba(245, 158, 11, 0.18)",
                  border: "1.5px solid rgba(251, 191, 36, 0.45)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#FCD34D",
                }}
              >
                MENUNGGU CTA AUDIO
              </span>
            ) : null}
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: scene.layoutMode === "hero" ? 58 : 48,
              fontWeight: 900,
              lineHeight: 1.14,
              letterSpacing: "-0.025em",
              color: "#FFFFFF",
              whiteSpace: "pre-line",
              textShadow: "0 6px 24px rgba(0,0,0,0.45)",
            }}
          >
            {scene.title}
          </h1>
        </div>

        {/* Center Stage */}
        {scene.layoutMode === "hero" ? (
          <div
            style={{
              flex: 1,
              minHeight: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 24,
            }}
          >
            <div style={{ transform: "scale(1.38)", transformOrigin: "center bottom" }}>
              <NovinaldiHalfBody3D
                palette={palette}
                audioSrc={audioSrc}
                hasAudio={hasAudio}
                variant="hero"
              />
            </div>
            <div style={{ width: "100%" }}>{children}</div>
          </div>
        ) : (
          <div
            style={{
              flex: 1,
              minHeight: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div
              style={{
                flex: 1,
                minHeight: 0,
                overflow: "hidden",
                borderRadius: 24,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  transform: `scale(${finalZoom.toFixed(4)})`,
                  transformOrigin: "50% 48%",
                  width: "100%",
                }}
              >
                {children}
              </div>
            </div>

            {/* Compact half-body corner mentor badge row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: 14,
              }}
            >
              <div
                style={{
                  padding: "11px 22px",
                  borderRadius: 18,
                  background: "rgba(9, 22, 34, 0.84)",
                  border: `1.6px solid ${withAlpha(palette.accent, 0.42)}`,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#E2E8F0",
                }}
              >
                Mentor: <span style={{ color: palette.accent }}>Novinaldi</span> • Go 1.27
              </div>
            </div>
          </div>
        )}

        {/* Bottom Big Mobile Word Caption */}
        <M3ReelsWordCaption
          words={words}
          highlights={scene.highlightKeywords}
          palette={palette}
        />
      </div>
    </AbsoluteFill>
  );
};
