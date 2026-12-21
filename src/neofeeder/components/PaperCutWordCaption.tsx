import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { NeoFeederWordTiming } from "../constants/neofeederData";
import { NEOFEEDER_CONFIG } from "../constants/neofeederConfig";

interface PaperCutWordCaptionProps {
  words: NeoFeederWordTiming[];
  highlights?: string[];
  accentHex?: string;
  compact?: boolean;
}

const CHUNK_SIZE = 4;

/**
 * Subtitle kinetik bergaya kartu kertas craft bertumpuk (Paper Cut)
 * dengan selotip kertas di sudut dan sorotan kata demi kata.
 */
export const PaperCutWordCaption: React.FC<PaperCutWordCaptionProps> = ({
  words,
  highlights = [],
  accentHex = NEOFEEDER_CONFIG.paperPalette.tealDeep,
  compact = false,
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
    config: { damping: 14, stiffness: 190 },
  });

  const containerScale = interpolate(chunkPop, [0, 1], [0.95, 1]);
  const containerY = interpolate(chunkPop, [0, 1], [8, 0]);
  const containerOpacity = interpolate(chunkPop, [0, 1], [0.4, 1]);

  const cleanToken = (str: string) =>
    str.toLowerCase().replace(/[.,!?:;"'()—-]/g, "");

  return (
    <div
      style={{
        flex: 1,
        width: "100%",
        position: "relative",
        minHeight: compact ? 172 : 184,
      }}
    >
      {/* Back stacked craft paper sheet for 3D depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: "translate(8px, 10px) rotate(1.1deg)",
          borderRadius: 26,
          background: "#DFCFAF",
          boxShadow: "0 16px 32px rgba(15, 23, 42, 0.25)",
        }}
      />

      {/* Main Ivory Paper Card */}
      <div
        style={{
          position: "relative",
          width: "100%",
          minHeight: compact ? 172 : 184,
          borderRadius: 26,
          background: "linear-gradient(160deg, #FFFDF8 0%, #F7EFE0 100%)",
          border: `2.5px solid ${accentHex}40`,
          boxShadow:
            "0 8px 0 rgba(203, 185, 152, 0.9), 0 20px 38px rgba(15, 23, 42, 0.28), inset 0 2px 0 rgba(255,255,255,0.95)",
          padding: compact ? "22px 22px" : "24px 30px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* Decorative top paper-tape strip */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "24%",
            right: "24%",
            height: 6,
            borderRadius: "0 0 8px 8px",
            background: accentHex,
            opacity: 0.85,
          }}
        />

        {/* Word-by-word kinetic row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px 12px",
            transform: `translateY(${containerY}px) scale(${containerScale})`,
            opacity: containerOpacity,
            width: "100%",
          }}
        >
          {visibleWords.map((w) => {
            const hasAppeared =
              w.index <= activeWordIdx || w.index === chunkStart;
            if (!hasAppeared) return null;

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
              config: { damping: 12, stiffness: 230 },
            });

            const wordScale = isCurrent
              ? interpolate(wordPop, [0, 1], [0.86, 1.07])
              : 1;
            const wordOpacity = interpolate(wordPop, [0, 1], [0, 1]);

            const textColor = isCurrent
              ? isKeyword
                ? "#FFFFFF"
                : "#0F172A"
              : "#334155";

            const bgColor = isCurrent
              ? isKeyword
                ? accentHex
                : `${accentHex}22`
              : "transparent";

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
                    ? 40
                    : 34,
                  fontWeight: isCurrent ? 900 : 700,
                  lineHeight: 1.22,
                  letterSpacing: "-0.015em",
                  color: textColor,
                  backgroundColor: bgColor,
                  border: isCurrent
                    ? `2px solid ${accentHex}`
                    : "2px solid transparent",
                  padding: isCurrent ? "5px 15px" : "5px 6px",
                  borderRadius: 14,
                  boxShadow: isCurrent
                    ? isKeyword
                      ? `0 6px 0 rgba(15, 23, 42, 0.2), 0 12px 22px ${accentHex}44`
                      : `0 4px 12px ${accentHex}24`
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

        {/* Bottom Reading Progress Ribbon */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 6,
            background: "rgba(30, 41, 59, 0.08)",
          }}
        >
          <div
            style={{
              width: `${((activeWordIdx + 1) / words.length) * 100}%`,
              height: "100%",
              background: accentHex,
              borderRadius: "0 4px 4px 0",
            }}
          />
        </div>
      </div>
    </div>
  );
};
