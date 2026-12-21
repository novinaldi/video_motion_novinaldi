import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants/theme";

export type CursorKeyframe = {
  frame: number;
  x: number; // 0..100%
  y: number; // 0..100%
  click?: boolean;
};

export const AnimatedCursor: React.FC<{
  keyframes: CursorKeyframe[];
}> = ({ keyframes }) => {
  const frame = useCurrentFrame();
  if (keyframes.length === 0) return null;

  const first = keyframes[0];
  const last = keyframes[keyframes.length - 1];
  if (frame < first.frame || frame > last.frame + 25) return null;

  let x = first.x;
  let y = first.y;

  for (let i = 0; i < keyframes.length - 1; i++) {
    const k0 = keyframes[i];
    const k1 = keyframes[i + 1];
    if (frame >= k0.frame && frame <= k1.frame) {
      const easing = Easing.inOut(Easing.cubic);
      x = interpolate(frame, [k0.frame, k1.frame], [k0.x, k1.x], {
        easing,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      y = interpolate(frame, [k0.frame, k1.frame], [k0.y, k1.y], {
        easing,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      break;
    }
  }
  if (frame >= last.frame) {
    x = last.x;
    y = last.y;
  }

  // Check if a click occurred recently
  const activeClick = keyframes.find(
    (k) => k.click && frame >= k.frame && frame <= k.frame + 20
  );
  const clickProgress = activeClick
    ? interpolate(frame - activeClick.frame, [0, 20], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const cursorScale = activeClick
    ? interpolate(frame - activeClick.frame, [0, 5, 14], [1, 0.82, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-6px, -4px) scale(${cursorScale})`,
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      {/* Click ripple */}
      {activeClick && (
        <div
          style={{
            position: "absolute",
            left: -22,
            top: -22,
            width: 56,
            height: 56,
            borderRadius: "50%",
            border: `4px solid ${COLORS.primary}`,
            backgroundColor: "rgba(0, 132, 255, 0.20)",
            transform: `scale(${0.4 + clickProgress * 1.5})`,
            opacity: 1 - clickProgress,
          }}
        />
      )}

      {/* Bright modern pointer arrow */}
      <svg width="44" height="44" viewBox="0 0 36 36" fill="none">
        <path
          d="M6 4L28 15.5L17.5 18.8L13.5 29.5L6 4Z"
          fill={COLORS.primary}
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
