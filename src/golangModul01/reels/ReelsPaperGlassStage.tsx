import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import {
  GOLANG_CONFIG,
  GoPhasePalette,
  GoPoseId,
  withAlpha,
} from "../constants/golangConfig";
import { GO_REELS_SCENES, GoReelsSceneDef } from "./reelsData";
import {
  GoReelsWord,
  REELS_HEIGHT,
  REELS_SUBTITLES,
  REELS_WIDTH,
} from "./reelsMetadata";

interface ReelsPaperGlassStageProps {
  scene: GoReelsSceneDef;
  palette: GoPhasePalette;
  baseDurationInFrames: number;
  audioSrc: string;
  children: React.ReactNode;
}

const DockMiniPresenter: React.FC<{
  pose: GoPoseId;
  palette: GoPhasePalette;
  audioSrc: string;
}> = ({ pose, palette, audioSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);

  let energy = 0.2;
  if (audioData) {
    const s = visualizeAudio({ fps, frame, audioData, numberOfSamples: 16 });
    energy = Math.min(1, ((s[1] + s[2] + s[3] + s[4]) / 4) * 3.8);
  }

  const breathY = Math.sin(frame * 0.055) * 2.5 - energy * 3.0;
  const swayY = Math.sin(frame * 0.03) * 3.5;

  return (
    <div
      style={{
        position: "relative",
        width: 192,
        height: 222,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
      }}
    >
      {/* Glass Halo Ring */}
      <div
        style={{
          position: "absolute",
          top: 4,
          width: 176,
          height: 176,
          borderRadius: "50%",
          background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.92) 0%, ${withAlpha(
            palette.orb1,
            0.24,
          )} 70%, ${withAlpha(palette.accent, 0.28)} 100%)`,
          border: "3px solid rgba(255,255,255,0.94)",
          boxShadow: `0 6px 0 ${palette.kraftShadow}, 0 14px 28px rgba(15,23,42,0.16)`,
          transform: `scale(${1 + energy * 0.04})`,
        }}
      />

      {/* Mini Pedestal Disc */}
      <div
        style={{
          position: "absolute",
          bottom: 22,
          width: 174,
          height: 30,
          borderRadius: "50%",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(226,238,244,0.85) 100%)",
          border: "2px solid rgba(255,255,255,0.95)",
          boxShadow: `0 5px 0 ${palette.kraftShadow}`,
        }}
      />

      {/* 3D Character Portrait */}
      <div
        style={{
          position: "relative",
          zIndex: 4,
          width: 172,
          height: 188,
          marginBottom: 32,
          borderRadius: "86px 86px 80px 80px",
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          transform: `translateY(${breathY}px) rotateY(${swayY}deg)`,
          filter: "drop-shadow(0 10px 14px rgba(15, 23, 42, 0.22))",
        }}
      >
        <Img
          src={staticFile(GOLANG_CONFIG.poses[pose])}
          style={{
            width: "96%",
            height: "96%",
            objectFit: "contain",
            objectPosition: "bottom center",
          }}
        />
      </div>

      {/* Name Pill */}
      <div
        style={{
          position: "relative",
          zIndex: 8,
          padding: "5px 14px",
          borderRadius: 999,
          background: "rgba(255,253,249,0.94)",
          border: `1.5px solid ${withAlpha(palette.accent, 0.45)}`,
          boxShadow: `0 4px 0 ${palette.kraftShadow}`,
          fontSize: 13.5,
          fontWeight: 800,
          color: "#0F172A",
        }}
      >
        Novinaldi
      </div>
    </div>
  );
};

const ReelsWordCaption: React.FC<{
  words: GoReelsWord[];
  highlights: string[];
  palette: GoPhasePalette;
  compact: boolean;
}> = ({ words, highlights, palette, compact }) => {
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

  const chunkSize = compact ? 4 : 5;
  const chunkStart = Math.floor(activeIdx / chunkSize) * chunkSize;
  const visible = words.slice(chunkStart, chunkStart + chunkSize);

  const clean = (s: string) =>
    s.toLowerCase().replace(/[.,!?:;"'()—/\\`]/g, "");

  return (
    <div
      style={{
        position: "relative",
        flex: 1,
        height: compact ? 186 : 152,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Back Craft Sheet */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 26,
          background: palette.kraftShadow,
          transform: "translate(7px, 8px) translateZ(-12px) rotate(0.7deg)",
          boxShadow: "0 14px 28px rgba(15, 23, 42, 0.16)",
        }}
      />

      {/* Frosted Glass Caption Pill */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 26,
          background: `linear-gradient(156deg, rgba(255,255,255,0.92) 0%, ${palette.glassBg} 100%)`,
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: `2px solid ${withAlpha(palette.accent, 0.28)}`,
          boxShadow: `0 7px 0 ${palette.kraftShadow}, 0 18px 34px rgba(15,23,42,0.16), inset 0 2px 3px rgba(255,255,255,0.96)`,
          padding: compact ? "20px 22px" : "20px 30px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px 11px",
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
                  fontSize: compact
                    ? isCurrent
                      ? 34
                      : 30
                    : isCurrent
                      ? 38
                      : 34,
                  fontWeight: isCurrent ? 900 : 700,
                  lineHeight: 1.22,
                  color: isCurrent
                    ? isKeyword
                      ? "#FFFFFF"
                      : "#0F172A"
                    : hasSpoken
                      ? "#334155"
                      : "#64748B",
                  backgroundColor: isCurrent
                    ? isKeyword
                      ? palette.accent
                      : palette.accentSoft
                    : "transparent",
                  border: isCurrent
                    ? `2px solid ${palette.accent}`
                    : "2px solid transparent",
                  padding: isCurrent ? "4px 14px" : "4px 6px",
                  borderRadius: 14,
                  boxShadow:
                    isCurrent && isKeyword
                      ? `0 5px 14px ${withAlpha(palette.accent, 0.34)}`
                      : "none",
                }}
              >
                {w.word}
              </span>
            );
          })}
        </div>

        {/* Bottom Reading Progress Ribbon */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 5,
            background: "rgba(15, 23, 42, 0.08)",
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
    </div>
  );
};

