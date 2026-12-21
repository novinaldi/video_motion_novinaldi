import React from "react";
import {
  interpolate,
  interpolateColors,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { STARLA_CONFIG, StarlaActTheme } from "../constants/starlaConfig";
import { STARLA_LYRICS, StarlaLyricPhrase } from "../constants/starlaTimeline";
import { withAlpha } from "../utils/starlaTheme";

interface PaperCutLyricRibbonProps {
  theme: StarlaActTheme;
  currentSec: number;
  totalDurationSec: number;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 <= edge0) return x >= edge1 ? 1 : 0;
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function formatClock(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/**
 * Kartu Lirik Paper-Cut 3D di bagian bawah video:
 * - Sinkronisasi lirik kata demi kata menggunakan transisi warna tinta halus (tanpa blink).
 * - Menampilkan pratinjau baris berikutnya secara tenang.
 * - Equalizer ombak kertas akustik yang di-smooth across frames agar mengalir lembut.
 */
export const PaperCutLyricRibbon: React.FC<PaperCutLyricRibbonProps> = ({
  theme,
  currentSec,
  totalDurationSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(staticFile(STARLA_CONFIG.audioPath));

  // Locate active lyric phrase and next preview phrase
  let activeIdx = 0;
  for (let i = 0; i < STARLA_LYRICS.length; i++) {
    if (currentSec >= STARLA_LYRICS[i].startSec) {
      activeIdx = i;
    }
  }

  const activePhrase: StarlaLyricPhrase = STARLA_LYRICS[activeIdx];
  const nextPhrase: StarlaLyricPhrase | null =
    activeIdx + 1 < STARLA_LYRICS.length ? STARLA_LYRICS[activeIdx + 1] : null;

  // Smooth fade-glide on phrase change (no abrupt blink)
  const phraseEnter = smoothstep(
    activePhrase.startSec,
    activePhrase.startSec + 0.32,
    currentSec
  );
  const phraseY = interpolate(phraseEnter, [0, 1], [10, 0]);

  // Multi-frame smoothed acoustic equalizer bars (28 bars, symmetrical & balanced across vocal/guitar range)
  const barCount = 28;
  const smoothedBars = new Array<number>(barCount).fill(0.18);
  if (audioData) {
    const sampleOffsets = [0, 2, 4, 6];
    const binCount = 64;
    const accumulated = new Array<number>(binCount).fill(0);

    for (const off of sampleOffsets) {
      const spectrum = visualizeAudio({
        fps,
        frame: Math.max(0, frame - off),
        audioData,
        numberOfSamples: binCount,
      });
      for (let i = 0; i < binCount; i++) {
        accumulated[i] += spectrum[i] ?? 0;
      }
    }

    // Symmetrical center-weighted mapping across musical bins 0..15
    const half = barCount / 2;
    for (let b = 0; b < barCount; b++) {
      const distFromCenter = Math.abs(b - (half - 0.5)) / half; // 0 at center, ~1 at edges
      const binIdx = Math.min(15, Math.floor(distFromCenter * 13));
      const avg = accumulated[binIdx] / sampleOffsets.length;
      const freqBoost = 1.6 + binIdx * 0.45;
      smoothedBars[b] = Math.min(1, 0.16 + avg * freqBoost);
    }
  } else {
    for (let b = 0; b < barCount; b++) {
      smoothedBars[b] = 0.24 + 0.12 * Math.sin(frame * 0.06 + b * 0.4);
    }
  }

  const songProgressPct = Math.min(
    100,
    Math.max(0, (currentSec / Math.max(1, totalDurationSec)) * 100)
  );

  const floatY = Math.sin(frame * 0.015 + 1.2) * 3.5;

  return (
    <div
      style={{
        position: "absolute",
        left: 44,
        right: 44,
        bottom: 44,
        height: 486,
        perspective: "1400px",
        zIndex: 25,
        transform: `translateY(${floatY}px)`,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: "rotateX(1.2deg)",
        }}
      >
        {/* Back Kraft Paper Card */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: "translate(9px, 11px) rotate(0.95deg) translateZ(-18px)",
            borderRadius: 32,
            background: theme.cardKraft,
            boxShadow: "0 20px 42px rgba(15, 23, 42, 0.24)",
          }}
        />

        {/* Foreground Ivory Paper Lyric Card */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: 32,
            background: `linear-gradient(168deg, ${theme.cardPaper} 0%, #F7EFE2 100%)`,
            border: `2.5px solid ${withAlpha(theme.accent, 0.25)}`,
            boxShadow:
              "0 9px 0 rgba(190, 174, 146, 0.82), 0 24px 44px rgba(15, 23, 42, 0.24), inset 0 2px 0 rgba(255,255,255,0.96)",
            padding: "24px 34px 28px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            overflow: "hidden",
          }}
        >
          {/* Decorative Paper Washi-Tape Ribbon at Top Center */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "32%",
              right: "32%",
              height: 7,
              borderRadius: "0 0 10px 10px",
              background: theme.accent,
              opacity: 0.88,
            }}
          />

          {/* Top Row: Section Pill & Song Clock */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                padding: "7px 18px",
                borderRadius: 999,
                background: theme.accentSoft,
                border: `1.5px solid ${withAlpha(theme.accent, 0.28)}`,
              }}
            >
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                  fontSize: 15,
                  fontWeight: 800,
                  color: theme.accent,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                ♪ {activePhrase.sectionTag}
              </span>
            </div>

            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 16,
                fontWeight: 700,
                color: "#64748B",
              }}
            >
              {formatClock(currentSec)} / {formatClock(totalDurationSec)}
            </span>
          </div>

          {/* Center Row: Word-by-Word Smooth Lyric + Next Line Preview */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 14,
              opacity: phraseEnter,
              transform: `translateY(${phraseY}px)`,
            }}
          >
            {/* Active Lyric Line */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px 14px",
                maxWidth: 900,
              }}
            >
              {activePhrase.words.map((w, idx) => {
                const wordProgress = smoothstep(
                  w.startSec - 0.14,
                  w.startSec + 0.18,
                  currentSec
                );
                const isBeingSungNow =
                  currentSec >= w.startSec && currentSec <= w.endSec;
                const activeEnvelope = isBeingSungNow
                  ? smoothstep(w.startSec - 0.08, w.startSec + 0.14, currentSec)
                  : 0;

                const targetColor = w.highlight ? theme.accent : "#0F172A";
                const color = interpolateColors(
                  wordProgress,
                  [0, 1],
                  ["#64748B", targetColor]
                );
                const liftY = -2.5 * activeEnvelope;
                const scale = 1 + 0.045 * activeEnvelope;

                return (
                  <span
                    key={`${activePhrase.id}-${idx}`}
                    style={{
                      fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                      fontSize: 44,
                      fontWeight: 800,
                      lineHeight: 1.24,
                      letterSpacing: "-0.02em",
                      color,
                      transform: `translateY(${liftY}px) scale(${scale})`,
                      display: "inline-block",
                      borderBottom: w.highlight
                        ? `3px solid ${withAlpha(
                            theme.accent,
                            wordProgress * 0.42
                          )}`
                        : "3px solid transparent",
                      paddingBottom: 2,
                    }}
                  >
                    {w.word}
                  </span>
                );
              })}
            </div>

            {/* Calm Preview of Next Lyric Line */}
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 23,
                fontWeight: 600,
                color: "#64748B",
                opacity: nextPhrase ? 0.68 : 0.5,
                letterSpacing: "-0.01em",
              }}
            >
              {nextPhrase
                ? `Berikutnya: "${nextPhrase.words
                    .map((w) => w.word)
                    .join(" ")}"`
                : "Surat Cinta Untuk Starla • Laravel Edition"}
            </div>
          </div>

          {/* Bottom Row: Smooth Paper-Cut Acoustic Wave + Song Progress Track */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            {/* Smoothed Acoustic Paper Bars */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                gap: 8,
                height: 44,
              }}
            >
              {smoothedBars.map((val, idx) => (
                <div
                  key={idx}
                  style={{
                    width: 14,
                    height: Math.round(8 + val * 34),
                    borderRadius: 999,
                    background:
                      idx / barCount <= songProgressPct / 100
                        ? theme.accent
                        : withAlpha(theme.accent, 0.24),
                    boxShadow: "0 2px 4px rgba(15, 23, 42, 0.08)",
                  }}
                />
              ))}
            </div>

            {/* Song Progress Ribbon */}
            <div
              style={{
                width: "100%",
                height: 7,
                borderRadius: 999,
                background: "rgba(15, 23, 42, 0.08)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${songProgressPct}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${theme.accent} 0%, #E7A950 100%)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
