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
  MODUL02_CONFIG,
  M2PhasePalette,
  withAlpha,
} from "../constants/modul02Config";

interface NovinaldiVolumetric3DProps {
  palette: M2PhasePalette;
  audioSrc: string | null;
  hasAudio: boolean;
  variant: "hero" | "mentor";
  rackDim?: number;
}

const VolumetricBody: React.FC<{
  palette: M2PhasePalette;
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

  // Gentle organic 60fps presenter motion (preserves 100% original face & posture)
  const breathY = Math.sin(frame * 0.025) * (isHero ? 5.0 : 3.2);
  const speakBobY = -speechEnergy * (isHero ? 4.5 : 3.0);
  const swayY = Math.sin(frame * 0.016) * (isHero ? 3.8 : 2.8);
  const tiltX = Math.cos(frame * 0.014) * 1.1;
  const enterY = interpolate(enter, [0, 1], [34, 0]);
  const scaleReact = 1 + speechEnergy * (isHero ? 0.018 : 0.022);

  const imgW = isHero ? 520 : 326;
  const imgH = isHero ? 680 : 458;
  const haloSize = isHero ? 480 : 300;

  return (
    <div
      style={{
        position: "relative",
        width: isHero ? 560 : 344,
        height: isHero ? 740 : 500,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        perspective: "1500px",
        transformStyle: "preserve-3d",
        opacity: enter * (1 - rackDim * 0.16),
        filter: rackDim > 0.35 ? `blur(${(rackDim * 1.15).toFixed(2)}px)` : undefined,
        flexShrink: 0,
      }}
    >
      {/* Back 3D Glass Ring & Studio Rim Glow */}
      <div
        style={{
          position: "absolute",
          bottom: isHero ? 96 : 62,
          width: haloSize,
          height: haloSize,
          borderRadius: "50%",
          background: `radial-gradient(circle at 38% 30%, ${withAlpha(
            palette.accent,
            0.28,
          )} 0%, ${withAlpha(palette.threeSecondary, 0.14)} 52%, transparent 74%)`,
          border: `3px solid ${withAlpha(palette.accent, 0.48)}`,
          boxShadow: `0 0 ${26 + speechEnergy * 32}px ${withAlpha(
            palette.accent,
            0.34,
          )}, inset 0 0 32px rgba(255,255,255,0.12)`,
          transform: `translateZ(-38px) scale(${1 + speechEnergy * 0.04})`,
        }}
      />

      {/* Tilted Orbiting Frosted Ring */}
      <div
        style={{
          position: "absolute",
          bottom: isHero ? 260 : 185,
          width: haloSize + 58,
          height: haloSize + 58,
          borderRadius: "50%",
          border: `2px dashed ${withAlpha(palette.accent, 0.34)}`,
          transform: `translateZ(-50px) rotateX(68deg) rotateZ(${frame * 0.18}deg)`,
          pointerEvents: "none",
        }}
      />

      {/* 3D Frosted Glass Pedestal Base */}
      <div
        style={{
          position: "absolute",
          bottom: isHero ? 36 : 24,
          width: isHero ? 430 : 284,
          height: isHero ? 74 : 50,
          borderRadius: "50%",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(15,38,52,0.75) 100%)",
          border: `2px solid ${withAlpha(palette.accent, 0.55)}`,
          boxShadow: `0 12px 0 rgba(5, 14, 22, 0.72), 0 28px 46px rgba(0, 0, 0, 0.55), inset 0 2px 10px rgba(255,255,255,0.28)`,
          transform: "translateZ(-12px)",
        }}
      />

      {/* Volumetric 3D Photo Container: Multi-Layer Extrusion + Original novinaldi.png */}
      <div
        style={{
          position: "relative",
          zIndex: 6,
          width: imgW,
          height: imgH,
          marginBottom: isHero ? 56 : 36,
          transformStyle: "preserve-3d",
          transform: `translateZ(26px) translateY(${
            enterY + breathY + speakBobY
          }px) scale(${scaleReact}) rotateY(${swayY}deg) rotateX(${tiltX}deg)`,
          transformOrigin: "50% 80%",
        }}
      >
        {/* Depth Extrusion Back Silhouette 2 (creates authentic 3D thickness) */}
        <Img
          src={staticFile(MODUL02_CONFIG.portraitPath)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "bottom center",
            transform: "translateZ(-12px) translateX(-5px) translateY(2px)",
            filter: "brightness(0.18) saturate(1.4) drop-shadow(0 0 8px rgba(34,211,238,0.4))",
            opacity: 0.72,
          }}
        />

        {/* Depth Extrusion Mid Silhouette 1 */}
        <Img
          src={staticFile(MODUL02_CONFIG.portraitPath)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "bottom center",
            transform: "translateZ(-6px) translateX(-2px) translateY(1px)",
            filter: "brightness(0.35) sepia(0.25) hue-rotate(155deg)",
            opacity: 0.6,
          }}
        />

        {/* Original Front Photo: 100% Untouched Face, Glasses, Smile & Posture */}
        <Img
          src={staticFile(MODUL02_CONFIG.portraitPath)}
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "bottom center",
            filter: `drop-shadow(0 18px 28px rgba(0, 0, 0, 0.55)) drop-shadow(0 0 12px ${withAlpha(
              palette.accent,
              0.28,
            )})`,
          }}
        />
      </div>

      {/* Audio-Reactive Glass Nameplate */}
      <div
        style={{
          position: "absolute",
          bottom: isHero ? 4 : 0,
          zIndex: 12,
          padding: isHero ? "10px 26px" : "8px 18px",
          borderRadius: 999,
          background: "rgba(9, 22, 34, 0.88)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: `1.8px solid ${withAlpha(palette.accent, 0.6)}`,
          boxShadow: `0 6px 0 rgba(4, 12, 20, 0.7), 0 16px 30px rgba(0, 0, 0, 0.45)`,
          display: "flex",
          alignItems: "center",
          gap: isHero ? 12 : 9,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 3.5,
            height: isHero ? 18 : 14,
          }}
        >
          {bands.map((b, idx) => (
            <span
              key={idx}
              style={{
                width: isHero ? 4 : 3,
                height: Math.round((isHero ? 5 : 4) + b * (isHero ? 13 : 10)),
                borderRadius: 99,
                background: palette.accent,
              }}
            />
          ))}
        </div>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: isHero ? 18 : 14.5,
            fontWeight: 800,
            color: "#F8FAFC",
            letterSpacing: "0.03em",
          }}
        >
          NOVINALDI
        </span>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: isHero ? 13 : 11,
            fontWeight: 700,
            color: palette.accent,
          }}
        >
          {isHero ? "• MENTOR GO" : "GO 1.27"}
        </span>
      </div>
    </div>
  );
};

