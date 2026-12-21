import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../../constants/theme";

interface SceneBadgeProps {
  badgeText: string;
}

export const SceneBadge: React.FC<SceneBadgeProps> = ({ badgeText }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const scale = entrance;
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [-20, 0]);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 24px",
        borderRadius: "9999px",
        background: "rgba(15, 23, 42, 0.75)",
        border: `1.5px solid ${THEME.colors.gold}`,
        boxShadow: `0 0 20px rgba(245, 158, 11, 0.25), inset 0 0 12px rgba(245, 158, 11, 0.1)`,
        backdropFilter: "blur(8px)",
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity,
      }}
    >
      {/* Pulsing Gold Status Dot */}
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: THEME.colors.goldLight,
          boxShadow: `0 0 10px ${THEME.colors.goldLight}`,
          display: "inline-block",
        }}
      />
      <span
        style={{
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: THEME.colors.goldLight,
        }}
      >
        {badgeText}
      </span>
    </div>
  );
};
