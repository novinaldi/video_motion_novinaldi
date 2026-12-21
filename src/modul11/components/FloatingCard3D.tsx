import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MODUL11_CONFIG } from "../constants/modul11Config";

interface FloatingCard3DProps {
  children: React.ReactNode;
  delayFrames?: number;
  tiltX?: number;
  tiltY?: number;
  floatSpeed?: number;
  accentColor?: string;
  padding?: string;
  borderRadius?: number;
  style?: React.CSSProperties;
}

export const FloatingCard3D: React.FC<FloatingCard3DProps> = ({
  children,
  delayFrames = 0,
  tiltX = 3,
  tiltY = -4,
  floatSpeed = 0.04,
  accentColor = MODUL11_CONFIG.colors.royalBlue,
  padding = "24px 26px",
  borderRadius = 26,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delayFrames);
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const translateY = interpolate(enter, [0, 1], [48, 0]);
  const scale = interpolate(enter, [0, 1], [0.9, 1]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  // Subtle continuous 3D breathing float
  const rx = tiltX + Math.sin(frame * floatSpeed) * 1.4;
  const ry = tiltY + Math.cos(frame * floatSpeed * 0.85) * 1.8;

  return (
    <div
      style={{
        perspective: 1400,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      <div
        style={{
          transform: `translateY(${translateY}px) scale(${scale}) rotateX(${rx}deg) rotateY(${ry}deg)`,
          opacity,
          background: MODUL11_CONFIG.colors.cardBg,
          border: `1.5px solid ${accentColor}26`,
          borderBottom: `5px solid ${accentColor}30`,
          borderRadius,
          padding,
          boxShadow: `0 24px 54px rgba(15, 23, 42, 0.09), 0 10px 26px ${accentColor}16, inset 0 1px 0 rgba(255,255,255,1)`,
          backdropFilter: "blur(16px)",
          position: "relative",
        }}
      >
        {children}
      </div>
    </div>
  );
};
