import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MODUL11_CONFIG } from "../constants/modul11Config";

export interface CodeLineItem {
  text: string;
  marker?: "add" | "modify" | "normal";
}

interface LightCodeCardProps {
  title: string;
  badge?: string;
  lines: CodeLineItem[];
  delayFrames?: number;
  accentColor?: string;
  fontSize?: number;
}

export const LightCodeCard: React.FC<LightCodeCardProps> = ({
  title,
  badge,
  lines,
  delayFrames = 6,
  accentColor = MODUL11_CONFIG.colors.royalBlue,
  fontSize = 20,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 15, stiffness: 125 },
  });

  const translateY = interpolate(enter, [0, 1], [36, 0]);
  const rotateX = interpolate(enter, [0, 1], [10, 2]);
  const rotateY = Math.sin(frame * 0.035) * 1.6 - 1.5;

  return (
    <div style={{ perspective: 1500, width: "100%" }}>
      <div
        style={{
          transform: `translateY(${translateY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          opacity: enter,
          background: "#FFFFFF",
          borderRadius: 24,
          border: `1.5px solid ${accentColor}2A`,
          borderBottom: "5px solid rgba(15, 23, 42, 0.09)",
          boxShadow: `0 26px 56px rgba(15, 23, 42, 0.10), 0 8px 24px ${accentColor}15`,
          overflow: "hidden",
          width: "100%",
        }}
      >
        {/* Window Top Header (Light Mac OS style) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "13px 20px",
            background: "#F1F5F9",
            borderBottom: "1px solid #E2E8F0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "#FB7185",
              }}
            />
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "#FBBF24",
              }}
            />
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "#34D399",
              }}
            />
            <span
              style={{
                marginLeft: 10,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 15,
                fontWeight: 700,
                color: "#334155",
              }}
            >
              {title}
            </span>
          </div>

          {badge && (
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 12,
                fontWeight: 800,
                color: accentColor,
                background: `${accentColor}18`,
                padding: "4px 12px",
                borderRadius: 99,
              }}
            >
              {badge}
            </span>
          )}
        </div>

        {/* Code Body */}
        <div
          style={{
            padding: "16px 18px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize,
            lineHeight: 1.62,
            background: "#FFFFFF",
          }}
        >
          {lines.map((line, idx) => {
            const isAdd = line.marker === "add";
            const isMod = line.marker === "modify";

            const rowBg = isAdd
              ? "#DCFCE7"
              : isMod
              ? "#FEF3C7"
              : "transparent";
            const rowBorder = isAdd
              ? "#16A34A"
              : isMod
              ? "#D97706"
              : "transparent";
            const prefix = isAdd ? "+" : isMod ? "~" : " ";
            const prefixColor = isAdd
              ? "#15803D"
              : isMod
              ? "#B45309"
              : "#94A3B8";

            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: rowBg,
                  borderLeft: `4px solid ${rowBorder}`,
                  borderRadius: 8,
                  padding: "3px 10px",
                  marginBottom: 2,
                  whiteSpace: "pre",
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    color: prefixColor,
                    fontWeight: 800,
                    width: 22,
                    flexShrink: 0,
                  }}
                >
                  {prefix}
                </span>
                <span style={{ color: "#0F172A", fontWeight: 500 }}>
                  {highlightTokens(line.text)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

function highlightTokens(text: string) {
  const regex =
    /(\b(?:php|artisan|composer|create-project|install|serve|migrate|export|const|await|async|function|return|import|from|use|class|public|Route|Schema|User|AsyncStorage|fetch)\b|\$\w+|'[^']*'|"[^"]*"|#\[[^\]]+\]|--[\w-]+=[0-9.]+)/g;
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    if (!part) return null;
    if (
      /^(php|artisan|composer|create-project|install|serve|migrate|export|const|await|async|function|return|import|from|use|class|public)$/.test(
        part
      )
    ) {
      return (
        <span key={idx} style={{ color: "#7C3AED", fontWeight: 700 }}>
          {part}
        </span>
      );
    }
    if (/^(Route|Schema|User|AsyncStorage|fetch)$/.test(part)) {
      return (
        <span key={idx} style={{ color: "#2563EB", fontWeight: 700 }}>
          {part}
        </span>
      );
    }
    if (part.startsWith("$") || part.startsWith("--")) {
      return (
        <span key={idx} style={{ color: "#0284C7", fontWeight: 700 }}>
          {part}
        </span>
      );
    }
    if (part.startsWith("#[")) {
      return (
        <span key={idx} style={{ color: "#D97706", fontWeight: 700 }}>
          {part}
        </span>
      );
    }
    if (part.startsWith("'") || part.startsWith('"')) {
      return (
        <span key={idx} style={{ color: "#059669", fontWeight: 600 }}>
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}
