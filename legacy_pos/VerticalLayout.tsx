import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const VerticalLayout: React.FC<{
  top: React.ReactNode;
  middle: React.ReactNode;
  durationInFrames: number;
}> = ({ top, middle, durationInFrames }) => {
  const frame = useCurrentFrame();

  const enterOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const enterY = interpolate(frame, [0, 14], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(enterOpacity, exitOpacity),
        transform: `translateY(${enterY}px)`,
      }}
    >
      {/* Zona Atas 25% (0 - 480px) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 480,
          padding: "52px 56px 16px 56px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {top}
      </div>

      {/* Zona Tengah 50% (480 - 1440px) */}
      <div
        style={{
          position: "absolute",
          top: 480,
          left: 0,
          width: 1080,
          height: 960,
          padding: "12px 48px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {middle}
      </div>
      {/* Zona Bawah 25% (1440 - 1920px) diisi oleh SubtitleCard global */}
    </AbsoluteFill>
  );
};
