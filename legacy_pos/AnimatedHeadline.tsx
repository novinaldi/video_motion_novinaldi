import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../constants/theme";

export const AnimatedHeadline: React.FC<{
  text: string;
  highlightWords?: string[];
  delay?: number;
  size?: number;
}> = ({ text, highlightWords = [], delay = 4, size = 54 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: 14,
        rowGap: 4,
        marginTop: 18,
        marginBottom: 18,
        lineHeight: 1.18,
        maxWidth: 960,
        textAlign: "center",
      }}
    >
      {words.map((w, idx) => {
        const p = spring({
          frame: frame - (delay + idx * 3),
          fps,
          config: { damping: 14, stiffness: 170 },
        });
        const isHighlighted = highlightWords.some((hw) =>
          w.toLowerCase().includes(hw.toLowerCase())
        );
        return (
          <span
            key={idx}
            style={{
              display: "inline-block",
              transform: `translateY(${(1 - p) * 24}px) scale(${0.85 + 0.15 * p})`,
              opacity: p,
              fontSize: size,
              fontWeight: 800,
              color: isHighlighted ? COLORS.primary : COLORS.textMain,
              letterSpacing: "-0.02em",
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};
