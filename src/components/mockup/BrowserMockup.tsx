import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../../constants/theme";
import { PanningScreenshot } from "./PanningScreenshot";

interface BrowserMockupProps {
  imageSrc?: string;
  durationInFrames?: number;
  badgeText?: string;
  url?: string;
  children?: React.ReactNode;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  imageSrc,
  durationInFrames = 300,
  badgeText = "WEB APP",
  url = "https://spmb.stie-sak.ac.id",
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring animation
  const entrance = spring({
    frame: frame - 4,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const scale = interpolate(entrance, [0, 1], [0.94, 1]);
  const translateY = interpolate(entrance, [0, 1], [40, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  const cardWidth = 960;
  const cardHeight = 940;
  const titleBarHeight = 54;
  const viewportHeight = cardHeight - titleBarHeight;

  return (
    <div
      style={{
        width: cardWidth,
        height: cardHeight,
        margin: "0 auto",
        borderRadius: 24,
        overflow: "hidden",
        background: "#0F172A",
        border: `1.5px solid ${THEME.colors.bgCardBorder}`,
        boxShadow: THEME.shadows.browserCard,
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity,
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Browser Title Bar */}
      <div
        style={{
          height: titleBarHeight,
          background: "linear-gradient(to bottom, #1E293B, #0F172A)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: 16,
          zIndex: 10,
        }}
      >
        {/* macOS Window Action Buttons */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: THEME.colors.macRed,
              boxShadow: "0 0 6px rgba(239, 68, 68, 0.5)",
            }}
          />
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: THEME.colors.macYellow,
              boxShadow: "0 0 6px rgba(245, 158, 11, 0.5)",
            }}
          />
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: THEME.colors.macGreen,
              boxShadow: "0 0 6px rgba(16, 185, 129, 0.5)",
            }}
          />
        </div>

        {/* Address Bar */}
        <div
          style={{
            flex: 1,
            height: 32,
            borderRadius: 8,
            background: "rgba(15, 23, 42, 0.75)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            padding: "0 12px",
          }}
        >
          {/* SSL Lock Icon SVG */}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={THEME.colors.goldLight}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span
            style={{
              fontFamily: "'Inter', monospace, sans-serif",
              fontSize: 14,
              fontWeight: 500,
              color: THEME.colors.textLight,
              letterSpacing: "0.02em",
            }}
          >
            {url}
          </span>
        </div>

        {/* Live Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 10px",
            borderRadius: 6,
            background: "rgba(29, 78, 216, 0.2)",
            border: "1px solid rgba(29, 78, 216, 0.4)",
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: THEME.colors.royalBlueLight,
              boxShadow: "0 0 6px #3B82F6",
            }}
          />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              fontWeight: 600,
              color: "#93C5FD",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {badgeText}
          </span>
        </div>
      </div>

      {/* Mockup Viewport */}
      <div
        style={{
          width: cardWidth,
          height: viewportHeight,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {children ? (
          children
        ) : imageSrc ? (
          <PanningScreenshot
            imageSrc={imageSrc}
            durationInFrames={durationInFrames}
            viewportWidth={cardWidth}
            viewportHeight={viewportHeight}
          />
        ) : null}
      </div>
    </div>
  );
};
