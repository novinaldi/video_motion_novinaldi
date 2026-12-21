import React from "react";
import {
  Img,
  getStaticFiles,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import {
  GOLANG_CONFIG,
  GoPhasePalette,
  GoPoseId,
  withAlpha,
} from "../constants/golangConfig";

interface GoPresenter3DProps {
  pose: GoPoseId;
  palette: GoPhasePalette;
  audioSrc: string | null;
  hasAudio: boolean;
  variant: "hero" | "dock";
}

const PresenterVisual: React.FC<{
  pose: GoPoseId;
  palette: GoPhasePalette;
  variant: "hero" | "dock";
  speechEnergy: number;
  bandEnergies: number[];
}> = ({ pose, palette, variant, speechEnergy, bandEnergies }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 115 },
  });

  const posePath = GOLANG_CONFIG.poses[pose];
  const has3DPoseAsset = getStaticFiles().some((f) => f.name === posePath);

  const isHero = variant === "hero";
  const breathY = Math.sin(frame * 0.045) * (isHero ? 5.5 : 3.2);
  const talkBobY = -speechEnergy * (isHero ? 5.5 : 3.5);
  const swayY =
    Math.sin(frame * 0.025) * (isHero ? 4.2 : 3.4) +
    Math.sin(frame * 0.12) * speechEnergy * 2.2;
  const tiltZ =
    Math.sin(frame * 0.032) * 0.9 +
    Math.sin(frame * 0.16) * speechEnergy * 1.1;
  const scaleReact = 1 + speechEnergy * (isHero ? 0.026 : 0.032);

  const enterY = interpolate(enter, [0, 1], [36, 0]);
  const enterScale = interpolate(enter, [0, 1], [0.88, 1]);

  if (isHero) {
    return (
      <div
        style={{
          position: "relative",
          width: 480,
          height: 550,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          perspective: "1400px",
          transformStyle: "preserve-3d",
          flexShrink: 0,
        }}
      >
        {/* 3D Frosted Glass Halo Ring behind Character */}
        <div
          style={{
            position: "absolute",
            top: 26,
            width: 430,
            height: 430,
            borderRadius: "50%",
            background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.88) 0%, ${withAlpha(
              palette.orb1,
              0.22,
            )} 58%, ${withAlpha(palette.accent, 0.30)} 100%)`,
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "4px solid rgba(255,255,255,0.90)",
            boxShadow: `0 12px 0 ${withAlpha(
              palette.accent,
              0.26,
            )}, 0 28px 54px rgba(15,23,42,0.18), 0 0 ${
              20 + speechEnergy * 28
            }px ${withAlpha(palette.accent, 0.42)}`,
            transform: `translateZ(-30px) scale(${1 + speechEnergy * 0.04})`,
            opacity: enter,
          }}
        />

        {/* Secondary Tilted Paper-Cut Ring */}
        <div
          style={{
            position: "absolute",
            top: 12,
            width: 454,
            height: 454,
            borderRadius: "50%",
            border: `2px dashed ${withAlpha(palette.accent, 0.35)}`,
            transform: `translateZ(-46px) rotateZ(${frame * 0.25}deg)`,
            opacity: enter * 0.75,
          }}
        />

        {/* 3D Frosted Glass Pedestal Disc */}
        <div
          style={{
            position: "absolute",
            bottom: 32,
            width: 400,
            height: 66,
            borderRadius: "50%",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(226,238,244,0.86) 100%)",
            border: "2.5px solid rgba(255,255,255,0.96)",
            boxShadow: `0 10px 0 ${palette.kraftShadow}, 0 24px 38px rgba(15,23,42,0.22)`,
            opacity: enter,
          }}
        />

        {/* 3D Character Figurine OR Layered 3D Glass-Paper Portrait Medallion */}
        {has3DPoseAsset ? (
          <div
            style={{
              position: "relative",
              zIndex: 4,
              width: 424,
              height: 492,
              marginBottom: 60,
              borderRadius: "212px 212px 190px 190px",
              overflow: "hidden",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              transform: `translateZ(34px) translateY(${
                enterY + breathY + talkBobY
              }px) scale(${enterScale * scaleReact}) rotateY(${swayY}deg) rotateZ(${tiltZ}deg)`,
              transformOrigin: "50% 72%",
              opacity: enter,
              filter: "drop-shadow(0 18px 22px rgba(15, 23, 42, 0.24))",
            }}
          >
            <Img
              src={staticFile(posePath)}
              style={{
                width: "96%",
                height: "96%",
                objectFit: "contain",
                objectPosition: "bottom center",
              }}
            />
          </div>
        ) : (
          <div
            style={{
              position: "relative",
              zIndex: 4,
              width: 356,
              height: 356,
              marginBottom: 92,
              borderRadius: "50%",
              padding: 12,
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.72) 100%)",
              border: `3px solid ${withAlpha(palette.accent, 0.55)}`,
              boxShadow: `0 12px 0 ${palette.kraftShadow}, 0 26px 46px rgba(15,23,42,0.22), inset 0 2px 6px rgba(255,255,255,0.95)`,
              transform: `translateZ(34px) translateY(${
                enterY + breathY + talkBobY
              }px) scale(${enterScale * scaleReact}) rotateY(${swayY}deg) rotateZ(${tiltZ}deg)`,
              opacity: enter,
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                overflow: "hidden",
                border: "4px solid #FFFDF8",
                background: palette.accentSoft,
              }}
            >
              <Img
                src={staticFile(GOLANG_CONFIG.fallbackPortrait)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 28%",
                  transform: "scale(1.52)",
                  transformOrigin: "50% 34%",
                }}
              />
            </div>
          </div>
        )}

        {/* Audio-Reactive Glass Name Pill */}
        <div
          style={{
            position: "absolute",
            bottom: 4,
            zIndex: 10,
            padding: "9px 24px",
            borderRadius: 999,
            background: "rgba(255, 253, 249, 0.92)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: `2px solid ${withAlpha(palette.accent, 0.45)}`,
            boxShadow: `0 6px 0 ${palette.kraftShadow}, 0 14px 28px rgba(15,23,42,0.18)`,
            display: "flex",
            alignItems: "center",
            gap: 12,
            opacity: enter,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 3.5, height: 18 }}>
            {bandEnergies.map((energy, idx) => (
              <span
                key={idx}
                style={{
                  width: 4,
                  height: Math.round(6 + energy * 12),
                  borderRadius: 99,
                  background: palette.accent,
                }}
              />
            ))}
          </div>
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 17,
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: "0.04em",
            }}
          >
            NOVINALDI • MENTOR GO
          </span>
        </div>
      </div>
    );
  }

  // Dock mode (right sidebar panel in Scenes 2..8)
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 295,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        perspective: "1000px",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Back Frosted Glass Halo */}
      <div
        style={{
          position: "absolute",
          top: 8,
          width: 228,
          height: 228,
          borderRadius: "50%",
          background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.92) 0%, ${withAlpha(
            palette.orb1,
            0.22,
          )} 68%, ${withAlpha(palette.accent, 0.25)} 100%)`,
          border: `3px solid rgba(255,255,255,0.92)`,
          boxShadow: `0 8px 0 ${palette.kraftShadow}, 0 18px 34px rgba(15,23,42,0.16), 0 0 ${
            14 + speechEnergy * 20
          }px ${withAlpha(palette.accent, 0.36)}`,
          transform: `translateZ(-18px) scale(${1 + speechEnergy * 0.045})`,
          opacity: enter,
        }}
      />

      {/* Mini 3D Frosted Glass Pedestal Disc */}
      <div
        style={{
          position: "absolute",
          bottom: 24,
          width: 230,
          height: 40,
          borderRadius: "50%",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(226,238,244,0.85) 100%)",
          border: "2px solid rgba(255,255,255,0.96)",
          boxShadow: `0 6px 0 ${palette.kraftShadow}, 0 14px 24px rgba(15,23,42,0.16)`,
          opacity: enter,
        }}
      />

      {has3DPoseAsset ? (
        <div
          style={{
            position: "relative",
            zIndex: 4,
            width: 224,
            height: 244,
            marginBottom: 40,
            borderRadius: "112px 112px 104px 104px",
            overflow: "hidden",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            transform: `translateZ(20px) translateY(${
              enterY + breathY + talkBobY
            }px) scale(${enterScale * scaleReact}) rotateY(${swayY}deg) rotateZ(${tiltZ}deg)`,
            opacity: enter,
            filter: "drop-shadow(0 12px 16px rgba(15, 23, 42, 0.22))",
          }}
        >
          <Img
            src={staticFile(posePath)}
            style={{
              width: "96%",
              height: "96%",
              objectFit: "contain",
              objectPosition: "bottom center",
            }}
          />
        </div>
      ) : (
        <div
          style={{
            position: "relative",
            zIndex: 4,
            width: 204,
            height: 204,
            marginBottom: 44,
            borderRadius: "50%",
            padding: 7,
            background: "rgba(255, 255, 255, 0.92)",
            border: `2.5px solid ${withAlpha(palette.accent, 0.55)}`,
            boxShadow: `0 8px 0 ${palette.kraftShadow}, 0 16px 32px rgba(15,23,42,0.18)`,
            transform: `translateZ(20px) translateY(${
              enterY + breathY + talkBobY
            }px) scale(${enterScale * scaleReact}) rotateY(${swayY}deg) rotateZ(${tiltZ}deg)`,
            opacity: enter,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              overflow: "hidden",
              border: "3px solid #FFFDF8",
            }}
          >
            <Img
              src={staticFile(GOLANG_CONFIG.fallbackPortrait)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 28%",
                transform: "scale(1.56)",
                transformOrigin: "50% 34%",
              }}
            />
          </div>
        </div>
      )}

      {/* Dock Name Pill */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          padding: "7px 18px",
          borderRadius: 999,
          background: "rgba(255, 253, 249, 0.94)",
          border: `1.8px solid ${withAlpha(palette.accent, 0.42)}`,
          boxShadow: `0 5px 0 ${palette.kraftShadow}, 0 10px 20px rgba(15,23,42,0.14)`,
          display: "flex",
          alignItems: "center",
          gap: 10,
          opacity: enter,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 3, height: 15 }}>
          {bandEnergies.map((energy, idx) => (
            <span
              key={idx}
              style={{
                width: 3.5,
                height: Math.round(5 + energy * 10),
                borderRadius: 99,
                background: palette.accent,
              }}
            />
          ))}
        </div>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 15,
            fontWeight: 800,
            color: "#0F172A",
          }}
        >
          Novinaldi
        </span>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            fontWeight: 700,
            color: palette.accent,
          }}
        >
          GO
        </span>
      </div>
    </div>
  );
};

