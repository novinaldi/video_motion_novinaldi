import React from "react";
import { useCurrentFrame } from "remotion";
import {
  FileCode2,
  FileText,
  FolderOpen,
  Terminal as TerminalIcon,
} from "lucide-react";
import { M2PhasePalette, withAlpha } from "../constants/modul02Config";

export type CodeLanguage = "go" | "php" | "powershell" | "output";

interface ZedLiveIdePanelProps {
  title: string;
  subtitle?: string;
  language: CodeLanguage;
  code: string;
  palette: M2PhasePalette;
  /** 0..1 character-by-character reveal ratio for live typing */
  typingProgress01?: number;
  /** Optional 1-indexed line numbers to subtly emphasize */
  highlightLines?: number[];
  /** Show compact Zed file explorer sidebar */
  showExplorer?: boolean;
  /** Active file name in explorer */
  activeFile?: string;
  /** Optional inlay hints appended gently after matched tokens (Go only) */
  showInlayHints?: boolean;
  /** Font size in px */
  fontSize?: number;
  /** Optional line height multiplier */
  lineHeight?: number;
  /** Show start line number offset (e.g. 21 for main() part 2) */
  startLineNumber?: number;
  /** Optional vertical scroll offset in lines for keeping active code framed */
  scrollToLine?: number;
  /** Max visible height of code body in px */
  bodyMaxHeight?: number;
  /** Visual variant */
  chrome?: "zed" | "php" | "powershell";
  /** Optional status pill on top right */
  statusLabel?: string;
  /** Compact padding mode */
  compact?: boolean;
  /** Hide cursor even when partially typed */
  hideCaret?: boolean;
}

interface Token {
  text: string;
  color: string;
  fontWeight?: number;
  fontStyle?: "italic" | "normal";
}

const GO_KEYWORDS = new Set([
  "package",
  "import",
  "func",
  "var",
  "const",
  "if",
  "else",
  "switch",
  "case",
  "default",
  "for",
  "range",
  "return",
  "defer",
  "true",
  "false",
  "nil",
]);

const GO_TYPES = new Set([
  "string",
  "int",
  "int64",
  "uint",
  "float64",
  "bool",
  "error",
]);

const PHP_KEYWORDS = new Set([
  "<?php",
  "const",
  "try",
  "catch",
  "echo",
  "true",
  "false",
  "null",
  "new",
]);

function tokenizeGoLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const n = line.length;

  while (i < n) {
    const ch = line[i];

    // 1. Line comment //
    if (ch === "/" && line[i + 1] === "/") {
      tokens.push({
        text: line.slice(i),
        color: "#64748B",
        fontStyle: "italic",
      });
      break;
    }

    // 2. Double-quoted string literal "..."
    if (ch === '"') {
      let j = i + 1;
      while (j < n) {
        if (line[j] === "\\" && j + 1 < n) {
          j += 2;
          continue;
        }
        if (line[j] === '"') {
          j++;
          break;
        }
        j++;
      }
      tokens.push({ text: line.slice(i, j), color: "#86EFAC" });
      i = j;
      continue;
    }

    // 3. Raw backtick string literal `...`
    if (ch === "`") {
      let j = i + 1;
      while (j < n && line[j] !== "`") j++;
      if (j < n) j++;
      tokens.push({ text: line.slice(i, j), color: "#86EFAC" });
      i = j;
      continue;
    }

    // 4. Number literal (0, 28, 100000, 3.14)
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[0-9.]/.test(line[j])) j++;
      tokens.push({ text: line.slice(i, j), color: "#FDBA74" });
      i = j;
      continue;
    }

    // 5. Identifier / keyword / type
    if (/[A-Za-z_]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (GO_KEYWORDS.has(word)) {
        tokens.push({ text: word, color: "#C084FC", fontWeight: 700 });
      } else if (GO_TYPES.has(word)) {
        tokens.push({ text: word, color: "#38BDF8", fontWeight: 600 });
      } else if (word === "fmt" || word === "errors") {
        tokens.push({ text: word, color: "#67E8F9" });
      } else if (
        word === "Println" ||
        word === "Printf" ||
        word === "New" ||
        word === "hitungDiskon" ||
        word === "bagi" ||
        word === "bacaData" ||
        word === "main"
      ) {
        tokens.push({ text: word, color: "#FDE047" });
      } else {
        tokens.push({ text: word, color: "#E2E8F0" });
      }
      i = j;
      continue;
    }

    // 6. Two-char Go operators
    const two = line.slice(i, i + 2);
    if (
      two === ":=" ||
      two === "==" ||
      two === "!=" ||
      two === ">=" ||
      two === "<=" ||
      two === "||" ||
      two === "&&" ||
      two === "++"
    ) {
      tokens.push({ text: two, color: "#7DD3FC" });
      i += 2;
      continue;
    }

    // 7. Single fallback char (lossless — never drops any character!)
    tokens.push({ text: ch, color: "#E2E8F0" });
    i++;
  }

  return tokens;
}

function tokenizePhpLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const n = line.length;

  while (i < n) {
    const ch = line[i];

    if (ch === "/" && line[i + 1] === "/") {
      tokens.push({ text: line.slice(i), color: "#64748B", fontStyle: "italic" });
      break;
    }

    if (line.slice(i, i + 5) === "<?php") {
      tokens.push({ text: "<?php", color: "#C084FC", fontWeight: 700 });
      i += 5;
      continue;
    }

    if (ch === '"') {
      let j = i + 1;
      while (j < n) {
        if (line[j] === "\\" && j + 1 < n) {
          j += 2;
          continue;
        }
        if (line[j] === '"') {
          j++;
          break;
        }
        j++;
      }
      tokens.push({ text: line.slice(i, j), color: "#86EFAC" });
      i = j;
      continue;
    }

    if (ch === "$") {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_]/.test(line[j])) j++;
      tokens.push({ text: line.slice(i, j), color: "#F9A8D4" });
      i = j;
      continue;
    }

    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[0-9.]/.test(line[j])) j++;
      tokens.push({ text: line.slice(i, j), color: "#FDBA74" });
      i = j;
      continue;
    }

    if (/[A-Za-z_]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (PHP_KEYWORDS.has(word)) {
        tokens.push({ text: word, color: "#C084FC", fontWeight: 700 });
      } else if (word === "Exception") {
        tokens.push({ text: word, color: "#FDE047" });
      } else {
        tokens.push({ text: word, color: "#E2E8F0" });
      }
      i = j;
      continue;
    }

    tokens.push({ text: ch, color: "#E2E8F0" });
    i++;
  }

  return tokens;
}

function tokenizePowerShellLine(line: string): Token[] {
  if (line.startsWith("PS ")) {
    const gt = line.indexOf("> ");
    if (gt > 0) {
      return [
        { text: line.slice(0, gt + 1), color: "#38BDF8", fontWeight: 700 },
        { text: " ", color: "#E2E8F0" },
        { text: line.slice(gt + 2), color: "#FDE047", fontWeight: 700 },
      ];
    }
  }
  if (line.startsWith("cd ") || line.startsWith("go ")) {
    return [{ text: line, color: "#67E8F9", fontWeight: 600 }];
  }
  if (line.startsWith("---")) {
    return [{ text: line, color: "#34D399", fontWeight: 700 }];
  }
  if (line.includes("Error terdeteksi") || line.includes("harga tidak boleh")) {
    const idx = line.indexOf(":");
    if (idx > 0) {
      return [
        { text: line.slice(0, idx + 1), color: "#FB7185", fontWeight: 700 },
        { text: line.slice(idx + 1), color: "#FECDD3" },
      ];
    }
    return [{ text: line, color: "#FB7185" }];
  }
  if (line.includes("Rp80000") || line.includes("Rp50000")) {
    const idx = line.indexOf(":");
    if (idx > 0) {
      return [
        { text: line.slice(0, idx + 1), color: "#CBD5E1" },
        { text: line.slice(idx + 1), color: "#86EFAC", fontWeight: 700 },
      ];
    }
  }
  if (line.startsWith("Antrean #")) {
    return [{ text: line, color: "#7DD3FC" }];
  }
  return [{ text: line, color: "#E2E8F0" }];
}

function getInlayHint(line: string): string | null {
  if (line.includes('nama := "Novinaldi"')) return "string";
  if (line.includes("aktif := true")) return "bool";
  if (line.includes("hasil1, err :=")) return "float64, error";
  if (line.includes("hasil2, err :=")) return "float64, error";
  if (line.includes("potongan :=")) return "float64";
  if (line.includes("role :=")) return "string";
  if (line.includes("nilai := 85")) return "int";
  return null;
}

