import React from "react";
import { Img, interpolate, useCurrentFrame } from "remotion";

interface PanningScreenshotProps {
  imageSrc: string;
  durationInFrames: number;
  viewportWidth: number;
  viewportHeight: number;
}

export const PanningScreenshot: React.FC<PanningScreenshotProps> = ({
  imageSrc,
  durationInFrames,
  viewportWidth,
  viewportHeight,
}) => {
  const frame = useCurrentFrame();

  // Desktop screenshot aspect ratio is landscape (typically 16:9 or ~1920x1080)
  // To show rich details in the 9:16 vertical mockup container:
  // We scale the image height to fill the container height with extra padding,
  // making it wide, and pan smoothly from left to right.
  const imageDisplayHeight = viewportHeight * 1.08;
  // Estimate rendered width for 16:9 landscape
  const estimatedImageWidth = imageDisplayHeight * (16 / 9); // ~1500-1600px
  const maxPanX = Math.max(0, estimatedImageWidth - viewportWidth);

  // Smooth horizontal pan from left to right using ease-like progression
  const panX = interpolate(frame, [0, durationInFrames], [0, -maxPanX], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Slow subtle cinematic zoom-in
  const scale = interpolate(frame, [0, durationInFrames], [1.01, 1.08], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  return (
    <div
      style={{
        width: viewportWidth,
        height: viewportHeight,
        overflow: "hidden",
        position: "relative",
        background: "#0F172A",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: imageDisplayHeight,
          transform: `translateX(${panX}px) scale(${scale})`,
          transformOrigin: "center center",
          display: "flex",
          alignItems: "center",
          willChange: "transform",
        }}
      >
        <Img
          src={imageSrc}
          style={{
            height: "100%",
            width: "auto",
            display: "block",
            objectFit: "cover",
            imageRendering: "auto",
          }}
        />
      </div>

      {/* Subtle bottom gradient shadow inside viewport for depth */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          background: "linear-gradient(to top, rgba(15, 23, 42, 0.4), transparent)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