const AudioReactiveVolumetric: React.FC<{
  palette: M2PhasePalette;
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
    <VolumetricBody
      palette={palette}
      variant={variant}
      speechEnergy={energy}
      bands={bands}
      rackDim={rackDim}
    />
  );
};

const PreviewVolumetric: React.FC<{
  palette: M2PhasePalette;
  variant: "hero" | "mentor";
  rackDim: number;
}> = ({ palette, variant, rackDim }) => {
  const frame = useCurrentFrame();
  const energy = 0.24 + 0.16 * Math.sin(frame * 0.08);
  const bands = [0, 1, 2, 3, 4].map(
    (i) => 0.26 + 0.22 * Math.abs(Math.sin(frame * 0.065 + i * 0.9)),
  );
  return (
    <VolumetricBody
      palette={palette}
      variant={variant}
      speechEnergy={energy}
      bands={bands}
      rackDim={rackDim}
    />
  );
};

export const NovinaldiVolumetric3D: React.FC<NovinaldiVolumetric3DProps> = ({
  palette,
  audioSrc,
  hasAudio,
  variant,
  rackDim = 0,
}) => {
  if (hasAudio && audioSrc) {
    return (
      <AudioReactiveVolumetric
        palette={palette}
        audioSrc={audioSrc}
        variant={variant}
        rackDim={rackDim}
      />
    );
  }
  return <PreviewVolumetric palette={palette} variant={variant} rackDim={rackDim} />;
};