const AudioReactivePresenter: React.FC<{
  pose: GoPoseId;
  palette: GoPhasePalette;
  audioSrc: string;
  variant: "hero" | "dock";
}> = ({ pose, palette, audioSrc, variant }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);

  let speechEnergy = 0;
  const bands = [0.22, 0.3, 0.26, 0.32, 0.2];
  if (audioData) {
    const samples = visualizeAudio({
      fps,
      frame,
      audioData,
      numberOfSamples: 16,
    });
    const avg =
      (samples[1] + samples[2] + samples[3] + samples[4] + samples[5]) / 5;
    speechEnergy = Math.min(1, avg * 3.8);
    for (let i = 0; i < 5; i++) {
      bands[i] = Math.min(1, 0.16 + (samples[i + 1] ?? 0) * 4.2);
    }
  }

  return (
    <PresenterVisual
      pose={pose}
      palette={palette}
      variant={variant}
      speechEnergy={speechEnergy}
      bandEnergies={bands}
    />
  );
};

const PreviewPresenter: React.FC<{
  pose: GoPoseId;
  palette: GoPhasePalette;
  variant: "hero" | "dock";
}> = ({ pose, palette, variant }) => {
  const frame = useCurrentFrame();
  const speechEnergy = 0.22 + 0.14 * Math.sin(frame * 0.14);
  const bands = [0, 1, 2, 3, 4].map(
    (i) => 0.24 + 0.22 * Math.abs(Math.sin(frame * 0.12 + i * 0.85)),
  );
  return (
    <PresenterVisual
      pose={pose}
      palette={palette}
      variant={variant}
      speechEnergy={speechEnergy}
      bandEnergies={bands}
    />
  );
};

export const GoPresenter3D: React.FC<GoPresenter3DProps> = ({
  pose,
  palette,
  audioSrc,
  hasAudio,
  variant,
}) => {
  if (hasAudio && audioSrc) {
    return (
      <AudioReactivePresenter
        pose={pose}
        palette={palette}
        audioSrc={audioSrc}
        variant={variant}
      />
    );
  }
  return <PreviewPresenter pose={pose} palette={palette} variant={variant} />;
};
