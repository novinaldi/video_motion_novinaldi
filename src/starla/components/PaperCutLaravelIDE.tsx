import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { StarlaActTheme } from "../constants/starlaConfig";
import {
  PhpTokenKind,
  STARLA_CODE_LINES,
  StarlaCodeLine,
} from "../constants/starlaTimeline";
import { withAlpha } from "../utils/starlaTheme";

interface PaperCutLaravelIDEProps {
  theme: StarlaActTheme;
  currentSec: number;
}

const LINE_HEIGHT = 38;
const CODE_WELL_VISIBLE_HEIGHT = 860;
const SCROLL_TRIGGER_LINES = 14;

const TOKEN_COLORS: Record<PhpTokenKind, string> = {
  keyword: "#F472B6", // Soft Rose Pink (PHP / Laravel keywords)
  className: "#34D399", // Fresh Mint Emerald (Models / Facades)
  method: "#FBBF24", // Warm Amber Gold (Methods)
  variable: "#7DD3FC", // Clear Sky Cyan ($heart, $starla)
  string: "#FDBA74", // Warm Peach Cream (Strings)
  number: "#C4B5FD", // Soft Lavender (Numbers)
  comment: "#7E8BA3", // Calm Slate Italic (Lyric Comments)
  operator: "#CBD5E1", // Crisp Light Slate (Operators / Punctuation)
  plain: "#E2E8F0",
};

const STAMP_COLORS = {
  teal: { bg: "#DFF4F7", border: "#1F6F84", text: "#144E5E" },
  rose: { bg: "#FDE5EA", border: "#BE2F4A", text: "#881B32" },
  amber: { bg: "#FEF1D8", border: "#B4651D", text: "#7C4210" },
  emerald: { bg: "#DCF5E9", border: "#0E7A53", text: "#095338" },
} as const;

function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 <= edge0) return x >= edge1 ? 1 : 0;
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function getLineTotalChars(line: StarlaCodeLine): number {
  return line.tokens.reduce((acc, tok) => acc + tok.text.length, 0);
}

/**
 * Editor Kode PHP / Laravel dengan estetika 3D Folder Kertas Bertumpuk (Paper-Cut IDE).
 * - Pengetikan sinkron dengan detik lirik lagu.
 * - Kursor menggunakan pernapasan lembut (soft breathing), TANPA kedipan kasar (anti-blink).
 * - Auto-scroll berjalan kontinu dan halus seperti kertas ditarik pelan.
 */
