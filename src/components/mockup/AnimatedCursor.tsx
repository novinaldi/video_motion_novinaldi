import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { THEME } from "../../constants/theme";

export type CursorKeyframe = {
  frame: number;
  x: number; // 0..100%
  y: number; // 0..100%
  click?: boolean;
};

export const AnimatedCursor: React.FC<{
  keyframes: CursorKeyframe[];
  color?: string;
}> = ({ keyframes, color = THEME.colors.goldLight }) => {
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

  // Cek apakah ada aksi klik aktif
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
        transform: `translate(-4px, -2px) scale(${cursorScale})`,
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      {/* Click ripple circle */}
      {activeClick && (
        <div
          style={{
            position: "absolute",
            left: -20,
            top: -20,
            width: 52,
            height: 52,
            borderRadius: "50%",
            border: `3px solid ${color}`,
            backgroundColor: `${color}33`,
            transform: `scale(${0.4 + clickProgress * 1.6})`,
            opacity: 1 - clickProgress,
          }}
        />
      )}

      {/* Modern Pointer Arrow SVG */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 36 36"
        fill="none"
        style={{ filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.6))" }}
      >
        <path
          d="M6 4L28 15.5L17.5 18.8L13.5 29.5L6 4Z"
          fill={color}
          stroke="#0F172A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
