import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { SiakadWordTiming } from "../utils/siakadSecurityAudio";

interface SiakadWordCaptionProps {
  narration: string;
  highlightKeywords: string[];
  durationInFrames: number;
  accentHex: string;
  compact?: boolean;
  wordTimings?: SiakadWordTiming[];
}

const cleanToken = (word: string) =>
  word.toLowerCase().replace(/[.,!?:;"'()—_-]/g, "");

export const SiakadWordCaption: React.FC<SiakadWordCaptionProps> = ({
  narration,
  highlightKeywords,
  durationInFrames,
  accentHex,
  compact = false,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = narration.split(/\s+/).filter(Boolean);
  const keywords = highlightKeywords.map(cleanToken);

  let activeIdx = 0;
  if (wordTimings && wordTimings.length > 0) {
    const currentMs = (frame / fps) * 1000;
    const foundIdx = wordTimings.findIndex(
      (wt) => currentMs >= wt.startMs && currentMs <= wt.endMs
    );
    if (foundIdx >= 0) {
      activeIdx = foundIdx;
    } else if (currentMs > wordTimings[wordTimings.length - 1].endMs) {
      activeIdx = wordTimings.length - 1;
    } else {
      let lastStarted = 0;
      for (let i = 0; i < wordTimings.length; i++) {
        if (currentMs >= wordTimings[i].startMs) {
          lastStarted = i;
        } else {
          break;
        }
      }
      activeIdx = lastStarted;
    }
  } else {
    const safeDur = Math.max(1, durationInFrames - 20);
    const progress = Math.min(1, Math.max(0, frame / safeDur));
    activeIdx = Math.min(words.length - 1, Math.floor(progress * words.length));
  }

  const windowSize = compact ? 9 : 12;
  const pageIndex = Math.floor(activeIdx / windowSize);
  const start = pageIndex * windowSize;
  const visibleWords = words.slice(start, start + windowSize);

  return (
    <div
      style={{
        background:
          "linear-gradient(155deg, rgba(24, 10, 4, 0.94) 0%, rgba(11, 4, 1, 0.96) 100%)",
        border: `1.5px solid ${accentHex}55`,
        borderRadius: 20,
        padding: compact ? "16px 20px" : "20px 26px",
        boxShadow:
          "inset 0 1px 0 rgba(255,247,237,0.14), 0 14px 32px rgba(0,0,0,0.55)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: compact ? "6px 8px" : "8px 10px",
          lineHeight: 1.4,
          fontSize: compact ? 24 : 28,
          fontWeight: 700,
        }}
      >
        {visibleWords.map((word, idx) => {
          const globalIdx = start + idx;
          const isCurrent = globalIdx === activeIdx;
          const isSpoken = globalIdx <= activeIdx;
          const isKeyword = keywords.some((k) =>
            cleanToken(word).includes(k)
          );

          return (
            <span
              key={`${globalIdx}-${word}`}
              style={{
                color: isCurrent
                  ? "#0B0401"
                  : isKeyword
                  ? accentHex
                  : isSpoken
                  ? "#FFF7ED"
                  : "rgba(214, 195, 179, 0.55)",
                background: isCurrent ? accentHex : "transparent",
                padding: isCurrent ? "1px 8px" : "1px 2px",
                borderRadius: 8,
                transition: "none",
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
