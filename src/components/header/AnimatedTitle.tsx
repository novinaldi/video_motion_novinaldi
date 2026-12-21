import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../../constants/theme";

interface AnimatedTitleProps {
  title: string;
  subtitle: string;
}

export const AnimatedTitle: React.FC<AnimatedTitleProps> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring with slight delay after badge
  const titleSpring = spring({
    frame: frame - 6,
    fps,
    config: { damping: 13, stiffness: 120 },
  });

  const subtitleSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const titleTranslateY = interpolate(titleSpring, [0, 1], [30, 0]);
  const titleOpacity = interpolate(titleSpring, [0, 1], [0, 1]);

  const subtitleTranslateY = interpolate(subtitleSpring, [0, 1], [20, 0]);
  const subtitleOpacity = interpolate(subtitleSpring, [0, 1], [0, 1]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        maxWidth: 960,
        margin: "14px auto 0",
        padding: "0 20px",
      }}
    >
      {/* Feature Title */}
      <h1
        style={{
          margin: 0,
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 44,
          fontWeight: 800,
          lineHeight: 1.25,
          color: THEME.colors.white,
          textShadow: "0 4px 20px rgba(0, 0, 0, 0.6)",
          transform: `translateY(${titleTranslateY}px)`,
          opacity: titleOpacity,
        }}
      >
        {title}
      </h1>

      {/* Subtitle / Context */}
      <p
        style={{
          margin: "8px 0 0",
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 22,
          fontWeight: 500,
          color: THEME.colors.textMuted,
          transform: `translateY(${subtitleTranslateY}px)`,
          opacity: subtitleOpacity,
        }}
      >
        {subtitle}
      </p>
    </div>
  );
};
