import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { THEME } from "../../constants/theme";

export const BackgroundGradient: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle breathing/pulsing for background ambient glows
  const pulseGold = interpolate(Math.sin(frame * 0.04), [-1, 1], [0.12, 0.22]);
  const pulseBlue = interpolate(Math.cos(frame * 0.03), [-1, 1], [0.15, 0.25]);

  return (
    <AbsoluteFill
      style={{
        background: THEME.gradients.background,
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {/* Ambient Radial Glow - Top Right (Gold) */}
      <div
        style={{
          position: "absolute",
          top: -150,
          right: -150,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(245, 158, 11, ${pulseGold}) 0%, transparent 70%)`,
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      {/* Ambient Radial Glow - Center Left (Royal Blue) */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: -200,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(29, 78, 216, ${pulseBlue}) 0%, transparent 70%)`,
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      {/* Ambient Radial Glow - Bottom (Gold / Blue Mix) */}
      <div
        style={{
          position: "absolute",
          bottom: -200,
          left: "20%",
          width: 800,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(245, 158, 11, ${pulseGold * 0.7}) 0%, rgba(29, 78, 216, 0.1) 50%, transparent 80%)`,
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle Digital Grid Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          opacity: 0.6,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
