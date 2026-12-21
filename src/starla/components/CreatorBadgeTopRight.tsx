import React from "react";
import {
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { STARLA_CONFIG, StarlaActTheme } from "../constants/starlaConfig";
import { withAlpha } from "../utils/starlaTheme";

interface CreatorBadgeTopRightProps {
  theme: StarlaActTheme;
}

/**
 * Badge profil Novinaldi di sudut kanan atas (top-right corner).
 * Menggunakan foto public/images/novinaldi.jfif dalam bingkai paper-cut 3D bertumpuk
 * yang tenang dan bebas kedipan.
 */
export const CreatorBadgeTopRight: React.FC<CreatorBadgeTopRightProps> = ({
  theme,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Silky-smooth entrance during the first 0.8s (no overshoot bounce)
  const enter = interpolate(frame, [0, Math.round(fps * 0.85)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const translateY = interpolate(enter, [0, 1], [-18, 0]);
  const gentleFloatY = Math.sin(frame * 0.018) * 2.5;

  return (
    <div
      style={{
        position: "absolute",
        top: 42,
        right: 42,
        zIndex: 40,
        opacity: enter,
        transform: `translateY(${translateY + gentleFloatY}px)`,
        perspective: "900px",
      }}
    >
      <div
        style={{
          position: "relative",
          transformStyle: "preserve-3d",
          transform: `rotateY(-2.5deg) rotateX(1.5deg)`,
        }}
      >
        {/* Back Kraft Paper Cardstock Sheet */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: "translate(6px, 7px) rotate(1.6deg)",
            borderRadius: 999,
            background: theme.cardKraft,
            boxShadow: "0 12px 26px rgba(15, 23, 42, 0.20)",
          }}
        />

        {/* Foreground Ivory Paper Pill */}
        <div
          style={{
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "9px 22px 9px 10px",
            borderRadius: 999,
            background: theme.cardPaper,
            border: `2.5px solid ${withAlpha(theme.accent, 0.28)}`,
            boxShadow:
              "0 6px 0 rgba(190, 174, 146, 0.72), 0 14px 28px rgba(15, 23, 42, 0.16), inset 0 2px 0 rgba(255,255,255,0.95)",
          }}
        >
          {/* Circular Layered Paper Frame with novinaldi.jfif */}
          <div
            style={{
              position: "relative",
              width: 72,
              height: 72,
              borderRadius: "50%",
              padding: 3.5,
              background: `linear-gradient(145deg, ${theme.accent} 0%, #E7A950 100%)`,
              boxShadow: "0 4px 10px rgba(15, 23, 42, 0.18)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                overflow: "hidden",
                backgroundColor: "#FFFDF8",
                border: "2.5px solid #FFFDF8",
              }}
            >
              <Img
                src={staticFile(STARLA_CONFIG.profileImagePath)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 6%",
                  transform: "scale(1.62)",
                  transformOrigin: "50% 10%",
                }}
              />
            </div>
          </div>

          {/* Creator Name & Role */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 3,
              paddingRight: 2,
            }}
          >
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 25,
                fontWeight: 900,
                color: "#0F172A",
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
              }}
            >
              {STARLA_CONFIG.creatorName}
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12.5,
                fontWeight: 700,
                color: theme.accent,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {STARLA_CONFIG.creatorRole}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
