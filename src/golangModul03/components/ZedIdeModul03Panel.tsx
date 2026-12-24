import React from "react";
import { useCurrentFrame } from "remotion";
import {
  FileCode2,
  FileText,
  FolderOpen,
  Terminal as TerminalIcon,
} from "lucide-react";
import { M3PhasePalette, withAlpha } from "../constants/modul03Config";

export type M3CodeLang = "go" | "php" | "powershell" | "output";

interface ZedIdeModul03PanelProps {
  title: string;
  subtitle?: string;
  language: M3CodeLang;
  code: string;
  palette: M3PhasePalette;
  typingProgress01?: number;
  highlightLines?: number[];
  showExplorer?: boolean;
  activeFile?: string;
  fontSize?: number;
  lineHeight?: number;
  startLineNumber?: number;
  scrollToLine?: number;
  bodyMaxHeight?: number;
  chrome?: "zed" | "php" | "powershell";
  statusLabel?: string;
  compact?: boolean;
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
  "type",
  "struct",
  "interface",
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
  "new",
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
  "User",
  "BaseModel",
  "Product",
  "PaymentGateway",
  "Midtrans",
  "Xendit",
  "BaseEntity",
  "Order",
  "Notifier",
  "EmailNotifier",
  "WhatsAppNotifier",
  "SMSNotifier",
]);

const GO_FUNCS = new Set([
  "Println",
  "Printf",
  "Sprintf",
  "New",
  "NewUser",
  "Greet",
  "UbahNama",
  "Bayar",
  "ProsesCheckout",
  "NewOrder",
  "TandaiLunas",
  "Kirim",
  "SelesaikanOrder",
  "main",
]);

const PHP_KEYWORDS = new Set([
  "class",
  "extends",
  "implements",
  "interface",
  "public",
  "private",
  "protected",
  "function",
  "parent",
  "return",
  "new",
  "echo",
  "void",
  "string",
  "int",
  "bool",
  "true",
  "false",
  "null",
  "const",
]);

function tokenizeGo(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const n = line.length;

  while (i < n) {
    const ch = line[i];

    if (ch === "/" && line[i + 1] === "/") {
      tokens.push({ text: line.slice(i), color: "#64748B", fontStyle: "italic" });
      break;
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

    if (ch === "`") {
      let j = i + 1;
      while (j < n && line[j] !== "`") j++;
      if (j < n) j++;
      tokens.push({ text: line.slice(i, j), color: "#FDBA74" });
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
      if (GO_KEYWORDS.has(word)) {
        tokens.push({ text: word, color: "#C084FC", fontWeight: 700 });
      } else if (GO_TYPES.has(word)) {
        tokens.push({ text: word, color: "#38BDF8", fontWeight: 700 });
      } else if (word === "fmt" || word === "errors") {
        tokens.push({ text: word, color: "#67E8F9" });
      } else if (GO_FUNCS.has(word)) {
        tokens.push({ text: word, color: "#FDE047" });
      } else {
        tokens.push({ text: word, color: "#E2E8F0" });
      }
      i = j;
      continue;
    }

    const two = line.slice(i, i + 2);
    if (two === ":=" || two === "==" || two === "!=" || two === ">=" || two === "<=" || two === "||" || two === "&&" || two === "++") {
      tokens.push({ text: two, color: "#7DD3FC" });
      i += 2;
      continue;
    }

    if (ch === "*" || ch === "&") {
      tokens.push({ text: ch, color: "#FB7185", fontWeight: 800 });
      i++;
      continue;
    }

    tokens.push({ text: ch, color: "#E2E8F0" });
    i++;
  }

  return tokens;
}

function tokenizePhp(line: string): Token[] {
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
      } else if (
        word === "User" ||
        word === "BaseEntity" ||
        word === "Order" ||
        word === "Notifier" ||
        word === "EmailNotifier" ||
        word === "WhatsAppNotifier"
      ) {
        tokens.push({ text: word, color: "#38BDF8", fontWeight: 700 });
      } else if (word === "printf" || word === "sprintf" || word === "selesaikanOrder" || word === "tandaiLunas" || word === "kirim" || word === "greet" || word === "__construct") {
        tokens.push({ text: word, color: "#FDE047" });
      } else {
        tokens.push({ text: word, color: "#E2E8F0" });
      }
      i = j;
      continue;
    }

    const two = line.slice(i, i + 2);
    if (two === "->" || two === "::") {
      tokens.push({ text: two, color: "#7DD3FC" });
      i += 2;
      continue;
    }

    tokens.push({ text: ch, color: "#E2E8F0" });
    i++;
  }

  return tokens;
}

