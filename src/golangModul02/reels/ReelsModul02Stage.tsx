import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { M2PhasePalette, withAlpha } from "../constants/modul02Config";
import { ThreeStudioBackdrop } from "../components/ThreeStudioBackdrop";
import { NovinaldiVolumetric3D } from "../components/NovinaldiVolumetric3D";
import { M2_REELS_SCENES, M2ReelsSceneDef } from "./reelsData";
import { M2_REELS_SUBTITLES, M2ReelsWord } from "./reelsMetadata";

interface ReelsModul02StageProps {
  scene: M2ReelsSceneDef;
  palette: M2PhasePalette;
  baseDurationInFrames: number;
  audioSrc: string;
  children: React.ReactNode;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

const ReelsWordCaption: React.FC<{
  words: M2ReelsWord[];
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

  // 4-word bold vertical chunks for high mobile readability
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
        background: "rgba(6, 16, 26, 0.88)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: `2.5px solid ${withAlpha(palette.accent, 0.45)}`,
        boxShadow:
          "0 18px 36px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.14)",
        padding: "0 28px",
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
              fontSize: isCurrent ? 44 : 40,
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
              padding: isCurrent ? "4px 18px" : "4px 6px",
              borderRadius: 16,
            }}
          >
            {w.word}
          </span>
        );
      })}

      {/* Progress thread */}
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

/**
 * Panggung Vertikal 9:16 (1080×1920 @ 30fps) ramah safe-zone Reels/Shorts/TikTok.
 */
export const ReelsModul02Stage: React.FC<ReelsModul02StageProps> = ({
  scene,
  palette,
  baseDurationInFrames,
  audioSrc,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subtitleEntry = M2_REELS_SUBTITLES[String(scene.id)];
  const words = subtitleEntry?.words ?? [];

  const enter = spring({
    frame,
    fps,
    config: { damping: 22, stiffness: 120 },
  });

  // Smooth Rack Focus push during coding scenes
  const focusT = smoothstep(frame / Math.round(fps * 1.1));
  const rackStrength = scene.rackStrength * focusT;
  const finalZoom =
    1 + (scene.rackZoom - 1) * focusT + (rackStrength > 0.3 ? Math.sin(frame * 0.03) * 0.008 : 0);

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
      {/* 1. 3D Three.js + Paper-Cut Backdrop */}
      <ThreeStudioBackdrop
        palette={palette}
        shape={scene.threeShape}
        rackBlurPx={rackStrength * 4.2}
        rackDimOpacity={rackStrength * 0.22}
      />

      {/* Safe-zone vertical layout: top 110px (notch), bottom 195px (Reels UI) */}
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
          gap: 24,
          boxSizing: "border-box",
        }}
      >
        {/* Top 5-segment progress bar + Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            opacity: enter,
            transform: `translateY(${interpolate(enter, [0, 1], [-12, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", gap: 10, width: "100%" }}>
            {M2_REELS_SCENES.map((s) => {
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
              gap: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  padding: "8px 18px",
                  borderRadius: 999,
                  background: palette.accentSoft,
                  border: `2px solid ${withAlpha(palette.accent, 0.52)}`,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 20,
                  fontWeight: 800,
                  color: palette.accent,
                  letterSpacing: "0.06em",
                }}
              >
                {scene.badge}
              </span>
            </div>

            {rackStrength > 0.4 && (
              <span
                style={{
                  padding: "7px 15px",
                  borderRadius: 12,
                  background: "rgba(15, 23, 42, 0.85)",
                  border: `1.5px solid ${withAlpha(palette.accent, 0.5)}`,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 17,
                  fontWeight: 700,
                  color: palette.accent,
                }}
              >
                {scene.typingActive ? "● LIVE" : "◎ FOCUS"} {finalZoom.toFixed(2)}×
              </span>
            )}
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: scene.layoutMode === "hero" ? 60 : 50,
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
              gap: 28,
            }}
          >
            <div style={{ transform: "scale(0.94)", transformOrigin: "center bottom" }}>
              <NovinaldiVolumetric3D
                palette={palette}
                audioSrc={audioSrc}
                hasAudio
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
              gap: 20,
            }}
          >
            {/* Clipped Rack Focus Zoom Viewport */}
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

            {/* Compact bottom-corner presenter badge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: 16,
              }}
            >
              <div
                style={{
                  padding: "12px 22px",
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
        <ReelsWordCaption
          words={words}
          highlights={scene.highlightKeywords}
          palette={palette}
        />
      </div>
    </AbsoluteFill>
  );
};
