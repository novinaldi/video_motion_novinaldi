import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface AlgrafikaClayCardProps {
  children: React.ReactNode;
  delayFrames?: number;
  background?: string;
  shadeColor?: string;
  borderColor?: string;
  borderRadius?: number;
  extrusionDepth?: number;
  padding?: string;
  translateZ?: number;
  rotateX?: number;
  rotateY?: number;
  sheen?: boolean;
  style?: React.CSSProperties;
}

/**
 * Kartu 3D bergaya Algrafika Modern Glass-Clay:
 * - Ketebalan ekstrusi 3D nyata + specular highlight lembut.
 * - Opsional efek light sheen diagonal 60fps untuk kartu sorotan/CTA.
 */
export const AlgrafikaClayCard: React.FC<AlgrafikaClayCardProps> = ({
  children,
  delayFrames = 0,
  background = "#FFFDF9",
  shadeColor = "#CBD5E1",
  borderColor = "rgba(255, 255, 255, 0.94)",
  borderRadius = 26,
  extrusionDepth = 8,
  padding = "18px 20px",
  translateZ = 0,
  rotateX = 0,
  rotateY = 0,
  sheen = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 16, stiffness: 132 },
  });

  const translateY = interpolate(enter, [0, 1], [26, 0]);
  const scale = interpolate(enter, [0, 1], [0.92, 1]);
  const sheenPos = interpolate((frame % 180) / 180, [0, 1], [-140, 240]);

  return (
    <div
      style={{
        position: "relative",
        borderRadius,
        background,
        border: `2px solid ${borderColor}`,
        padding,
        boxShadow: `0 ${extrusionDepth}px 0 ${shadeColor}, 0 ${
          extrusionDepth + 16
        }px 34px rgba(15, 23, 42, 0.16), inset 0 2px 6px rgba(255, 255, 255, 0.78)`,
        transform: `translateZ(${translateZ}px) translateY(${translateY}px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        opacity: enter,
        transformStyle: "preserve-3d",
        overflow: sheen ? "hidden" : undefined,
        ...style,
      }}
    >
      {sheen && (
        <div
          style={{
            position: "absolute",
            top: -40,
            bottom: -40,
            left: `${sheenPos}%`,
            width: 110,
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.42), transparent)",
            transform: "skewX(-22deg)",
            pointerEvents: "none",
            zIndex: 4,
          }}
        />
      )}
      {children}
    </div>
  );
};
