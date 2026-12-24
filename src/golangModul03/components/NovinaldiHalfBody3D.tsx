import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import {
  MODUL03_CONFIG,
  M3PhasePalette,
  withAlpha,
} from "../constants/modul03Config";

interface NovinaldiHalfBody3DProps {
  palette: M3PhasePalette;
  audioSrc: string | null;
  hasAudio: boolean;
  variant: "hero" | "mentor";
  rackDim?: number;
}

/**
 * Presenter 3D Setengah Badan & Ringkas dari foto asli `public/images/novinaldi.png` (1024x1536):
 * - Memotong presisi bagian ATAS (~53% tinggi gambar = kepala sampai pinggang / jas bawah)
 *   sehingga TANPA kaki/celana dan ukuran sengaja diperkecil agar area koding sangat lega!
 * - Wajah, kacamata, dasi, senyum, dan postur tubuh 100% asli (tidak diubah).
 */
const HalfBodyCore: React.FC<{
  palette: M3PhasePalette;
  variant: "hero" | "mentor";
  speechEnergy: number;
  bands: number[];
  rackDim: number;
}> = ({ palette, variant, speechEnergy, bands, rackDim }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isHero = variant === "hero";
  const enter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 20, stiffness: 108 },
  });

  // Natural subtle 60fps speaking & breathing motion
  const breathY = Math.sin(frame * 0.025) * (isHero ? 3.5 : 2.2);
  const speakBobY = -speechEnergy * (isHero ? 3.5 : 2.2);
  const swayY = Math.sin(frame * 0.016) * (isHero ? 3.2 : 2.4);
  const tiltX = Math.cos(frame * 0.014) * 1.0;
  const enterY = interpolate(enter, [0, 1], [24, 0]);
  const scaleReact = 1 + speechEnergy * 0.018;

  // Compact half-body dimensions (intentionally small so code shines!)
  // novinaldi.png natural aspect ratio is 1024x1536 => fullH = imgW * 1.5
  const containerW = isHero ? 344 : 238;
  const containerH = isHero ? 404 : 284;
  const imgW = isHero ? 320 : 226;
  const fullImgH = Math.round(imgW * 1.5); // preserves exact 1:1.5 aspect ratio (zero distortion!)
  const cropH = Math.round(fullImgH * 0.54); // top 54% = head to waist/suit hem ONLY!
  const haloSize = isHero ? 290 : 206;

  return (
    <div
      style={{
        position: "relative",
        width: containerW,
        height: containerH,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        perspective: "1400px",
        transformStyle: "preserve-3d",
        opacity: enter * (1 - rackDim * 0.14),
        filter: rackDim > 0.35 ? `blur(${(rackDim * 1.05).toFixed(2)}px)` : undefined,
        flexShrink: 0,
      }}
    >
      {/* Back 3D Glass Ring Glow */}
      <div
        style={{
          position: "absolute",
          bottom: isHero ? 56 : 42,
          width: haloSize,
          height: haloSize,
          borderRadius: "50%",
          background: `radial-gradient(circle at 38% 30%, ${withAlpha(
            palette.accent,
            0.30,
          )} 0%, ${withAlpha(palette.threeSecondary, 0.14)} 52%, transparent 74%)`,
          border: `2.5px solid ${withAlpha(palette.accent, 0.52)}`,
          boxShadow: `0 0 ${20 + speechEnergy * 24}px ${withAlpha(
            palette.accent,
            0.34,
          )}, inset 0 0 24px rgba(255,255,255,0.12)`,
          transform: `translateZ(-32px) scale(${1 + speechEnergy * 0.04})`,
        }}
      />

      {/* Tilted Orbiting Dashed Ring */}
      <div
        style={{
          position: "absolute",
          bottom: isHero ? 150 : 108,
          width: haloSize + 40,
          height: haloSize + 40,
          borderRadius: "50%",
          border: `1.8px dashed ${withAlpha(palette.accent, 0.36)}`,
          transform: `translateZ(-42px) rotateX(70deg) rotateZ(${frame * 0.18}deg)`,
          pointerEvents: "none",
        }}
      />

      {/* 3D Frosted Glass Pedestal Base (waist sits cleanly above pedestal) */}
      <div
        style={{
          position: "absolute",
          bottom: isHero ? 26 : 18,
          width: isHero ? 286 : 204,
          height: isHero ? 48 : 34,
          borderRadius: "50%",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(15,38,52,0.78) 100%)",
          border: `2px solid ${withAlpha(palette.accent, 0.58)}`,
          boxShadow:
            "0 8px 0 rgba(5, 14, 22, 0.72), 0 18px 34px rgba(0, 0, 0, 0.55), inset 0 2px 8px rgba(255,255,255,0.28)",
          transform: "translateZ(-10px)",
        }}
      />

      {/* Volumetric 3D Half-Body Photo Container (exact waist-up crop!) */}
      <div
        style={{
          position: "relative",
          zIndex: 6,
          width: imgW,
          height: cropH,
          marginBottom: isHero ? 44 : 30,
          overflow: "hidden",
          transformStyle: "preserve-3d",
          transform: `translateZ(20px) translateY(${
            enterY + breathY + speakBobY
          }px) scale(${scaleReact}) rotateY(${swayY}deg) rotateX(${tiltX}deg)`,
          transformOrigin: "50% 85%",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, #000 91%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 91%, transparent 100%)",
        }}
      >
        {/* Depth Extrusion Layer 2 (3D thickness silhouette) */}
        <Img
          src={staticFile(MODUL03_CONFIG.portraitPath)}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: imgW,
            height: fullImgH,
            objectFit: "contain",
            objectPosition: "top center",
            transform: "translateZ(-10px) translateX(-4px) translateY(2px)",
            filter: `brightness(0.22) saturate(1.3) drop-shadow(0 0 8px ${withAlpha(
              palette.accent,
              0.42,
            )})`,
            opacity: 0.72,
          }}
        />

        {/* Depth Extrusion Layer 1 */}
        <Img
          src={staticFile(MODUL03_CONFIG.portraitPath)}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: imgW,
            height: fullImgH,
            objectFit: "contain",
            objectPosition: "top center",
            transform: "translateZ(-5px) translateX(-2px) translateY(1px)",
            filter: "brightness(0.4) saturate(1.2)",
            opacity: 0.52,
          }}
        />

        {/* Front Original Photo (100% Untouched Face, Suit, Tie & Posture) */}
        <Img
          src={staticFile(MODUL03_CONFIG.portraitPath)}
          style={{
            position: "relative",
            width: imgW,
            height: fullImgH,
            objectFit: "contain",
            objectPosition: "top center",
            filter: `drop-shadow(0 12px 20px rgba(0, 0, 0, 0.52)) drop-shadow(0 0 10px ${withAlpha(
              palette.accent,
              0.28,
            )})`,
          }}
        />
      </div>

      {/* Compact Audio-Reactive Glass Nameplate */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          zIndex: 12,
          padding: isHero ? "8px 20px" : "6px 14px",
          borderRadius: 999,
          background: "rgba(9, 22, 34, 0.90)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: `1.6px solid ${withAlpha(palette.accent, 0.6)}`,
          boxShadow: "0 5px 0 rgba(4, 12, 20, 0.7), 0 12px 24px rgba(0, 0, 0, 0.45)",
          display: "flex",
          alignItems: "center",
          gap: isHero ? 10 : 7,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 3,
            height: isHero ? 14 : 11,
          }}
        >
          {bands.map((b, idx) => (
            <span
              key={idx}
              style={{
                width: isHero ? 3.5 : 2.5,
                height: Math.round((isHero ? 4 : 3) + b * (isHero ? 10 : 8)),
                borderRadius: 99,
                background: palette.accent,
              }}
            />
          ))}
        </div>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: isHero ? 15.5 : 12.5,
            fontWeight: 800,
            color: "#F8FAFC",
            letterSpacing: "0.03em",
          }}
        >
          NOVINALDI
        </span>
        {isHero && (
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11.5,
              fontWeight: 700,
              color: palette.accent,
            }}
          >
            • GO 1.27
          </span>
        )}
      </div>
    </div>
  );
};

