import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface WordTimingItem {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
}

interface AlgrafikaWordCaptionProps {
  words: WordTimingItem[];
  highlights?: string[];
  accentHex?: string;
  compact?: boolean;
  isDarkStage?: boolean;
}

const CHUNK_SIZE = 4;

/**
 * Subtitle kata-per-kata bergaya Algrafika 3D Clay Pill.
 * Kontras tinggi, sinkron audio real-time, dengan sorotan kata kunci teknis.
 */
export const AlgrafikaWordCaption: React.FC<AlgrafikaWordCaptionProps> = ({
  words,
  highlights = [],
  accentHex = "#2563EB",
  compact = false,
  isDarkStage = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!words || words.length === 0) return null;

  const currentMs = (frame / fps) * 1000;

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

  const chunkFirstMs = visibleWords[0]?.startMs ?? 0;
  const chunkStartFrame = Math.floor((chunkFirstMs / 1000) * fps);
  const localChunkFrame = Math.max(0, frame - chunkStartFrame);

  const chunkPop = spring({
    frame: localChunkFrame,
    fps,
    config: { damping: 16, stiffness: 185 },
  });

  const containerScale = interpolate(chunkPop, [0, 1], [0.95, 1]);
  const containerY = interpolate(chunkPop, [0, 1], [8, 0]);
  const containerOpacity = interpolate(chunkPop, [0, 1], [0.45, 1]);

  const cleanToken = (str: string) =>
    str.toLowerCase().replace(/[.,!?:;"'()—_-]/g, "");

  const effectiveAccent = isDarkStage ? "#38BDF8" : accentHex;

  return (
    <div
      style={{
        flex: 1,
        width: "100%",
        minHeight: compact ? 168 : 178,
        borderRadius: 28,
        background: isDarkStage
          ? "linear-gradient(145deg, rgba(15, 23, 42, 0.94) 0%, rgba(11, 19, 43, 0.97) 100%)"
          : "linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)",
        border: `2.5px solid ${
          isDarkStage ? "rgba(56, 189, 248, 0.45)" : "rgba(255, 255, 255, 0.96)"
        }`,
        boxShadow: isDarkStage
          ? `0 8px 0 #020617, 0 22px 44px rgba(0, 0, 0, 0.55), inset 0 2px 6px rgba(255,255,255,0.08)`
          : `0 8px 0 ${effectiveAccent}33, 0 20px 42px rgba(15, 23, 42, 0.16), inset 0 2px 6px rgba(255,255,255,0.9)`,
        padding: compact ? "18px 20px" : "22px 28px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "18%",
          right: "18%",
          height: 4,
          borderRadius: 99,
          background: `linear-gradient(90deg, transparent, ${effectiveAccent}, transparent)`,
          opacity: 0.88,
        }}
      />

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px 13px",
          transform: `translateY(${containerY}px) scale(${containerScale})`,
          opacity: containerOpacity,
          width: "100%",
        }}
      >
        {visibleWords.map((w) => {
          const isCurrent = w.index === activeWordIdx;
          const isPast = w.index < activeWordIdx;

          const token = cleanToken(w.word);
          const isHighlight = highlights.some((h) => {
            const ch = cleanToken(h);
            return ch && token.includes(ch);
          });

          const wordStartFrame = Math.floor((w.startMs / 1000) * fps);
          const wordSpring = spring({
            frame: Math.max(0, frame - wordStartFrame),
            fps,
            config: { damping: 14, stiffness: 210 },
          });

          const wordScale = isCurrent
            ? interpolate(wordSpring, [0, 1], [0.92, 1.07])
            : 1;

          return (
            <span
              key={w.index}
              style={{
                display: "inline-block",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: compact ? 31 : 35,
                fontWeight: isCurrent || isHighlight ? 900 : 700,
                lineHeight: 1.25,
                padding: isCurrent ? "4px 13px" : "4px 6px",
                borderRadius: 14,
                backgroundColor: isCurrent
                  ? effectiveAccent
                  : isHighlight && isPast
                  ? `${effectiveAccent}1A`
                  : "transparent",
                color: isCurrent
                  ? isDarkStage
                    ? "#0F172A"
                    : "#FFFFFF"
                  : isHighlight
                  ? effectiveAccent
                  : isDarkStage
                  ? isPast
                    ? "#F8FAFC"
                    : "#94A3B8"
                  : isPast
                  ? "#0F172A"
                  : "#64748B",
                boxShadow: isCurrent
                  ? `0 4px 14px ${effectiveAccent}55`
                  : "none",
                transform: `scale(${wordScale})`,
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
