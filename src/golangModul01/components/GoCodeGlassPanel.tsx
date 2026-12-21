import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { GoPhasePalette, withAlpha } from "../constants/golangConfig";

export type GoCodeLang = "go" | "json" | "powershell" | "output";

interface GoCodeGlassPanelProps {
  title: string;
  fileTab: string;
  code: string;
  language: GoCodeLang;
  palette: GoPhasePalette;
  visibleLines?: number;
  highlightLine?: number;
  badgeText?: string;
  badgeTone?: "accent" | "emerald" | "rose" | "amber";
  fontSize?: number;
  lineHeight?: number;
  tiltY?: number;
  tiltX?: number;
  showCaret?: boolean;
  style?: React.CSSProperties;
}

interface Token {
  text: string;
  color: string;
  italic?: boolean;
  bold?: boolean;
}

function tokenizeLine(line: string, lang: GoCodeLang): Token[] {
  if (!line) return [{ text: " ", color: "#E2E8F0" }];

  if (lang === "output") {
    if (line.trim().startsWith("===")) {
      return [{ text: line, color: "#5EEAD4", bold: true }];
    }
    if (/(declared and not used|error:|command-line-arguments)/i.test(line)) {
      return [{ text: line, color: "#FCA5A5", bold: true }];
    }
    const colonIdx = line.indexOf(":");
    if (colonIdx > 0 && colonIdx < 20) {
      return [
        { text: line.slice(0, colonIdx + 1), color: "#93C5FD", bold: true },
        { text: line.slice(colonIdx + 1), color: "#F8FAFC" },
      ];
    }
    return [{ text: line, color: "#D1FAE5" }];
  }

  if (lang === "powershell" && line.trim().startsWith("#")) {
    return [{ text: line, color: "#7C90A6", italic: true }];
  }

  if (lang === "go" && line.trim().startsWith("//")) {
    return [{ text: line, color: "#7C90A6", italic: true }];
  }

  if (lang === "json") {
    const tokens: Token[] = [];
    const regex = /("([^"\\]|\\.)*"\s*:)|("([^"\\]|\\.)*")|\b(true|false|null)\b|([{}[\],:])/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ text: line.slice(lastIndex, match.index), color: "#CBD5E1" });
      }
      if (match[1]) {
        tokens.push({ text: match[1].slice(0, -1), color: "#7DD3FC" });
        tokens.push({ text: ":", color: "#94A3B8" });
      } else if (match[3]) {
        tokens.push({ text: match[3], color: "#FDBA74" });
      } else if (match[5]) {
        tokens.push({ text: match[5], color: "#34D399", bold: true });
      } else if (match[6]) {
        tokens.push({ text: match[6], color: "#94A3B8" });
      }
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < line.length) {
      tokens.push({ text: line.slice(lastIndex), color: "#E2E8F0" });
    }
    return tokens;
  }

  if (lang === "powershell") {
    const tokens: Token[] = [];
    const regex =
      /('[^']*'|"[^"]*")|(\$\w+)|\b(go|cd|if|throw|Write-Output|Get-Command|Join-Path|mod|init|run|build|version|env|install|tidy|fmt|vet)\b|(\.\s*\\latihan-hello\.exe)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ text: line.slice(lastIndex, match.index), color: "#E2E8F0" });
      }
      if (match[1]) {
        tokens.push({ text: match[1], color: "#FDBA74" });
      } else if (match[2]) {
        tokens.push({ text: match[2], color: "#7DD3FC" });
      } else if (match[3]) {
        const kw = match[3];
        const isCmd = kw === "go" || kw === "cd" || kw === "Write-Output" || kw === "Get-Command" || kw === "Join-Path";
        tokens.push({
          text: kw,
          color: isCmd ? "#34D399" : "#FBBF24",
          bold: isCmd,
        });
      } else if (match[4]) {
        tokens.push({ text: match[4], color: "#5EEAD4", bold: true });
      }
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < line.length) {
      tokens.push({ text: line.slice(lastIndex), color: "#E2E8F0" });
    }
    return tokens;
  }

  // Go syntax highlighting
  const tokens: Token[] = [];
  const goRegex =
    /("([^"\\]|\\.)*")|\b(package|import|func|return|var|const|if|else|for|main)\b|\b(fmt|Println|Printf|string|int)\b|(:=)|(\b\d+\b)|(\/\/.*$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = goRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, match.index), color: "#E2E8F0" });
    }
    if (match[1]) {
      tokens.push({ text: match[1], color: "#FDBA74" });
    } else if (match[3]) {
      tokens.push({ text: match[3], color: "#F472B6", bold: true });
    } else if (match[4]) {
      const isPkg = match[4] === "fmt";
      tokens.push({ text: match[4], color: isPkg ? "#34D399" : "#FBBF24" });
    } else if (match[5]) {
      tokens.push({ text: match[5], color: "#38BDF8", bold: true });
    } else if (match[6]) {
      tokens.push({ text: match[6], color: "#C4B5FD" });
    } else if (match[7]) {
      tokens.push({ text: match[7], color: "#7C90A6", italic: true });
    }
    lastIndex = goRegex.lastIndex;
  }
  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex), color: "#E2E8F0" });
  }
  return tokens;
}

const BADGE_STYLES = {
  accent: { bg: "rgba(56, 189, 248, 0.16)", border: "rgba(56, 189, 248, 0.42)", text: "#7DD3FC" },
  emerald: { bg: "rgba(16, 185, 129, 0.18)", border: "rgba(52, 211, 153, 0.45)", text: "#6EE7B7" },
  rose: { bg: "rgba(244, 63, 94, 0.20)", border: "rgba(251, 113, 133, 0.48)", text: "#FDA4AF" },
  amber: { bg: "rgba(245, 158, 11, 0.18)", border: "rgba(251, 191, 36, 0.45)", text: "#FCD34D" },
} as const;