export const ReelsPaperGlassStage: React.FC<ReelsPaperGlassStageProps> = ({
  scene,
  palette,
  baseDurationInFrames,
  audioSrc,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subtitleEntry = REELS_SUBTITLES[String(scene.id)];
  const words = subtitleEntry?.words ?? [];

  const camRotY = Math.sin(frame * 0.016) * 1.25;
  const camRotX = Math.cos(frame * 0.014) * 0.85;
  const shiftFar = Math.sin(frame * 0.016) * 12;
  const shiftMid = Math.sin(frame * 0.016 + 0.6) * 20;
  const shiftNear = Math.sin(frame * 0.016 + 1.2) * 28;

  const headerEnter = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 125 },
  });

  const progress = interpolate(
    frame,
    [0, Math.max(1, baseDurationInFrames)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        width: REELS_WIDTH,
        height: REELS_HEIGHT,
        background: `linear-gradient(166deg, ${palette.skyTop} 0%, ${palette.skyBottom} 100%)`,
        overflow: "hidden",
        perspective: "1600px",
      }}
    >
      {/* 3D PARALLAX PAPER-CUT + FROSTED GLASS WORLD */}
      <div
        style={{
          position: "absolute",
          inset: -44,
          transformStyle: "preserve-3d",
          transform: `rotateX(${camRotX}deg) rotateY(${camRotY}deg)`,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${staticFile(GOLANG_CONFIG.paperGrainPath)})`,
            backgroundRepeat: "repeat",
            backgroundSize: "256px 256px",
            opacity: 0.84,
            zIndex: 6,
          }}
        />

        {/* Layer 1 (Z = -190px): Glow Orbs & Top Canopy */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateZ(-190px) translateX(${shiftFar}px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: -130,
              top: -80,
              width: 680,
              height: 680,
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
              bottom: 180,
              width: 700,
              height: 700,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${withAlpha(
                palette.orb2,
                0.24,
              )} 0%, transparent 70%)`,
            }}
          />
          <svg
            viewBox="0 0 1168 340"
            preserveAspectRatio="none"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 300 }}
          >
            <path
              d="M0,0 L1168,0 L1168,162 Q1010,235 840,172 Q665,112 505,186 Q340,250 175,168 Q80,128 0,185 Z"
              fill="rgba(15, 23, 42, 0.08)"
            />
            <path
              d="M0,0 L1168,0 L1168,146 Q1010,219 840,156 Q665,96 505,170 Q340,234 175,152 Q80,112 0,169 Z"
              fill={palette.paperBack}
            />
          </svg>
        </div>

        {/* Layer 2 (Z = -125px): Mid Paper Hills */}
        <svg
          viewBox="0 0 1168 720"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            bottom: 320,
            left: 0,
            width: "100%",
            height: 700,
            transform: `translateZ(-125px) translateX(${shiftMid}px)`,
          }}
        >
          <path
            d="M0,252 Q240,118 490,224 Q745,330 960,165 Q1075,92 1168,176 L1168,720 L0,720 Z"
            fill="rgba(15, 23, 42, 0.09)"
          />
          <path
            d="M0,268 Q240,134 490,240 Q745,346 960,181 Q1075,108 1168,192 L1168,720 L0,720 Z"
            fill={palette.paperMid}
          />
          <path
            d="M0,268 Q240,134 490,240 Q745,346 960,181 Q1075,108 1168,192"
            fill="none"
            stroke="rgba(255,255,255,0.72)"
            strokeWidth="4"
          />
        </svg>

        {/* Layer 3 (Z = -75px): Floating 3D Glass Torus & Diamonds */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateZ(-75px) translateX(${shiftMid * 0.65}px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              right: 84,
              top: 265 + Math.sin(frame * 0.025) * 10,
              width: 92,
              height: 92,
              borderRadius: "50%",
              border: "12px solid rgba(255,255,255,0.78)",
              boxShadow: "0 14px 28px rgba(15,23,42,0.14)",
              transform: `rotateX(56deg) rotateZ(${frame * 0.4}deg)`,
              opacity: 0.78,
            }}
          />
          {[
            { left: 78, top: 320, size: 42, rot: 20 },
            { left: 95, top: 1410, size: 46, rot: -18 },
            { left: 965, top: 1360, size: 44, rot: 28 },
          ].map((b, idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: b.left,
                top: b.top + Math.sin(frame * 0.03 + idx) * 12,
                width: b.size,
                height: b.size,
                borderRadius: 14,
                background: `linear-gradient(135deg, rgba(255,255,255,0.9) 0%, ${withAlpha(
                  palette.orb1,
                  0.34,
                )} 100%)`,
                border: "2px solid rgba(255,255,255,0.9)",
                boxShadow: "0 8px 18px rgba(15,23,42,0.14)",
                transform: `rotate(${b.rot + Math.sin(frame * 0.02 + idx) * 8}deg)`,
              }}
            />
          ))}
        </div>

        {/* Layer 4 (Z = -28px): Foreground Paper Floor */}
        <svg
          viewBox="0 0 1168 540"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            bottom: -10,
            left: 0,
            width: "100%",
            height: 540,
            transform: `translateZ(-28px) translateX(${shiftNear}px)`,
          }}
        >
          <path
            d="M0,120 Q300,26 580,96 Q880,166 1168,66 L1168,540 L0,540 Z"
            fill="rgba(15, 23, 42, 0.10)"
          />
          <path
            d="M0,136 Q300,42 580,112 Q880,182 1168,82 L1168,540 L0,540 Z"
            fill={palette.paperFront}
          />
          <path
            d="M0,136 Q300,42 580,112 Q880,182 1168,82"
            fill="none"
            stroke="rgba(255,255,255,0.82)"
            strokeWidth="4"
          />
        </svg>
      </div>

      {/* Shadowbox Cardstock Rim */}
      <div
        style={{
          position: "absolute",
          inset: 16,
          borderRadius: 38,
          border: "4px solid rgba(255, 255, 255, 0.68)",
          boxShadow: "inset 0 0 42px rgba(15, 23, 42, 0.09)",
          pointerEvents: "none",
          zIndex: 8,
        }}
      />

      {/* FOREGROUND VERTICAL 9:16 LAYOUT */}
      <div
        style={{
          position: "relative",
          zIndex: 12,
          width: "100%",
          height: "100%",
          padding: "42px 44px 44px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 18,
          boxSizing: "border-box",
        }}
      >
        {/* 0. REELS TOP 5-SEGMENT PROGRESS BAR */}
        <div style={{ display: "flex", gap: 8 }}>
          {GO_REELS_SCENES.map((s) => {
            const isPast = s.id < scene.id;
            const isCurrent = s.id === scene.id;
            return (
              <div
                key={s.id}
                style={{
                  flex: 1,
                  height: 7,
                  borderRadius: 99,
                  background: "rgba(15, 23, 42, 0.12)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: isPast
                      ? "100%"
                      : isCurrent
                        ? `${Math.round(progress * 100)}%`
                        : "0%",
                    borderRadius: 99,
                    background: palette.accent,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* 1. HEADER ZONE */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 10,
            opacity: headerEnter,
            transform: `translateY(${interpolate(headerEnter, [0, 1], [-12, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                padding: "6px 14px",
                borderRadius: 12,
                background: palette.accent,
                color: "#FFFFFF",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 18,
                fontWeight: 900,
                boxShadow: `0 4px 0 ${withAlpha(palette.accent, 0.4)}`,
              }}
            >
              GO 1.27
            </div>
            <div
              style={{
                padding: "7px 20px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.88)",
                border: `2px solid ${withAlpha(palette.accent, 0.42)}`,
                boxShadow: `0 4px 0 ${palette.kraftShadow}`,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.09em",
                color: palette.accent,
              }}
            >
              {scene.badge}
            </div>
          </div>

          <div
            style={{
              padding: "12px 28px",
              borderRadius: 24,
              background: "rgba(255, 255, 255, 0.88)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "2px solid rgba(255,255,255,0.96)",
              boxShadow: `0 7px 0 ${palette.kraftShadow}, 0 16px 30px rgba(15,23,42,0.12)`,
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: 48,
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: "#0F172A",
              }}
            >
              {scene.title}
            </h1>
          </div>

          <div
            style={{
              padding: "6px 20px",
              borderRadius: 12,
              background: "rgba(255,255,255,0.78)",
              fontSize: 21,
              fontWeight: 700,
              color: "#334155",
            }}
          >
            {scene.subtitle}
          </div>
        </div>

        {/* 2. CENTER DIORAMA STAGE */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            perspective: "1400px",
          }}
        >
          {children}
        </div>

        {/* 3. BOTTOM AREA: DOCK PRESENTER + REELS WORD CAPTION */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 16,
            width: "100%",
          }}
        >
          {scene.layoutMode === "dock" && (
            <DockMiniPresenter
              pose={scene.pose}
              palette={palette}
              audioSrc={audioSrc}
            />
          )}

          <ReelsWordCaption
            words={words}
            highlights={scene.highlightKeywords}
            palette={palette}
            compact={scene.layoutMode === "dock"}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
