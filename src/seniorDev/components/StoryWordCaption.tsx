import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SeniorDevWordTiming } from "../utils/seniorDevAudio";
import { SENIOR_DEV_CONFIG } from "../constants/seniorDevConfig";

interface StoryWordCaptionProps {
  words: SeniorDevWordTiming[];
  highlights?: string[];
  accentHex?: string;
  compact?: boolean;
}

const CHUNK_SIZE = 4; // Muncul dinamis maksimal 4 kata aktif per momen (tanpa label "Naskah")

/**
 * Menampilkan teks ucapan muncul kata per kata secara sinematik & sinkron audio.
 * Sesuai permintaan: TIDAK menampilkan tulisan "Naskah", "Narasi", atau label statis lain.
 */
export const StoryWordCaption: React.FC<StoryWordCaptionProps> = ({
  words,
  highlights = [],
  accentHex = SENIOR_DEV_CONFIG.colors.amberLight,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!words || words.length === 0) return null;

  const currentMs = (frame / fps) * 1000;

  // Temukan kata yang sedang aktif diucapkan pada frame ini
  let activeWordIdx = words.findIndex(
    (w) => currentMs >= w.startMs && currentMs <= w.endMs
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

  // Animasi halus setiap pergantian kelompok kata
  const chunkFirstMs = visibleWords[0]?.startMs ?? 0;
  const chunkStartFrame = Math.floor((chunkFirstMs / 1000) * fps);
  const localChunkFrame = Math.max(0, frame - chunkStartFrame);

  const chunkPop = spring({
    frame: localChunkFrame,
    fps,
    config: { damping: 14, stiffness: 195 },
  });

  const containerScale = interpolate(chunkPop, [0, 1], [0.94, 1]);
  const containerY = interpolate(chunkPop, [0, 1], [10, 0]);
  const containerOpacity = interpolate(chunkPop, [0, 1], [0.35, 1]);

  const cleanToken = (str: string) =>
    str.toLowerCase().replace(/[.,!?:;"'()—-]/g, "");

  return (
    <div
      style={{
        flex: 1,
        width: "100%",
        minHeight: compact ? 168 : 190,
        borderRadius: 28,
        background:
          "linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(9, 13, 26, 0.92) 100%)",
        border: `1.5px solid ${accentHex}55`,
        boxShadow: `0 20px 46px rgba(0, 0, 0, 0.72), 0 0 28px ${accentHex}20, inset 0 1px 0 rgba(255,255,255,0.10)`,
        backdropFilter: "blur(18px)",
        padding: compact ? "22px 24px" : "26px 32px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle Top Glow Accent Hairline */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "18%",
          right: "18%",
          height: 3,
          borderRadius: 99,
          background: `linear-gradient(90deg, transparent, ${accentHex}, transparent)`,
          opacity: 0.8,
        }}
      />

      {/* Kinetic Word-by-Word Stage (Hanya kata-kata yang muncul bertahap saat diucapkan) */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px 14px",
          transform: `translateY(${containerY}px) scale(${containerScale})`,
          opacity: containerOpacity,
          width: "100%",
        }}
      >
        {visibleWords.map((w) => {
          // Hanya tampilkan kata yang sudah tiba waktunya (atau kata pertama di chunk)
          const hasAppeared =
            w.index <= activeWordIdx || w.index === chunkStart;
          if (!hasAppeared) {
            return null;
          }

          const isCurrent = w.index === activeWordIdx;
          const isKeyword = highlights.some((h) => {
            const cleanedH = cleanToken(h);
            const cleanedW = cleanToken(w.word);
            return cleanedH.length > 0 && cleanedW === cleanedH;
          });

          const wordStartFrame = Math.floor((w.startMs / 1000) * fps);
          const wordPop = spring({
            frame: Math.max(0, frame - wordStartFrame),
            fps,
            config: { damping: 12, stiffness: 240 },
          });

          const wordScale = isCurrent
            ? interpolate(wordPop, [0, 1], [0.85, 1.09])
            : 1;
          const wordOpacity = interpolate(wordPop, [0, 1], [0, 1]);

          const textColor = isCurrent
            ? isKeyword
              ? "#090D1A"
              : "#FFFFFF"
            : "#E2E8F0";

          const bgColor = isCurrent
            ? isKeyword
              ? accentHex
              : `${accentHex}2A`
            : "transparent";

          return (
            <span
              key={w.index}
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: compact
                  ? isCurrent
                    ? 36
                    : 32
                  : isCurrent
                  ? 42
                  : 36,
                fontWeight: isCurrent ? 900 : 700,
                lineHeight: 1.22,
                letterSpacing: "-0.015em",
                color: textColor,
                backgroundColor: bgColor,
                border: isCurrent
                  ? `1.5px solid ${accentHex}`
                  : "1.5px solid transparent",
                padding: isCurrent ? "6px 16px" : "6px 6px",
                borderRadius: 15,
                boxShadow: isCurrent
                  ? isKeyword
                    ? `0 10px 26px ${accentHex}66`
                    : `0 0 18px ${accentHex}33`
                  : "none",
                transform: `scale(${wordScale})`,
                opacity: wordOpacity,
                display: "inline-block",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>

      {/* Slim Bottom Reading Progress Hairline */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          background: "rgba(255, 255, 255, 0.06)",
        }}
      >
        <div
          style={{
            width: `${((activeWordIdx + 1) / words.length) * 100}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${accentHex}88, ${accentHex})`,
          }}
        />
      </div>
    </div>
  );
};