/**
 * Panel IDE & Terminal 3D Dark Frosted Glass bertumpuk lembar kertas craft.
 */
export const GoCodeGlassPanel: React.FC<GoCodeGlassPanelProps> = ({
  title,
  fileTab,
  code,
  language,
  palette,
  visibleLines,
  highlightLine,
  badgeText,
  badgeTone = "accent",
  fontSize = 18.5,
  lineHeight = 29,
  tiltY = -1.4,
  tiltX = 0.8,
  showCaret = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const lines = code.replace(/\r\n?/g, "\n").split("\n");
  const shownCount =
    visibleLines !== undefined
      ? Math.max(1, Math.min(lines.length, visibleLines))
      : lines.length;

  const caretOpacity = 0.86 + 0.14 * Math.sin(frame * 0.12);
  const badgeStyle = BADGE_STYLES[badgeTone];

  return (
    <div
      style={{
        position: "relative",
        transformStyle: "preserve-3d",
        transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        ...style,
      }}
    >
      {/* Back Craft Paper Sheet */}
      <div
        style={{
          position: "absolute",
          top: 38,
          left: -8,
          right: 10,
          bottom: -10,
          borderRadius: "16px 26px 26px 26px",
          background: palette.kraftShadow,
          border: `1.5px solid ${withAlpha(palette.accent, 0.25)}`,
          transform: "translateZ(-20px) rotate(-0.8deg)",
          boxShadow: "0 20px 40px rgba(15, 23, 42, 0.16)",
        }}
      />

      {/* Top Paper Folder Tab */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          display: "flex",
          alignItems: "flex-end",
          gap: 10,
          paddingLeft: 18,
          height: 38,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 18px 6px",
            borderRadius: "14px 14px 0 0",
            background: "rgba(22, 34, 49, 0.96)",
            border: "1.5px solid rgba(148, 184, 200, 0.28)",
            borderBottom: "none",
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: palette.orb1,
            }}
          />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13.5,
              fontWeight: 700,
              color: "#F8FAFC",
            }}
          >
            {fileTab}
          </span>
        </div>

        <div
          style={{
            padding: "7px 14px 6px",
            borderRadius: "12px 12px 0 0",
            background: "rgba(255, 255, 255, 0.72)",
            border: "1.5px solid rgba(15, 23, 42, 0.08)",
            borderBottom: "none",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12.5,
            fontWeight: 700,
            color: "#475569",
          }}
        >
          {title}
        </div>
      </div>

      {/* Main Dark Frosted Glass Code Window */}
      <div
        style={{
          position: "relative",
          zIndex: 4,
          borderRadius: "0 24px 24px 24px",
          background:
            "linear-gradient(156deg, rgba(20, 32, 46, 0.94) 0%, rgba(12, 20, 31, 0.97) 100%)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1.8px solid rgba(148, 184, 200, 0.28)",
          boxShadow:
            "0 9px 0 #0B1520, 0 26px 48px rgba(15, 23, 42, 0.28), inset 0 1.5px 0 rgba(255,255,255,0.18)",
          overflow: "hidden",
        }}
      >
        {/* Top Bar inside Dark Glass */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "11px 20px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            background: "rgba(255, 255, 255, 0.03)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: "#F87171",
              }}
            />
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: "#FBBF24",
              }}
            />
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: "#34D399",
              }}
            />
          </div>

          {badgeText && (
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 999,
                background: badgeStyle.bg,
                border: `1px solid ${badgeStyle.border}`,
                color: badgeStyle.text,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {badgeText}
            </span>
          )}
        </div>

        {/* Code Lines */}
        <div style={{ padding: "14px 18px 16px" }}>
          {lines.map((line, idx) => {
            const isVisible = idx < shownCount;
            const isActive =
              highlightLine !== undefined
                ? idx === highlightLine
                : showCaret && idx === shownCount - 1;

            const lineOpacity = isVisible
              ? 1
              : interpolate(idx - shownCount, [0, 2], [0.16, 0.06], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });

            const tokens = tokenizeLine(line, language);

            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  height: lineHeight,
                  borderRadius: 7,
                  padding: "0 8px",
                  backgroundColor: isActive
                    ? "rgba(56, 189, 248, 0.11)"
                    : "transparent",
                  borderLeft: `3px solid ${
                    isActive ? "#38BDF8" : "transparent"
                  }`,
                  opacity: lineOpacity,
                }}
              >
                <span
                  style={{
                    width: 34,
                    flexShrink: 0,
                    textAlign: "right",
                    paddingRight: 14,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: Math.max(13, fontSize - 4),
                    color: isActive ? "#7DD3FC" : "#4E637B",
                    userSelect: "none",
                  }}
                >
                  {language === "output" ? "" : idx + 1}
                </span>

                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize,
                    lineHeight: `${lineHeight}px`,
                    whiteSpace: "pre",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {isVisible
                    ? tokens.map((tok, tIdx) => (
                        <span
                          key={tIdx}
                          style={{
                            color: tok.color,
                            fontStyle: tok.italic ? "italic" : "normal",
                            fontWeight: tok.bold ? 700 : 500,
                          }}
                        >
                          {tok.text}
                        </span>
                      ))
                    : null}
                  {showCaret && isActive && isVisible && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 2.5,
                        height: fontSize + 2,
                        marginLeft: 3,
                        borderRadius: 2,
                        background: "#FBBF24",
                        opacity: caretOpacity,
                      }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
