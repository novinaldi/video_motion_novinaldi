import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SIAKAD_SECURITY_CONFIG } from "../constants/siakadSecurityConfig";

interface PaperCutCard3DProps {
  children: React.ReactNode;
  delayFrames?: number;
  tiltDirection?: "left" | "right" | "none";
  accentHex?: string;
  style?: React.CSSProperties;
}

/**
 * Kartu & Frame Diorama 3D Papercut:
 * Menggunakan lapisan kertas bertumpuk, highlight tepi atas, dan ekstrusi bayangan
 * agar terasa seperti potongan kertas craft 3D fisik yang melayang.
 */
export const PaperCutCard3D: React.FC<PaperCutCard3DProps> = ({
  children,
  delayFrames = 6,
  tiltDirection = "none",
  accentHex = SIAKAD_SECURITY_CONFIG.colors.goldBright,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const translateY = interpolate(enter, [0, 1], [36, 0]);
  const scale = interpolate(enter, [0, 1], [0.92, 1]);
  const floatY = Math.sin(frame * 0.04 + delayFrames) * 4;
  const baseTiltY =
    tiltDirection === "left" ? 4.5 : tiltDirection === "right" ? -4.5 : 0;
  const dynamicTiltY = baseTiltY + Math.sin(frame * 0.025) * 1.4;

  return (
    <div
      style={{
        position: "relative",
        transformStyle: "preserve-3d",
        transform: `translateY(${translateY + floatY}px) scale(${scale}) rotateY(${dynamicTiltY}deg)`,
        opacity: enter,
        ...style,
      }}
    >
      {/* Lapisan Kertas Belakang (Kraft Shadow Offset) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: "translate(8px, 10px) translateZ(-12px)",
          borderRadius: 22,
          background: "rgba(234, 88, 12, 0.25)",
          border: `1px solid ${accentHex}44`,
          pointerEvents: "none",
        }}
      />

      {/* Lapisan Kertas Utama */}
      <div
        style={{
          position: "relative",
          borderRadius: 22,
          background:
            "linear-gradient(155deg, rgba(35, 16, 6, 0.94) 0%, rgba(16, 7, 2, 0.96) 100%)",
          border: `1.5px solid ${accentHex}55`,
          boxShadow: `inset 0 1.5px 0 rgba(255, 247, 237, 0.16), 0 18px 42px rgba(0, 0, 0, 0.55), 0 8px 0 #140702`,
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
};
