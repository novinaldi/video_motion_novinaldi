import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../../constants/theme";

interface SubtitleBoxProps {
  narration: string;
  highlights: string[];
  accentColor?: string;
}

export const SubtitleBox: React.FC<SubtitleBoxProps> = ({
  narration,
  highlights,
  accentColor = THEME.colors.goldLight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 4,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const translateY = interpolate(entrance, [0, 1], [24, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  const renderHighlightedNarration = () => {
    if (!highlights || highlights.length === 0) {
      return narration;
    }

    const sortedHighlights = [...highlights].sort((a, b) => b.length - a.length);
    const escaped = sortedHighlights.map((h) =>
      h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    );
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    const parts = narration.split(regex);

    return parts.map((part, index) => {
      const isHighlighted = sortedHighlights.some(
        (h) => h.toLowerCase() === part.toLowerCase()
      );

      if (isHighlighted) {
        return (
          <span
            key={index}
            style={{
              color: accentColor,
              fontWeight: 800,
              textShadow: `0 0 14px ${accentColor}66`,
              borderBottom: `2px solid ${accentColor}`,
              paddingBottom: 1,
            }}
          >
            {part}
          </span>
        );
      }

      return (
        <span key={index} style={{ color: THEME.colors.textLight }}>
          {part}
        </span>
      );
    });
  };

  return (
    <div
      style={{
        flex: 1,
        minHeight: 195,
        borderRadius: 22,
        background: THEME.colors.bgCard,
        border: `1.5px solid ${THEME.colors.bgCardBorder}`,
        boxShadow: THEME.shadows.subtitleBox,
        backdropFilter: "blur(16px)",
        padding: "16px 22px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        transform: `translateY(${translateY}px)`,
        opacity,
        position: "relative",
      }}
    >
      {/* Top Header Row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 8,
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          paddingBottom: 6,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2v20M17 5v14M7 9v6M22 10v4M2 10v4" />
          </svg>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.07em",
              color: "#38BDF8",
              textTransform: "uppercase",
            }}
          >
            Novinaldi • Tech & Network Security
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#10B981",
              boxShadow: "0 0 8px #10B981",
            }}
          />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 11,
              fontWeight: 700,
              color: "#A7F3D0",
              letterSpacing: "0.05em",
            }}
          >
            WAV AUDIO SYNC
          </span>
        </div>
      </div>

      {/* Narration Text */}
      <p
        style={{
          margin: 0,
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 23,
          fontWeight: 500,
          lineHeight: 1.42,
          letterSpacing: "-0.01em",
        }}
      >
        “{renderHighlightedNarration()}”
      </p>
    </div>
  );
};
