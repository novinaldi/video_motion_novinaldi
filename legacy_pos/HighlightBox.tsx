import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants/theme";

export const HighlightBox: React.FC<{
  /** Percentage coordinates (0..100) relative to viewport */
  x: number;
  y: number;
  w: number;
  h: number;
  from: number;
  to: number;
  color?: string;
  label?: string;
  rounded?: number;
}> = ({
  x,
  y,
  w,
  h,
  from,
  to,
  color = COLORS.primary,
  label,
  rounded = 18,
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
  const pulse = 1 + Math.sin((frame - from) / 4) * 0.018;

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: `${w}%`,
        height: `${h}%`,
        borderRadius: rounded,
        border: `3.5px solid ${color}`,
        boxShadow: `0 0 0 6px ${color}26, 0 12px 30px ${color}33`,
        backgroundColor: `${color}0D`,
        opacity,
        transform: `scale(${pulse})`,
        pointerEvents: "none",
      }}
    >
      {label && (
        <div
          style={{
            position: "absolute",
            top: -36,
            left: 10,
            backgroundColor: color,
            color: "#FFFFFF",
            fontSize: 16,
            fontWeight: 800,
            padding: "4px 14px",
            borderRadius: 999,
            whiteSpace: "nowrap",
            boxShadow: `0 6px 16px ${color}55`,
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