export const PaperCutLaravelIDE: React.FC<PaperCutLaravelIDEProps> = ({
  theme,
  currentSec,
}) => {
  const frame = useCurrentFrame();

  // Gentle 3D card posture (calm breathing drift, zero twitching)
  const cardEnter = smoothstep(0.0, 0.9, currentSec);
  const enterY = interpolate(cardEnter, [0, 1], [36, 0]);
  const tiltX = 1.6 + Math.cos(frame * 0.008) * 1.1;
  const tiltY = -1.1 + Math.sin(frame * 0.007) * 1.4;
  const floatY = Math.sin(frame * 0.014) * 5;

  // Determine active line index and smooth continuous scroll position
  let activeLineIdx = 0;
  let smoothLineProgressSum = 0;
  let latestBadge: {
    label: string;
    tone: "emerald" | "rose" | "amber" | "teal";
    alpha: number;
  } | null = null;

  for (let i = 0; i < STARLA_CODE_LINES.length; i++) {
    const line = STARLA_CODE_LINES[i];
    if (currentSec >= line.startSec) {
      activeLineIdx = i;
    }
    smoothLineProgressSum += smoothstep(
      line.startSec,
      line.startSec + 0.55,
      currentSec
    );

    if (line.badgePop && currentSec >= line.endSec) {
      const stampAlpha = smoothstep(
        line.endSec,
        line.endSec + 0.55,
        currentSec
      );
      latestBadge = {
        label: line.badgePop.label,
        tone: line.badgePop.tone,
        alpha: stampAlpha,
      };
    }
  }

  const totalContentHeight = STARLA_CODE_LINES.length * LINE_HEIGHT + 56;
  const maxScroll = Math.max(0, totalContentHeight - CODE_WELL_VISIBLE_HEIGHT);
  const scrollOffset = Math.min(
    maxScroll,
    Math.max(0, smoothLineProgressSum - SCROLL_TRIGGER_LINES) * LINE_HEIGHT
  );

  // Soft breathing caret opacity (stays between 0.78 and 1.0 — never blinks off!)
  const caretOpacity = 0.89 + 0.11 * Math.sin(frame * 0.075);

  // Smooth progress of the file completion (0..1)
  const codeCompletionPct = Math.min(
    100,
    Math.round(
      (STARLA_CODE_LINES.reduce(
        (acc, line) => acc + smoothstep(line.startSec, line.endSec, currentSec),
        0
      ) /
        STARLA_CODE_LINES.length) *
        100
    )
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 196,
        left: 44,
        right: 44,
        height: 1148,
        perspective: "1600px",
        zIndex: 20,
        opacity: cardEnter,
        transform: `translateY(${enterY + floatY}px)`,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        }}
      >
        {/* Back Kraft Paper Sheet (Layer Z = -26px) */}
        <div
          style={{
            position: "absolute",
            top: 58,
            left: -4,
            right: 10,
            bottom: -12,
            borderRadius: "18px 34px 34px 34px",
            background: theme.cardKraft,
            boxShadow: "0 28px 56px rgba(15, 23, 42, 0.22)",
            transform: "translateZ(-26px) rotate(-0.95deg)",
          }}
        />

        {/* Middle Ivory Paper Sheet (Layer Z = -12px) */}
        <div
          style={{
            position: "absolute",
            top: 54,
            left: 10,
            right: -6,
            bottom: -5,
            borderRadius: "18px 34px 34px 34px",
            background: "#F4EBD9",
            boxShadow: "0 18px 36px rgba(15, 23, 42, 0.16)",
            transform: "translateZ(-12px) rotate(0.6deg)",
          }}
        />

        {/* Top Paper-Cut Manila Folder Tabs */}
        <div
          style={{
            position: "relative",
            zIndex: 4,
            display: "flex",
            alignItems: "flex-end",
            gap: 10,
            paddingLeft: 26,
            height: 52,
          }}
        >
          {/* Active PHP Tab */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 24px 10px",
              borderRadius: "20px 20px 0 0",
              background: theme.cardPaper,
              borderTop: `3px solid ${theme.accent}`,
              borderLeft: "2px solid rgba(255,255,255,0.9)",
              borderRight: "2px solid rgba(15,23,42,0.08)",
              boxShadow: "0 -6px 18px rgba(15, 23, 42, 0.08)",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: theme.accent,
              }}
            />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 16,
                fontWeight: 700,
                color: "#0F172A",
              }}
            >
              SuratCintaUntukStarla.php
            </span>
          </div>

          {/* Secondary Inactive Paper Tab */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "10px 20px 9px",
              borderRadius: "16px 16px 0 0",
              background: "rgba(244, 235, 217, 0.92)",
              border: "1.5px solid rgba(15, 23, 42, 0.08)",
              borderBottom: "none",
              opacity: 0.78,
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 14,
                fontWeight: 600,
                color: "#475569",
              }}
            >
              routes/love.php
            </span>
          </div>

          {/* Third Paper Tab */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "10px 18px 9px",
              borderRadius: "16px 16px 0 0",
              background: "rgba(232, 219, 195, 0.85)",
              border: "1.5px solid rgba(15, 23, 42, 0.06)",
              borderBottom: "none",
              opacity: 0.64,
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 14,
                fontWeight: 600,
                color: "#64748B",
              }}
            >
              Heart.php
            </span>
          </div>
        </div>

        {/* Main Foreground Paper-Cut Card */}
        <div
          style={{
            position: "relative",
            zIndex: 5,
            height: 1096,
            borderRadius: "0 32px 32px 32px",
            background: theme.cardPaper,
            border: "2.5px solid rgba(255, 255, 255, 0.96)",
            boxShadow:
              "0 9px 0 rgba(190, 174, 146, 0.78), 0 28px 54px rgba(15, 23, 42, 0.24), inset 0 2px 0 rgba(255,255,255,0.98)",
            padding: "20px 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Paper Folder Top Breadcrumb & Laravel Badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "4px 6px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ display: "flex", gap: 7 }}>
                <span
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: "50%",
                    background: "#E87166",
                    boxShadow: "inset 0 -2px 0 rgba(0,0,0,0.12)",
                  }}
                />
                <span
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: "50%",
                    background: "#EBB44D",
                    boxShadow: "inset 0 -2px 0 rgba(0,0,0,0.12)",
                  }}
                />
                <span
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: "50%",
                    background: "#4EB584",
                    boxShadow: "inset 0 -2px 0 rgba(0,0,0,0.12)",
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#64748B",
                }}
              >
                app / Services / Love
              </span>
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                borderRadius: 999,
                background: theme.accentSoft,
                border: `1.5px solid ${withAlpha(theme.accent, 0.28)}`,
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: theme.accent,
                }}
              >
                Laravel 11 • PHP 8.3
              </span>
            </div>
          </div>

          {/* Die-Cut Recessed Dark Cardstock Code Well */}
          <div
            style={{
              position: "relative",
              flex: 1,
              borderRadius: 24,
              background: "linear-gradient(172deg, #1B2336 0%, #141A29 100%)",
              border: "2px solid rgba(15, 23, 42, 0.25)",
              boxShadow:
                "inset 0 8px 22px rgba(2, 6, 23, 0.55), inset 0 0 0 1px rgba(255, 255, 255, 0.06)",
              overflow: "hidden",
              padding: "24px 26px",
            }}
          >
            {/* Subtle Top & Bottom Scroll Edge Masks */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 26,
                background:
                  "linear-gradient(180deg, rgba(27,35,54,0.95) 0%, rgba(27,35,54,0) 100%)",
                zIndex: 6,
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: 36,
                background:
                  "linear-gradient(0deg, rgba(20,26,41,0.96) 0%, rgba(20,26,41,0) 100%)",
                zIndex: 6,
                pointerEvents: "none",
              }}
            />

            {/* Scrolling Code Canvas */}
            <div
              style={{
                transform: `translateY(${-scrollOffset}px)`,
                willChange: "transform",
              }}
            >
              {STARLA_CODE_LINES.map((line, index) => {
                const isStarted = currentSec >= line.startSec;
                const totalChars = getLineTotalChars(line);
                const typedFloat =
                  line.endSec <= line.startSec
                    ? totalChars
                    : interpolate(
                        currentSec,
                        [line.startSec, line.endSec],
                        [0, totalChars],
                        {
                          extrapolateLeft: "clamp",
                          extrapolateRight: "clamp",
                        }
                      );

                const typedChars = isStarted ? Math.floor(typedFloat) : 0;
                const isActiveLine = index === activeLineIdx;
                const lineFade = smoothstep(
                  line.startSec,
                  line.startSec + 0.14,
                  currentSec
                );

                // Render tokens clipped cleanly to typedChars
                let remaining = typedChars;
                const renderedTokens: React.ReactNode[] = [];

                for (let tIdx = 0; tIdx < line.tokens.length; tIdx++) {
                  if (remaining <= 0) break;
                  const tok = line.tokens[tIdx];
                  const slice = tok.text.slice(0, remaining);
                  remaining -= slice.length;
                  renderedTokens.push(
                    <span
                      key={tIdx}
                      style={{
                        color: TOKEN_COLORS[tok.kind],
                        fontStyle: tok.kind === "comment" ? "italic" : "normal",
                      }}
                    >
                      {slice}
                    </span>
                  );
                }

                return (
                  <div
                    key={line.lineNumber}
                    style={{
                      height: LINE_HEIGHT,
                      display: "flex",
                      alignItems: "center",
                      borderRadius: 10,
                      padding: "0 10px",
                      backgroundColor: isActiveLine
                        ? "rgba(251, 191, 36, 0.075)"
                        : "transparent",
                      opacity: isStarted ? Math.max(0.25, lineFade) : 0.08,
                    }}
                  >
                    {/* Line Number Gutter */}
                    <span
                      style={{
                        width: 44,
                        flexShrink: 0,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 16.5,
                        fontWeight: isActiveLine ? 700 : 500,
                        color: isActiveLine ? "#FBBF24" : "#4B5975",
                        userSelect: "none",
                        textAlign: "right",
                        paddingRight: 18,
                      }}
                    >
                      {line.lineNumber}
                    </span>

                    {/* Code Line Content + Soft Breathing Caret */}
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 21,
                        fontWeight: 500,
                        lineHeight: `${LINE_HEIGHT}px`,
                        whiteSpace: "pre",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {renderedTokens}

                      {isActiveLine && (
                        <span
                          style={{
                            display: "inline-block",
                            width: 3,
                            height: 24,
                            marginLeft: 2,
                            borderRadius: 2,
                            backgroundColor: "#FBBF24",
                            boxShadow: "0 0 10px rgba(251, 191, 36, 0.55)",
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

          {/* Paper Folder Bottom Status Strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "2px 8px 0",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#475569",
                }}
              >
                Ln {activeLineIdx + 1} / {STARLA_CODE_LINES.length}
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#64748B",
                }}
              >
                UTF-8 • LF
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 14,
                  fontWeight: 700,
                  color: theme.accent,
                }}
              >
                {codeCompletionPct}% Compiled
              </span>
              <div
                style={{
                  width: 110,
                  height: 8,
                  borderRadius: 999,
                  background: "rgba(15, 23, 42, 0.08)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${codeCompletionPct}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: theme.accent,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Floating 3D Paper-Cut Milestone Stamp (Rises smoothly at Laravel milestones) */}
        {latestBadge && (
          <div
            style={{
              position: "absolute",
              right: 22,
              bottom: 66,
              zIndex: 15,
              opacity: latestBadge.alpha,
              transform: `translateZ(30px) translateY(${interpolate(
                latestBadge.alpha,
                [0, 1],
                [18, 0]
              )}px) rotate(-1.5deg)`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "11px 22px",
                borderRadius: 18,
                background: STAMP_COLORS[latestBadge.tone].bg,
                border: `2.5px solid ${STAMP_COLORS[latestBadge.tone].border}`,
                boxShadow:
                  "0 7px 0 rgba(15, 23, 42, 0.16), 0 18px 34px rgba(15, 23, 42, 0.25)",
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: STAMP_COLORS[latestBadge.tone].border,
                }}
              />
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                  fontSize: 18,
                  fontWeight: 800,
                  color: STAMP_COLORS[latestBadge.tone].text,
                  letterSpacing: "-0.01em",
                }}
              >
                {latestBadge.label}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
