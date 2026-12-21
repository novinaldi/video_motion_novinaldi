import React from "react";
import { Volume2 } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, GRADIENTS, SHADOW } from "../../constants/theme";
import { SUBTITLES, VIDEO } from "../../constants/timeline";

export const SubtitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active =
    SUBTITLES.find((s) => frame >= s.from && frame < s.to) ??
    SUBTITLES[SUBTITLES.length - 1];

  const localFrame = Math.max(0, frame - active.from);
  const chunkDur = Math.max(1, active.to - active.from);

  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const progress = interpolate(localFrame, [0, chunkDur], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const words = active.text.split(" ");

  return (
    <div
      style={{
        position: "absolute",
        bottom: 42,
        left: 48,
        right: 48,
        height: 390,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          borderRadius: 40,
          border: "2.5px solid #BAE6FD",
          boxShadow: SHADOW.card,
          padding: "32px 42px 36px 42px",
          transform: `translateY(${(1 - pop) * 18}px) scale(${0.96 + 0.04 * pop})`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top mini header inside subtitle card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "#E0F2FE",
              color: "#0284C7",
              padding: "6px 18px",
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            <Volume2 size={22} strokeWidth={2.6} />
            <span>Novinaldi — Solusi POS</span>
          </div>

          {/* Animated soundwave bars */}
          <div style={{ display: "flex", alignItems: "center", gap: 5, height: 24 }}>
            {[0, 1, 2, 3, 4].map((b) => {
              const h = 8 + Math.abs(Math.sin((frame + b * 7) / 4)) * 16;
              return (
                <div
                  key={b}
                  style={{
                    width: 5,
                    height: h,
                    borderRadius: 99,
                    background: GRADIENTS.primary,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Subtitle text with highlighted keywords */}
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            lineHeight: 1.38,
            color: COLORS.textMain,
            textAlign: "center",
          }}
        >
          {words.map((word, idx) => {
            const isHighlighted = active.highlights.some((h) =>
              h.toLowerCase().split(" ").includes(word.toLowerCase().replace(/[—,.!?]/g, "")) ||
              word.toLowerCase().includes(h.toLowerCase())
            );
            const wordRevealFrame = Math.floor((idx / words.length) * (chunkDur * 0.72));
            const isSpoken = localFrame >= wordRevealFrame;

            return (
              <span
                key={idx}
                style={{
                  display: "inline-block",
                  marginRight: 10,
                  padding: isHighlighted ? "1px 10px" : "0",
                  borderRadius: 12,
                  backgroundColor: isHighlighted
                    ? isSpoken
                      ? "#E0F2FE"
                      : "#F0F7FF"
                    : "transparent",
                  color: isHighlighted
                    ? COLORS.primary
                    : isSpoken
                      ? COLORS.textMain
                      : COLORS.textMuted,
                  fontWeight: isHighlighted ? 800 : 700,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        {/* Bottom chunk progress bar */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 8,
            backgroundColor: "#E0F2FE",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              background: GRADIENTS.primary,
            }}
          />
        </div>
      </div>

      {/* Tiny global progress indicator at very bottom */}
      <div
        style={{
          position: "absolute",
          bottom: -20,
          left: 40,
          right: 40,
          height: 6,
          borderRadius: 999,
          backgroundColor: "#E0F2FE",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${(frame / VIDEO.durationInFrames) * 100}%`,
            height: "100%",
            background: GRADIENTS.primary,
          }}
        />
      </div>
    </div>
  );
};