const AudioHalfBody: React.FC<{
  palette: M3PhasePalette;
  audioSrc: string;
  variant: "hero" | "mentor";
  rackDim: number;
}> = ({ palette, audioSrc, variant, rackDim }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);

  let energy = 0;
  const bands = [0.22, 0.3, 0.24, 0.34, 0.22];
  if (audioData) {
    const s = visualizeAudio({ fps, frame, audioData, numberOfSamples: 16 });
    energy = Math.min(1, ((s[1] + s[2] + s[3] + s[4]) / 4) * 3.8);
    for (let i = 0; i < 5; i++) {
      bands[i] = Math.min(1, 0.16 + (s[i + 1] ?? 0) * 4.2);
    }
  }

  return (
    <HalfBodyCore
      palette={palette}
      variant={variant}
      speechEnergy={energy}
      bands={bands}
      rackDim={rackDim}
    />
  );
};

const PreviewHalfBody: React.FC<{
  palette: M3PhasePalette;
  variant: "hero" | "mentor";
  rackDim: number;
}> = ({ palette, variant, rackDim }) => {
  const frame = useCurrentFrame();
  const energy = 0.24 + 0.16 * Math.sin(frame * 0.08);
  const bands = [0, 1, 2, 3, 4].map(
    (i) => 0.26 + 0.22 * Math.abs(Math.sin(frame * 0.065 + i * 0.9)),
  );
  return (
    <HalfBodyCore
      palette={palette}
      variant={variant}
      speechEnergy={energy}
      bands={bands}
      rackDim={rackDim}
    />
  );
};

export const NovinaldiHalfBody3D: React.FC<NovinaldiHalfBody3DProps> = ({
  palette,
  audioSrc,
  hasAudio,
  variant,
  rackDim = 0,
}) => {
  if (hasAudio && audioSrc) {
    return (
      <AudioHalfBody
        palette={palette}
        audioSrc={audioSrc}
        variant={variant}
        rackDim={rackDim}
      />
    );
  }
  return <PreviewHalfBody palette={palette} variant={variant} rackDim={rackDim} />;
};
