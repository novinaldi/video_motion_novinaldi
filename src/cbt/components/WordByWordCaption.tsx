import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../../constants/theme";

export interface WordTiming {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
}

interface WordByWordCaptionProps {
  words: WordTiming[];
  highlights?: string[];
  accentColor?: string;
}

const CHUNK_SIZE = 3; // Tampilkan maksimal 3 kata aktif per momen (bukan teks keseluruhan)

export const WordByWordCaption: React.FC<WordByWordCaptionProps> = ({
  words,
  highlights = [],
  accentColor = THEME.colors.goldLight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!words || words.length === 0) return null;

  const currentMs = (frame / fps) * 1000;

  // Cari indeks kata yang sedang aktif diucapkan saat frame ini
  let activeWordIdx = words.findIndex(
    (w) => currentMs >= w.startMs && currentMs <= w.endMs
  );

  if (activeWordIdx === -1) {
    if (currentMs < words[0].startMs) {
      activeWordIdx = 0;
    } else {
      // Cari kata terakhir yang sudah terlewati
      for (let i = words.length - 1; i >= 0; i--) {
        if (currentMs >= words[i].startMs) {
          activeWordIdx = i;
          break;
        }
      }
      if (activeWordIdx === -1) activeWordIdx = words.length - 1;
    }
  }

  // Ambil hanya chunk kecil berisi max 3 kata di sekitar kata aktif
  const chunkIndex = Math.floor(activeWordIdx / CHUNK_SIZE);
  const chunkStart = chunkIndex * CHUNK_SIZE;
  const visibleWords = words.slice(chunkStart, chunkStart + CHUNK_SIZE);

  // Animasi masuk setiap pergantian kelompok 3 kata
  const chunkFirstMs = visibleWords[0]?.startMs ?? 0;
  const chunkStartFrame = Math.floor((chunkFirstMs / 1000) * fps);
  const localChunkFrame = Math.max(0, frame - chunkStartFrame);

  const chunkPop = spring({
    frame: localChunkFrame,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const containerScale = interpolate(chunkPop, [0, 1], [0.92, 1]);
  const containerOpacity = interpolate(chunkPop, [0, 1], [0.4, 1]);

  const cleanToken = (str: string) =>
    str.toLowerCase().replace(/[.,!?:;"'()-]/g, "");

  return (
    <div
      style={{
        flex: 1,
        minHeight: 168,
        borderRadius: 24,
        background:
          "linear-gradient(135deg, rgba(15, 23, 42, 0.92) 0%, rgba(11, 19, 43, 0.90) 100%)",
        border: `1.5px solid ${accentColor}55`,
        boxShadow: `0 18px 42px rgba(0, 0, 0, 0.75), 0 0 24px ${accentColor}22`,
        backdropFilter: "blur(16px)",
        padding: "16px 24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top Indicator Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 10,
          paddingBottom: 6,
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              background: accentColor,
              boxShadow: `0 0 10px ${accentColor}`,
            }}
          />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.10em",
              color: "#94A3B8",
              textTransform: "uppercase",
            }}
          >
            NARASI LANGSUNG • KATA AKTIF
          </span>
        </div>

        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            fontWeight: 700,
            color: accentColor,
          }}
        >
          {activeWordIdx + 1}/{words.length}
        </span>
      </div>

      {/* Baris Kinetic Word-by-Word (Hanya 1-3 kata tampil sekaligus) */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px 16px",
          minHeight: 82,
          transform: `scale(${containerScale})`,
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
            config: { damping: 12, stiffness: 220 },
          });

          const scale = isCurrent
            ? interpolate(wordPop, [0, 1], [1.0, 1.12])
            : 1;

          const textColor = isCurrent
            ? isKeyword
              ? accentColor
              : "#FFFFFF"
            : isPassed
            ? "#CBD5E1"
            : "#64748B";

          return (
            <span
              key={w.index}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: isCurrent ? 38 : 34,
                fontWeight: isCurrent ? 900 : 700,
                lineHeight: 1.2,
                color: textColor,
                transform: `scale(${scale})`,
                padding: isCurrent ? "4px 14px" : "4px 6px",
                borderRadius: 12,
                background: isCurrent
                  ? isKeyword
                    ? `${accentColor}26`
                    : "rgba(56, 189, 248, 0.22)"
                  : "transparent",
                border: isCurrent
                  ? `1.5px solid ${isKeyword ? accentColor : "#38BDF8"}`
                  : "1.5px solid transparent",
                textShadow: isCurrent
                  ? `0 0 18px ${isKeyword ? accentColor : "#38BDF8"}88`
                  : "none",
                transition: "color 0.1s ease",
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
