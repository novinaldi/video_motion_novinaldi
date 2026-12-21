import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../../constants/theme";

export const AnimatedHeadline: React.FC<{
  text: string;
  highlightWords?: string[];
  delay?: number;
  size?: number;
}> = ({ text, highlightWords = [], delay = 4, size = 46 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: 12,
        rowGap: 4,
        marginTop: 14,
        marginBottom: 8,
        lineHeight: 1.22,
        maxWidth: 960,
        textAlign: "center",
      }}
    >
      {words.map((w, idx) => {
        const p = spring({
          frame: frame - (delay + idx * 2.5),
          fps,
          config: { damping: 14, stiffness: 160 },
        });
        const isHighlighted = highlightWords.some((hw) =>
          w.toLowerCase().includes(hw.toLowerCase())
        );

        return (
          <span
            key={idx}
            style={{
              display: "inline-block",
              transform: `translateY(${(1 - p) * 20}px) scale(${0.88 + 0.12 * p})`,
              opacity: p,
              fontSize: size,
              fontWeight: 800,
              fontFamily: "'Inter', system-ui, sans-serif",
              color: isHighlighted ? THEME.colors.goldLight : THEME.colors.white,
              textShadow: isHighlighted
                ? "0 0 20px rgba(245, 158, 11, 0.5)"
                : "0 4px 16px rgba(0, 0, 0, 0.6)",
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
