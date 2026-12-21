import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";
import { MODUL11_CONFIG } from "../constants/modul11Config";
import { Modul11Accent, Modul11PartMeta } from "../constants/modul11Data";
import { MODUL11_SUBTITLES } from "../utils/modul11Audio";
import { DynamicCaption } from "./DynamicCaption";

loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});
loadJetBrains("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const ACCENT_HEX: Record<Modul11Accent, string> = {
  blue: MODUL11_CONFIG.colors.royalBlue,
  indigo: MODUL11_CONFIG.colors.indigo,
  rose: MODUL11_CONFIG.colors.laravelRose,
  emerald: MODUL11_CONFIG.colors.emerald,
  amber: MODUL11_CONFIG.colors.amber,
};

interface LightStage3DProps {
  part: Modul11PartMeta;
  globalProgress: number;
  children: React.ReactNode;
}

export const LightStage3D: React.FC<LightStage3DProps> = ({
  part,
  globalProgress,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accentHex = ACCENT_HEX[part.accent];

  const headerEnter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const headlineY = interpolate(headerEnter, [0, 1], [24, 0]);
  const blob1X = Math.sin(frame * 0.015) * 60;
  const blob1Y = Math.cos(frame * 0.012) * 50;
  const blob2X = Math.cos(frame * 0.014) * 70;
  const blob2Y = Math.sin(frame * 0.018) * 60;

  const subEntry = MODUL11_SUBTITLES[String(part.id)];
  const words = subEntry?.words ?? [];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: MODUL11_CONFIG.colors.bgBase,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Latar Pastel Terang + Soft Mesh Blobs */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(160deg, #F8FAFC 0%, #EFF6FF 45%, #F5F3FF 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -160 + blob1Y,
          left: -140 + blob1X,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentHex}24 0%, transparent 70%)`,
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 120 + blob2Y,
          right: -180 + blob2X,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.16) 0%, transparent 70%)",
          filter: "blur(35px)",
        }}
      />

      {/* Subtle Architectural Dot Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(15, 23, 42, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "36px 36px",
          opacity: 0.55,
        }}
      />

      {/* Top Progress Hairline */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: `${Math.min(100, Math.max(0, globalProgress * 100))}%`,
          height: 8,
          background: `linear-gradient(90deg, ${MODUL11_CONFIG.colors.royalBlue}, ${accentHex})`,
          zIndex: 80,
        }}
      />

      {/* Top Navigation & Branding Bar (Tanpa tulisan Scene) */}
      <div
        style={{
          position: "relative",
          zIndex: 30,
          padding: "48px 54px 0",
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Course Pill */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "rgba(255, 255, 255, 0.92)",
              border: "1.5px solid rgba(15, 23, 42, 0.08)",
              boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
              padding: "10px 20px",
              borderRadius: 99,
            }}
          >
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                backgroundColor: accentHex,
              }}
            />
            <span
              style={{
                fontSize: 16,
                fontWeight: 800,
                color: MODUL11_CONFIG.colors.textPrimary,
                letterSpacing: "0.04em",
              }}
            >
              {part.topicPill}
            </span>
          </div>

          {/* Creator Mini Pill */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "rgba(255, 255, 255, 0.92)",
              border: "1.5px solid rgba(15, 23, 42, 0.08)",
              boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
              padding: "6px 16px 6px 8px",
              borderRadius: 99,
            }}
          >
            <Img
              src={staticFile(MODUL11_CONFIG.profileImagePath)}
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                objectFit: "cover",
                border: `2px solid ${accentHex}`,
              }}
            />
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: MODUL11_CONFIG.colors.textSecondary,
              }}
            >
              Novinaldi, M.Kom
            </span>
          </div>
        </div>

        {/* Headline & Subline */}
        <div
          style={{
            transform: `translateY(${headlineY}px)`,
            opacity: headerEnter,
            textAlign: "center",
            padding: "4px 12px 0",
          }}
        >
          <h1
            style={{
              fontSize: 52,
              fontWeight: 800,
              color: MODUL11_CONFIG.colors.textPrimary,
              margin: "0 0 8px 0",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            {part.headline}
          </h1>
          <p
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: MODUL11_CONFIG.colors.textMuted,
              margin: 0,
              lineHeight: 1.35,
            }}
          >
            {part.subline}
          </p>
        </div>
      </div>

      {/* Main 3D Content Stage */}
      <div
        style={{
          position: "relative",
          zIndex: 20,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px 54px 250px",
          height: "100%",
        }}
      >
        {children}
      </div>

      {/* Dynamic Phrase Caption (Hanya 3-4 kata per tampilan) */}
      <div
        style={{
          position: "absolute",
          bottom: 66,
          left: "50%",
          transform: "translateX(-50%)",
          width: 960,
          zIndex: 60,
        }}
      >
        <DynamicCaption
          words={words}
          highlights={part.highlights}
          accentHex={accentHex}
        />
      </div>
    </AbsoluteFill>
  );
};
