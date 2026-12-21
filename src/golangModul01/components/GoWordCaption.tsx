import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GoPhasePalette, withAlpha } from "../constants/golangConfig";
import { GoWordTiming } from "../utils/golangAudio";

interface GoWordCaptionProps {
  words: GoWordTiming[];
  highlights: string[];
  palette: GoPhasePalette;
}

const CHUNK_SIZE = 7;

/**
 * Kapsul Subtitle Kaca-Kertas 3D Sinkron Kata-per-Kata (Landscape 1920px):
 * - Menampilkan 7 kata per baris dengan progress bar tipis dan sorotan kata kunci teknis.
 * - Transisi warna dan skala lembut tanpa kedipan.
 */
export const GoWordCaption: React.FC<GoWordCaptionProps> = ({
  words,
  highlights,
  palette,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!words || words.length === 0) return null;

  const currentMs = (frame / fps) * 1000;
  let activeWordIdx = words.findIndex(
    (w) => currentMs >= w.startMs && currentMs <= w.endMs,
  );

  if (activeWordIdx === -1) {
    if (currentMs < words[0].startMs) {
      activeWordIdx = 0;
    } else {
      for (let i = words.length - 1; i >= 0; i--) {
        if (currentMs >= words[i].startMs) {
          activeWordIdx = i;
          break;
        }
      }
      if (activeWordIdx === -1) activeWordIdx = words.length - 1;
    }
  }

  const chunkIndex = Math.floor(activeWordIdx / CHUNK_SIZE);
  const chunkStart = chunkIndex * CHUNK_SIZE;
  const visibleWords = words.slice(chunkStart, chunkStart + CHUNK_SIZE);

  const chunkStartFrame = Math.floor(
    ((visibleWords[0]?.startMs ?? 0) / 1000) * fps,
  );
  const chunkPop = spring({
    frame: Math.max(0, frame - chunkStartFrame),
    fps,
    config: { damping: 20, stiffness: 160 },
  });

  const cleanToken = (s: string) =>
    s.toLowerCase().replace(/[.,!?:;"'()—/\\`]/g, "");

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 98,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Kraft Paper Layer Behind Subtitle */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 24,
          background: palette.kraftShadow,
          transform: "translate(6px, 7px) translateZ(-10px) rotate(0.45deg)",
          boxShadow: "0 12px 26px rgba(15, 23, 42, 0.14)",
        }}
      />

      {/* Frosted Glass Subtitle Pill */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 24,
          background: `linear-gradient(160deg, rgba(255,255,255,0.90) 0%, ${palette.glassBg} 100%)`,
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: `2px solid ${withAlpha(palette.accent, 0.24)}`,
          boxShadow: `0 6px 0 ${palette.kraftShadow}, 0 18px 34px rgba(15,23,42,0.14), inset 0 2px 3px rgba(255,255,255,0.95)`,
          padding: "0 34px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: palette.accent,
            }}
          />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13.5,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: palette.accent,
              textTransform: "uppercase",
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
            gap: "6px 10px",
            transform: `translateY(${interpolate(chunkPop, [0, 1], [6, 0])}px)`,
            opacity: interpolate(chunkPop, [0, 1], [0.45, 1]),
          }}
        >
          {visibleWords.map((w) => {
            const isCurrent = w.index === activeWordIdx;
            const hasSpoken = w.index <= activeWordIdx;
            const isKeyword = highlights.some((h) => {
              const ch = cleanToken(h);
              const cw = cleanToken(w.word);
              return ch.length > 0 && cw.includes(ch);
            });

            return (
              <span
                key={w.index}
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                  fontSize: isCurrent ? 31 : 28,
                  fontWeight: isCurrent ? 800 : 600,
                  lineHeight: 1.2,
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
                    ? `1.8px solid ${palette.accent}`
                    : "1.8px solid transparent",
                  padding: isCurrent ? "4px 14px" : "4px 6px",
                  borderRadius: 12,
                  boxShadow:
                    isCurrent && isKeyword
                      ? `0 4px 12px ${withAlpha(palette.accent, 0.34)}`
                      : "none",
                  display: "inline-block",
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
            fontSize: 13.5,
            fontWeight: 700,
            color: "#64748B",
            flexShrink: 0,
          }}
        >
          {Math.round(((activeWordIdx + 1) / words.length) * 100)}%
        </div>

        {/* Bottom Progress Line */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 4,
            background: "rgba(15, 23, 42, 0.07)",
          }}
        >
          <div
            style={{
              width: `${((activeWordIdx + 1) / words.length) * 100}%`,
              height: "100%",
              background: palette.accent,
            }}
          />
        </div>
      </div>
    </div>
  );
};
