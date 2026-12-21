import React from "react";
import {
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { THEME } from "../../constants/theme";
import {
  CbtCameraKeyframe,
  CbtCallout,
  CbtCursorStep,
  CbtSfxEvent,
} from "../constants/cbtScenesData";
import { AnimatedCursor } from "../../components/mockup/AnimatedCursor";

interface InteractiveScreenshotStageProps {
  screenshot: string;
  url: string;
  accentColor: string;
  cameraKeyframes: CbtCameraKeyframe[];
  cursorKeyframes: CbtCursorStep[];
  callouts: CbtCallout[];
  sfxEvents: CbtSfxEvent[];
  shakeAtFrame?: number;
}

export const InteractiveScreenshotStage: React.FC<
  InteractiveScreenshotStageProps
> = ({
  screenshot,
  url,
  accentColor,
  cameraKeyframes,
  cursorKeyframes,
  callouts,
  sfxEvents,
  shakeAtFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animasi browser card
  const entrance = spring({
    frame: frame - 3,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const cardScale = interpolate(entrance, [0, 1], [0.92, 1]);
  const cardY = interpolate(entrance, [0, 1], [36, 0]);
  const cardOpacity = interpolate(entrance, [0, 1], [0, 1]);

  // Shake effect jika ada peringatan kritis (misal Scene 11 Auto-Submit)
  let shakeX = 0;
  let shakeY = 0;
  if (shakeAtFrame !== undefined && frame >= shakeAtFrame && frame < shakeAtFrame + 28) {
    const dt = frame - shakeAtFrame;
    const decay = Math.exp(-dt * 0.14);
    shakeX = Math.sin(dt * 1.9) * 14 * decay;
    shakeY = Math.cos(dt * 2.3) * 8 * decay;
  }

  // Hitung zoom & focus camera berdasarkan keyframes
  let camScale = 1.0;
  let focusX = 50;
  let focusY = 50;

  if (cameraKeyframes.length > 0) {
    const first = cameraKeyframes[0];
    const last = cameraKeyframes[cameraKeyframes.length - 1];
    camScale = first.scale;
    focusX = first.focusX;
    focusY = first.focusY;

    if (frame >= last.frame) {
      camScale = last.scale;
      focusX = last.focusX;
      focusY = last.focusY;
    } else {
      for (let i = 0; i < cameraKeyframes.length - 1; i++) {
        const k0 = cameraKeyframes[i];
        const k1 = cameraKeyframes[i + 1];
        if (frame >= k0.frame && frame <= k1.frame) {
          const easing = Easing.inOut(Easing.cubic);
          camScale = interpolate(frame, [k0.frame, k1.frame], [k0.scale, k1.scale], {
            easing,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          focusX = interpolate(frame, [k0.frame, k1.frame], [k0.focusX, k1.focusX], {
            easing,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          focusY = interpolate(frame, [k0.frame, k1.frame], [k0.focusY, k1.focusY], {
            easing,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          break;
        }
      }
    }
  }

  // Gabungkan sfxEvents dengan sfx dari callouts
  const allSfx: Array<{ frame: number; type: string; volume: number }> = [
    ...sfxEvents.map((e) => ({
      frame: e.frame,
      type: e.type,
      volume: e.volume ?? 0.55,
    })),
    ...callouts
      .filter((c) => Boolean(c.sfx))
      .map((c) => ({
        frame: c.startFrame,
        type: c.sfx!,
        volume: 0.52,
      })),
  ];

  const cardWidth = 988;
  const titleBarHeight = 52;
  const maxViewportHeight = 760;

  return (
    <div style={{ position: "relative", width: cardWidth, margin: "0 auto" }}>
      {/* Audio SFX Sequences untuk setiap pergerakan UI & klik */}
      {allSfx.map((sfx, idx) => (
        <Sequence
          key={`sfx-${idx}-${sfx.frame}`}
          from={Math.max(0, sfx.frame)}
          durationInFrames={60}
        >
          <Audio
            src={staticFile(`audio/cbt_sfx/${sfx.type}.wav`)}
            volume={sfx.volume}
          />
        </Sequence>
      ))}

      {/* Browser Mockup Frame */}
      <div
        style={{
          width: cardWidth,
          borderRadius: 24,
          overflow: "hidden",
          background: "#0B1120",
          border: `2px solid ${accentColor}55`,
          boxShadow: `0 28px 65px rgba(0, 0, 0, 0.78), 0 0 38px ${accentColor}28`,
          transform: `translate(${shakeX}px, ${cardY + shakeY}px) scale(${cardScale})`,
          opacity: cardOpacity,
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
            padding: "0 18px",
            gap: 14,
            zIndex: 10,
          }}
        >
          {/* macOS Window Buttons */}
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: THEME.colors.macRed,
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: THEME.colors.macYellow,
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: THEME.colors.macGreen,
              }}
            />
          </div>

          {/* Address Bar */}
          <div
            style={{
              flex: 1,
              height: 32,
              borderRadius: 10,
              background: "rgba(15, 23, 42, 0.80)",
              border: "1px solid rgba(255, 255, 255, 0.10)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "0 14px",
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke={THEME.colors.emeraldLight}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                color: "#CBD5E1",
                fontWeight: 600,
                letterSpacing: "0.01em",
              }}
            >
              {url}
            </span>
          </div>

          {/* Live Feature Badge */}
          <div
            style={{
              padding: "4px 12px",
              borderRadius: 8,
              background: `${accentColor}22`,
              border: `1px solid ${accentColor}66`,
              color: accentColor,
              fontFamily: "'Inter', sans-serif",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            CBT LIVE
          </div>
        </div>

        {/* Browser Viewport: Shrink-wraps screenshot so callouts & cursor match exact UI pixels */}
        <div
          style={{
            width: cardWidth,
            maxHeight: maxViewportHeight,
            minHeight: 420,
            position: "relative",
            overflow: "hidden",
            background:
              "radial-gradient(circle at 50% 45%, #172033 0%, #090F1E 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "14px 12px",
            boxSizing: "border-box",
          }}
        >
          {/* Container yang di-zoom bersama screenshot, callouts, dan cursor */}
          <div
            style={{
              position: "relative",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              maxWidth: "100%",
              maxHeight: maxViewportHeight - 28,
              transform: `scale(${camScale})`,
              transformOrigin: `${focusX}% ${focusY}%`,
              willChange: "transform",
            }}
          >
            {/* Image-hugging wrapper agar % callout dan cursor 100% akurat */}
            <div
              style={{
                position: "relative",
                display: "inline-block",
                lineHeight: 0,
                borderRadius: 12,
                boxShadow: "0 14px 40px rgba(0, 0, 0, 0.55)",
              }}
            >
              <Img
                src={staticFile(screenshot)}
                style={{
                  maxWidth: cardWidth - 24,
                  maxHeight: maxViewportHeight - 28,
                  width: "auto",
                  height: "auto",
                  display: "block",
                  borderRadius: 12,
                }}
              />

              {/* Callout Highlights */}
              {callouts.map((c, idx) => {
                if (frame < c.startFrame || frame > c.endFrame) return null;
                const localF = frame - c.startFrame;
                const popIn = spring({
                  frame: localF,
                  fps,
                  config: { damping: 12, stiffness: 180 },
                });
                const fadeOut = interpolate(
                  frame,
                  [c.endFrame - 12, c.endFrame],
                  [1, 0],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                const pulse = 1 + Math.sin(localF * 0.22) * 0.015;
                const alignRight = c.x > 58;
                const labelInside = c.y < 14;

                return (
                  <div
                    key={`callout-${idx}`}
                    style={{
                      position: "absolute",
                      left: `${c.x}%`,
                      top: `${c.y}%`,
                      width: `${c.w}%`,
                      height: `${c.h}%`,
                      borderRadius: 12,
                      border: `3.5px solid ${c.color}`,
                      backgroundColor: `${c.color}1E`,
                      boxShadow: `0 0 24px ${c.color}88, inset 0 0 14px ${c.color}33`,
                      transform: `scale(${popIn * pulse})`,
                      opacity: Math.min(popIn, fadeOut),
                      pointerEvents: "none",
                      zIndex: 20,
                    }}
                  >
                    {/* Floating Label Pill (anti-clipping) */}
                    <div
                      style={{
                        position: "absolute",
                        top: labelInside ? 6 : -32,
                        left: alignRight ? "auto" : 4,
                        right: alignRight ? 4 : "auto",
                        padding: "5px 14px",
                        borderRadius: 999,
                        background: c.color,
                        color: "#0F172A",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 13,
                        fontWeight: 900,
                        lineHeight: 1.2,
                        whiteSpace: "nowrap",
                        boxShadow: `0 6px 16px rgba(0,0,0,0.45)`,
                      }}
                    >
                      {c.label}
                    </div>
                  </div>
                );
              })}

              {/* Animated Cursor */}
              {cursorKeyframes.length > 0 && (
                <AnimatedCursor
                  keyframes={cursorKeyframes}
                  color={accentColor}
                />
              )}
            </div>
          </div>

          {/* Subtle Inner Vignette Overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              boxShadow: "inset 0 0 36px rgba(15, 23, 42, 0.28)",
              pointerEvents: "none",
              zIndex: 25,
            }}
          />
        </div>
      </div>
    </div>
  );
};
