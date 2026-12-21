import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Modul11WordTiming } from "../utils/modul11Audio";
import { MODUL11_CONFIG } from "../constants/modul11Config";

interface DynamicCaptionProps {
  words: Modul11WordTiming[];
  highlights?: string[];
  accentHex?: string;
}

const CHUNK_SIZE = 4; // Hanya tampilkan maksimal 4 kata aktif sekaligus agar layar bersih

export const DynamicCaption: React.FC<DynamicCaptionProps> = ({
  words,
  highlights = [],
  accentHex = MODUL11_CONFIG.colors.royalBlue,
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
    config: { damping: 14, stiffness: 200 },
  });

  const containerScale = interpolate(chunkPop, [0, 1], [0.94, 1]);
  const containerY = interpolate(chunkPop, [0, 1], [12, 0]);
  const containerOpacity = interpolate(chunkPop, [0, 1], [0.5, 1]);

  const cleanToken = (str: string) =>
    str.toLowerCase().replace(/[.,!?:;"'()-]/g, "");

  return (
    <div
      style={{
        width: "100%",
        borderRadius: 28,
        background: "rgba(255, 255, 255, 0.94)",
        border: `1.5px solid ${accentHex}38`,
        boxShadow: `0 22px 50px rgba(15, 23, 42, 0.10), 0 8px 24px ${accentHex}1F, inset 0 1px 0 rgba(255,255,255,0.9)`,
        backdropFilter: "blur(18px)",
        padding: "16px 26px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      {/* Baris status kecil (tanpa kata "Scene") */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 6,
          borderBottom: "1px solid rgba(15, 23, 42, 0.06)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Equalizer gelombang suara animasi */}
          <div style={{ display: "flex", alignItems: "center", gap: 3, height: 18 }}>
            {[0, 1, 2, 3].map((bar) => {
              const barH =
                6 + Math.abs(Math.sin((frame + bar * 6) / 5.5)) * 11;
              return (
                <div
                  key={bar}
                  style={{
                    width: 4,
                    height: barH,
                    borderRadius: 3,
                    background: accentHex,
                  }}
                />
              );
            })}
          </div>
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: MODUL11_CONFIG.colors.textMuted,
              textTransform: "uppercase",
            }}
          >
            NARASI PENJELASAN
          </span>
        </div>

        {/* Mini progress pill */}
        <div
          style={{
            width: 84,
            height: 6,
            borderRadius: 99,
            background: "rgba(15, 23, 42, 0.08)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${((activeWordIdx + 1) / words.length) * 100}%`,
              height: "100%",
              borderRadius: 99,
              background: accentHex,
            }}
          />
        </div>
      </div>

      {/* Baris Kinetic Word-by-Word (maks 4 kata per tampilan) */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px 12px",
          minHeight: 74,
          transform: `translateY(${containerY}px) scale(${containerScale})`,
          opacity: containerOpacity,
        }}
      >
        {visibleWords.map((w) => {
          const isCurrent = w.index === activeWordIdx;
          const isPassed = w.index < activeWordIdx;
          const isKeyword = highlights.some(
            (h) => cleanToken(h) === cleanToken(w.word)
          );

          const wordStartFrame = Math.floor((w.startMs / 1000) * fps);
          const wordPop = spring({
            frame: Math.max(0, frame - wordStartFrame),
            fps,
            config: { damping: 12, stiffness: 240 },
          });

          const wordScale = isCurrent
            ? interpolate(wordPop, [0, 1], [1.0, 1.09])
            : 1;

          const bgColor = isCurrent
            ? isKeyword
              ? accentHex
              : `${accentHex}1A`
            : "transparent";

          const textColor = isCurrent
            ? isKeyword
              ? "#FFFFFF"
              : accentHex
            : isPassed
            ? MODUL11_CONFIG.colors.textPrimary
            : MODUL11_CONFIG.colors.textMuted;

          return (
            <span
              key={w.index}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: isCurrent ? 37 : 33,
                fontWeight: isCurrent ? 800 : 700,
                lineHeight: 1.2,
                color: textColor,
                backgroundColor: bgColor,
                border: isCurrent
                  ? `1.5px solid ${accentHex}${isKeyword ? "" : "55"}`
                  : "1.5px solid transparent",
                padding: isCurrent ? "6px 16px" : "6px 6px",
                borderRadius: 14,
                boxShadow:
                  isCurrent && isKeyword
                    ? `0 10px 24px ${accentHex}45`
                    : "none",
                transform: `scale(${wordScale})`,
                display: "inline-block",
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