function tokenizePowerShell(line: string): Token[] {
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
  if (line.startsWith("Order #")) {
    const paidIdx = line.indexOf("PAID");
    if (paidIdx > 0) {
      return [
        { text: line.slice(0, paidIdx), color: "#E2E8F0", fontWeight: 600 },
        { text: "PAID", color: "#34D399", fontWeight: 800 },
      ];
    }
    return [{ text: line, color: "#E2E8F0" }];
  }
  if (line.startsWith("[EMAIL]")) {
    return [
      { text: "[EMAIL]", color: "#38BDF8", fontWeight: 800 },
      { text: line.slice(7), color: "#86EFAC" },
    ];
  }
  if (line.startsWith("[WHATSAPP]")) {
    return [
      { text: "[WHATSAPP]", color: "#34D399", fontWeight: 800 },
      { text: line.slice(10), color: "#86EFAC" },
    ];
  }
  return [{ text: line, color: "#E2E8F0" }];
}

export const ZedIdeModul03Panel: React.FC<ZedIdeModul03PanelProps> = ({
  title,
  subtitle,
  language,
  code,
  palette,
  typingProgress01 = 1,
  highlightLines = [],
  showExplorer = false,
  activeFile = "main.go",
  fontSize = 18,
  lineHeight = 1.5,
  startLineNumber = 1,
  scrollToLine = 0,
  bodyMaxHeight,
  chrome = "zed",
  statusLabel,
  compact = false,
  hideCaret = false,
}) => {
  const frame = useCurrentFrame();

  const clamped = Math.max(0, Math.min(1, typingProgress01));
  const totalChars = code.length;
  const visibleChars = clamped >= 0.999 ? totalChars : Math.floor(totalChars * clamped);
  const shownText = code.slice(0, visibleChars);
  const lines = shownText.split("\n");
  const isTyping = clamped > 0.005 && clamped < 0.995;

  const caretOpacity = 0.42 + 0.54 * (0.5 + 0.5 * Math.sin(frame * 0.14));

  const accentBorder =
    chrome === "php"
      ? "rgba(167, 139, 250, 0.48)"
      : chrome === "powershell"
        ? "rgba(56, 189, 248, 0.48)"
        : withAlpha(palette.accent, 0.46);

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
    if (language === "php") return tokenizePhp(line);
    if (language === "powershell" || language === "output") return tokenizePowerShell(line);
    return tokenizeGo(line);
  };

  return (
    <div
      style={{
        width: "100%",
        borderRadius: 18,
        background: bodyBg,
        border: `1.6px solid ${accentBorder}`,
        boxShadow:
          "0 16px 36px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255,255,255,0.1)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
      }}
    >
      {/* Header Bar */}
      <div
        style={{
          height: compact ? 36 : 42,
          padding: "0 15px",
          background: headerBg,
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 11, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6.5, flexShrink: 0 }}>
            <span style={{ width: 10.5, height: 10.5, borderRadius: "50%", background: "#FB7185" }} />
            <span style={{ width: 10.5, height: 10.5, borderRadius: "50%", background: "#FBBF24" }} />
            <span style={{ width: 10.5, height: 10.5, borderRadius: "50%", background: "#34D399" }} />
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              padding: "3px 11px",
              borderRadius: 8,
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.1)",
              minWidth: 0,
            }}
          >
            {chrome === "powershell" ? (
              <TerminalIcon size={13} color="#38BDF8" />
            ) : (
              <FileCode2 size={13} color={chrome === "php" ? "#A78BFA" : palette.accent} />
            )}
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: compact ? 12 : 13,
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
                fontSize: 11.5,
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

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          {isTyping && (
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10.5,
                fontWeight: 700,
                color: palette.accent,
                padding: "2px 8px",
                borderRadius: 999,
                background: withAlpha(palette.accent, 0.16),
                border: `1px solid ${withAlpha(palette.accent, 0.4)}`,
              }}
            >
              TYPING {Math.round(clamped * 100)}%
            </span>
          )}
          {statusLabel && (
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                fontWeight: 700,
                color: "#CBD5E1",
                padding: "2px 9px",
                borderRadius: 7,
                background: "rgba(255,255,255,0.08)",
              }}
            >
              {statusLabel}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", flex: 1, minHeight: 0, overflow: "hidden" }}>
        {showExplorer && (
          <div
            style={{
              width: 210,
              flexShrink: 0,
              background: "rgba(7, 13, 21, 0.92)",
              borderRight: "1px solid rgba(255,255,255,0.08)",
              padding: "12px 10px",
              display: "flex",
              flexDirection: "column",
              gap: 6,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11.5,
              color: "#94A3B8",
            }}
          >
            <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.08em", color: "#64748B", padding: "0 6px 4px" }}>
              ZED EXPLORER
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "2px 6px", color: "#CBD5E1" }}>
              <FolderOpen size={13} color={palette.accent} />
              <span>latihan-03</span>
            </div>
            {[
              { name: "go.mod", icon: <FileText size={12.5} color="#94A3B8" /> },
              { name: "main.go", icon: <FileCode2 size={12.5} color="#38BDF8" /> },
            ].map((item) => {
              const active = item.name === activeFile;
              return (
                <div
                  key={item.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    marginLeft: 10,
                    padding: "4px 9px",
                    borderRadius: 7,
                    background: active ? withAlpha(palette.accent, 0.18) : "transparent",
                    border: active ? `1px solid ${withAlpha(palette.accent, 0.42)}` : "1px solid transparent",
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
                padding: "7px 8px",
                borderRadius: 9,
                background: "rgba(255,255,255,0.04)",
                fontSize: 10.5,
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

        <div
          style={{
            flex: 1,
            minWidth: 0,
            maxHeight: bodyMaxHeight,
            overflow: "hidden",
            padding: compact ? "10px 16px" : "14px 20px",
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
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    minHeight: linePx,
                    padding: "0 10px 0 8px",
                    margin: "0 -10px 0 -8px",
                    background: isHighlighted ? withAlpha(palette.accent, 0.14) : "transparent",
                    borderLeft: isHighlighted
                      ? `3.5px solid ${palette.accent}`
                      : "3.5px solid transparent",
                    whiteSpace: "pre",
                  }}
                >
                  {chrome !== "powershell" && (
                    <span
                      style={{
                        width: 34,
                        marginRight: 14,
                        textAlign: "right",
                        color: isHighlighted ? palette.accent : "#475569",
                        fontSize: Math.max(11.5, fontSize - 3),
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
                    {isLastLine && !hideCaret && (isTyping || chrome === "powershell") && (
                      <span
                        style={{
                          display: "inline-block",
                          width: Math.max(7, Math.round(fontSize * 0.46)),
                          height: Math.round(fontSize * 1.08),
                          marginLeft: 2,
                          verticalAlign: "text-bottom",
                          borderRadius: 2,
                          backgroundColor: chrome === "powershell" ? "#38BDF8" : palette.accent,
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
