import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { THEME } from "../../constants/theme";

export interface HighlightBoxProps {
  /** Koordinat persentase (0..100%) relatif terhadap gambar */
  x: number;
  y: number;
  w: number;
  h: number;
  from: number;
  to: number;
  color?: string;
  label?: string;
  rounded?: number;
}

export const HighlightBox: React.FC<HighlightBoxProps> = ({
  x,
  y,
  w,
  h,
  from,
  to,
  color = THEME.colors.goldLight,
  label,
  rounded = 14,
}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > to) return null;

  const fadeIn = interpolate(frame, [from, from + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [to - 10, to], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);

  // Subtle pulsing scale
  const pulse = 1 + Math.sin((frame - from) / 4) * 0.015;

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: `${w}%`,
        height: `${h}%`,
        borderRadius: rounded,
        border: `3px solid ${color}`,
        boxShadow: `0 0 0 4px ${color}33, 0 8px 30px ${color}4D`,
        backgroundColor: `${color}14`,
        opacity,
        transform: `scale(${pulse})`,
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      {label && (
        <div
          style={{
            position: "absolute",
            top: -34,
            left: 8,
            backgroundColor: color,
            color: "#0F172A",
            fontFamily: "'Inter', sans-serif",
            fontSize: 15,
            fontWeight: 800,
            padding: "4px 14px",
            borderRadius: 999,
            whiteSpace: "nowrap",
            boxShadow: `0 6px 16px ${color}66`,
            letterSpacing: "0.02em",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
