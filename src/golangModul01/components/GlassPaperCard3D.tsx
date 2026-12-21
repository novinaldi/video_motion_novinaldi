import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GoPhasePalette, withAlpha } from "../constants/golangConfig";

interface GlassPaperCard3DProps {
  children: React.ReactNode;
  palette: GoPhasePalette;
  delayFrames?: number;
  darkGlass?: boolean;
  borderRadius?: number;
  padding?: string;
  extrusionDepth?: number;
  tiltX?: number;
  tiltY?: number;
  translateZ?: number;
  sheen?: boolean;
  accentTopBar?: boolean;
  style?: React.CSSProperties;
}

/**
 * Kartu 3D Hybrid Paper-Cut + Frosted Glass:
 * - Lapisan belakang berupa lembar kertas craft (kraftShadow) miring pada kedalaman Z negatif.
 * - Lapisan depan berupa panel kaca frosted (backdropFilter blur + specular rim + ekstrusi 3D).
 * - Kilau cahaya kaca (sheen) bergerak sangat lembut tanpa kedip.
 */
export const GlassPaperCard3D: React.FC<GlassPaperCard3DProps> = ({
  children,
  palette,
  delayFrames = 0,
  darkGlass = false,
  borderRadius = 26,
  padding = "22px 26px",
  extrusionDepth = 8,
  tiltX = 0,
  tiltY = 0,
  translateZ = 0,
  sheen = true,
  accentTopBar = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 20, stiffness: 120 },
  });

  const enterY = interpolate(enter, [0, 1], [24, 0]);
  const enterScale = interpolate(enter, [0, 1], [0.95, 1]);
  const sheenPos = interpolate((frame % 240) / 240, [0, 1], [-120, 220]);

  const frontBg = darkGlass
    ? "linear-gradient(156deg, rgba(20, 33, 47, 0.92) 0%, rgba(12, 21, 32, 0.96) 100%)"
    : `linear-gradient(152deg, rgba(255, 255, 255, 0.88) 0%, ${palette.glassBg} 100%)`;

  const frontBorder = darkGlass
    ? "rgba(148, 184, 200, 0.28)"
    : palette.glassBorder;

  const extrusionColor = darkGlass ? "#0B1520" : palette.kraftShadow;

  return (
    <div
      style={{
        position: "relative",
        transformStyle: "preserve-3d",
        transform: `translateZ(${translateZ}px) translateY(${enterY}px) scale(${enterScale}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        opacity: enter,
        ...style,
      }}
    >
      {/* Back Layered Craft Paper Sheet (Paper-Cut Depth) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius,
          background: darkGlass
            ? withAlpha(palette.accent, 0.24)
            : palette.kraftShadow,
          border: `1px solid ${withAlpha(palette.accent, 0.22)}`,
          transform: "translate(9px, 11px) translateZ(-16px) rotate(0.75deg)",
          boxShadow: "0 18px 36px rgba(15, 23, 42, 0.14)",
          pointerEvents: "none",
        }}
      />

      {/* Mid Translucent Paper Accent Lip */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius,
          background: withAlpha(palette.accent, darkGlass ? 0.14 : 0.10),
          transform: "translate(-4px, 5px) translateZ(-8px) rotate(-0.45deg)",
          pointerEvents: "none",
        }}
      />

      {/* Foreground 3D Frosted Glass Card */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius,
          background: frontBg,
          backdropFilter: "blur(16px) saturate(135%)",
          WebkitBackdropFilter: "blur(16px) saturate(135%)",
          border: `1.8px solid ${frontBorder}`,
          boxShadow: darkGlass
            ? `0 ${extrusionDepth}px 0 ${extrusionColor}, 0 ${extrusionDepth + 18}px 42px rgba(15, 23, 42, 0.34), inset 0 1.5px 0 rgba(255,255,255,0.22)`
            : `0 ${extrusionDepth}px 0 ${extrusionColor}, 0 ${extrusionDepth + 18}px 38px rgba(15, 23, 42, 0.14), inset 0 2px 3px rgba(255,255,255,0.95)`,
          padding,
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {accentTopBar && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "18%",
              right: "18%",
              height: 5,
              borderRadius: "0 0 8px 8px",
              background: palette.accent,
              opacity: 0.9,
              zIndex: 3,
            }}
          />
        )}

        {sheen && (
          <div
            style={{
              position: "absolute",
              top: -40,
              bottom: -40,
              left: `${sheenPos}%`,
              width: 120,
              background: darkGlass
                ? "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)"
                : "linear-gradient(90deg, transparent, rgba(255,255,255,0.42), transparent)",
              transform: "skewX(-20deg)",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />
        )}

        <div style={{ position: "relative", zIndex: 4, width: "100%", height: "100%" }}>
          {children}
        </div>
      </div>
    </div>
  );
};