export const ZedLiveIdePanel: React.FC<ZedLiveIdePanelProps> = ({
  title,
  subtitle,
  language,
  code,
  palette,
  typingProgress01 = 1,
  highlightLines = [],
  showExplorer = false,
  activeFile = "main.go",
  showInlayHints = false,
  fontSize = 18,
  lineHeight = 1.54,
  startLineNumber = 1,
  scrollToLine = 0,
  bodyMaxHeight,
  chrome = "zed",
  statusLabel,
  compact = false,
  hideCaret = false,
}) => {
  const frame = useCurrentFrame();

  const clampedProgress = Math.max(0, Math.min(1, typingProgress01));
  const totalChars = code.length;
  const visibleChars =
    clampedProgress >= 0.999 ? totalChars : Math.floor(totalChars * clampedProgress);
  const shownText = code.slice(0, visibleChars);
  const lines = shownText.split("\n");
  const isTyping = clampedProgress > 0.005 && clampedProgress < 0.995;

  // Soft breathing caret (zero jarring blink!)
  const caretOpacity = 0.42 + 0.54 * (0.5 + 0.5 * Math.sin(frame * 0.14));

  const accentBorder =
    chrome === "php"
      ? "rgba(167, 139, 250, 0.48)"
      : chrome === "powershell"
        ? "rgba(56, 189, 248, 0.48)"
        : withAlpha(palette.accent, 0.45);

  const headerBg =
    chrome === "php"
      ? "rgba(28, 22, 48, 0.96)"
      : chrome === "powershell"
        ? "rgba(8, 22, 38, 0.96)"
        : "rgba(13, 21, 32, 0.96)";

  const bodyBg =
    chrome === "powershell" ? "rgba(4, 13, 24, 0.94)" : "rgba(9, 15, 24, 0.94)";

  const linePx = Math.round(fontSize * lineHeight);
  const scrollOffsetPx = Math.max(0, scrollToLine) * linePx;

  const tokenize = (line: string): Token[] => {
    if (language === "php") return tokenizePhpLine(line);
    if (language === "powershell" || language === "output") {
      return tokenizePowerShellLine(line);
    }
    return tokenizeGoLine(line);
  };

  return (
    <div
      style={{
        width: "100%",
        borderRadius: 20,
        background: bodyBg,
        border: `1.8px solid ${accentBorder}`,
        boxShadow: `0 18px 40px rgba(0, 0, 0, 0.52), 0 0 0 1px rgba(255,255,255,0.06), inset 0 1px 0 rgba(255,255,255,0.1)`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
      }}
    >
      {/* Window Title Bar */}
      <div
        style={{
          height: compact ? 38 : 44,
          padding: "0 16px",
          background: headerBg,
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, flexShrink: 0 }}>
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#FB7185" }} />
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#FBBF24" }} />
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#34D399" }} />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "4px 12px",
              borderRadius: 9,
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.1)",
              minWidth: 0,
            }}
          >
            {chrome === "powershell" ? (
              <TerminalIcon size={14} color="#38BDF8" />
            ) : (
              <FileCode2
                size={14}
                color={chrome === "php" ? "#A78BFA" : palette.accent}
              />
            )}
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: compact ? 12.5 : 13.5,
                fontWeight: 700,
                color: "#F1F5F9",
                whiteSpace: "nowrap",
              }}
            >
              {title}
            </span>
          </div>

          {subtitle && (
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                color: "#64748B",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {subtitle}
            </span>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          {isTyping && (
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                fontWeight: 700,
                color: palette.accent,
                padding: "2px 9px",
                borderRadius: 999,
                background: withAlpha(palette.accent, 0.16),
                border: `1px solid ${withAlpha(palette.accent, 0.4)}`,
              }}
            >
              TYPING {Math.round(clampedProgress * 100)}%
            </span>
          )}
          {statusLabel && (
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11.5,
                fontWeight: 700,
                color: "#CBD5E1",
                padding: "2px 10px",
                borderRadius: 8,
                background: "rgba(255,255,255,0.08)",
              }}
            >
              {statusLabel}
            </span>
          )}
        </div>
      </div>

      {/* Editor Body */}
      <div
        style={{
          display: "flex",
          flex: 1,
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        {showExplorer && (
          <div
            style={{
              width: 215,
              flexShrink: 0,
              background: "rgba(7, 13, 21, 0.92)",
              borderRight: "1px solid rgba(255,255,255,0.08)",
              padding: "12px 10px",
              display: "flex",
              flexDirection: "column",
              gap: 6,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12.5,
              color: "#94A3B8",
            }}
          >
            <div
              style={{
                fontSize: 10.5,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: "#64748B",
                padding: "0 6px 6px",
              }}
            >
              ZED EXPLORER
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "2px 6px", color: "#CBD5E1" }}>
              <FolderOpen size={14} color={palette.accent} />
              <span>latihan-02-dasar</span>
            </div>
            {[
              { name: "go.mod", icon: <FileText size={13} color="#94A3B8" /> },
              { name: "main.go", icon: <FileCode2 size={13} color="#38BDF8" /> },
            ].map((item) => {
              const active = item.name === activeFile;
              return (
                <div
                  key={item.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginLeft: 12,
                    padding: "5px 10px",
                    borderRadius: 8,
                    background: active ? withAlpha(palette.accent, 0.18) : "transparent",
                    border: active
                      ? `1px solid ${withAlpha(palette.accent, 0.42)}`
                      : "1px solid transparent",
                    color: active ? "#FFFFFF" : "#94A3B8",
                    fontWeight: active ? 700 : 500,
                  }}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </div>
              );
            })}
            <div
              style={{
                marginTop: "auto",
                padding: "8px 8px",
                borderRadius: 10,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                fontSize: 11,
                color: "#64748B",
                lineHeight: 1.4,
              }}
            >
              gopls • Go 1.27
              <br />
              <span style={{ color: "#34D399" }}>● 0 errors</span>
            </div>
          </div>
        )}

        {/* Code Viewport */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            maxHeight: bodyMaxHeight,
            overflow: "hidden",
            padding: compact ? "12px 18px" : "16px 22px",
            position: "relative",
          }}
        >
          <div
            style={{
              transform: scrollOffsetPx > 0 ? `translateY(-${scrollOffsetPx}px)` : undefined,
              fontFamily: "'JetBrains Mono', monospace",
              fontVariantLigatures: "none",
              fontFeatureSettings: '"liga" 0, "calt" 0',
              fontSize,
              lineHeight,
            }}
          >
            {lines.map((line, i) => {
              const displayNo = startLineNumber + i;
              const isHighlighted = highlightLines.includes(displayNo);
              const isLastLine = i === lines.length - 1;
              const tokens = tokenize(line);
              const inlay = showInlayHints && language === "go" ? getInlayHint(line) : null;

              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    minHeight: linePx,
                    padding: "0 10px 0 8px",
                    margin: "0 -10px 0 -8px",
                    borderRadius: 0,
                    background: isHighlighted
                      ? withAlpha(palette.accent, 0.14)
                      : "transparent",
                    borderLeft: isHighlighted
                      ? `3.5px solid ${palette.accent}`
                      : "3.5px solid transparent",
                    whiteSpace: "pre",
                  }}
                >
                  {chrome !== "powershell" && (
                    <span
                      style={{
                        width: 36,
                        marginRight: 16,
                        textAlign: "right",
                        color: isHighlighted ? palette.accent : "#475569",
                        fontSize: Math.max(12, fontSize - 3),
                        userSelect: "none",
                        flexShrink: 0,
                      }}
                    >
                      {displayNo}
                    </span>
                  )}

                  <span>
                    {tokens.map((tok, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          color: tok.color,
                          fontWeight: tok.fontWeight ?? 500,
                          fontStyle: tok.fontStyle ?? "normal",
                        }}
                      >
                        {tok.text}
                      </span>
                    ))}

                    {inlay && !isTyping && (
                      <span
                        style={{
                          marginLeft: 10,
                          padding: "1px 7px",
                          borderRadius: 5,
                          background: "rgba(56, 189, 248, 0.12)",
                          color: "#7DD3FC",
                          fontSize: Math.max(11, fontSize - 5),
                          fontStyle: "italic",
                        }}
                      >
                        {inlay}
                      </span>
                    )}

                    {isLastLine && !hideCaret && (isTyping || chrome === "powershell") && (
                      <span
                        style={{
                          display: "inline-block",
                          width: Math.max(8, Math.round(fontSize * 0.48)),
                          height: Math.round(fontSize * 1.08),
                          marginLeft: 2,
                          verticalAlign: "text-bottom",
                          borderRadius: 2,
                          backgroundColor:
                            chrome === "powershell" ? "#38BDF8" : palette.accent,
                          opacity: caretOpacity,
                        }}
                      />
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
