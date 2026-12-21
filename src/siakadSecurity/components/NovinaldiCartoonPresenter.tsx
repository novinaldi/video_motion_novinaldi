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
  SIAKAD_SECURITY_CONFIG,
  SiakadOrientation,
  SiakadPose,
} from "../constants/siakadSecurityConfig";

interface NovinaldiCartoonPresenterProps {
  pose: SiakadPose;
  audioSrc: string | null;
  hasAudio: boolean;
  variant: "hero" | "dock";
  orientation: SiakadOrientation;
  accentHex?: string;
}

const PresenterInner: React.FC<{
  pose: SiakadPose;
  variant: "hero" | "dock";
  orientation: SiakadOrientation;
  accentHex: string;
  speechEnergy: number;
}> = ({ pose, variant, orientation, accentHex, speechEnergy }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 14, stiffness: 115 },
  });

  const isHero = variant === "hero";
  const imagePath = SIAKAD_SECURITY_CONFIG.poses[pose];

  const breathY = Math.sin(frame * 0.05) * (isHero ? 5 : 3);
  const talkBobY = -speechEnergy * (isHero ? 6.5 : 4);
  const swayRotateY =
    Math.sin(frame * 0.032) * (isHero ? 5 : 4) +
    Math.sin(frame * 0.14) * speechEnergy * 3.5;
  const scaleReact = 1 + speechEnergy * (isHero ? 0.03 : 0.04);

  const enterY = interpolate(enter, [0, 1], [44, 0]);
  const enterScale = interpolate(enter, [0, 1], [0.86, 1]);

  if (isHero) {
    const boxSize = orientation === "portrait" ? 450 : 420;
    return (
      <div
        style={{
          position: "relative",
          width: boxSize,
          height: boxSize + 50,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          perspective: "1400px",
          flexShrink: 0,
        }}
      >
        {/* Golden Papercut Halo Ring */}
        <div
          style={{
            position: "absolute",
            bottom: 34,
            width: boxSize - 30,
            height: boxSize - 30,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${accentHex}33 0%, rgba(234, 88, 12, 0.14) 55%, transparent 72%)`,
            border: `3px dashed ${accentHex}66`,
            transform: `scale(${1 + speechEnergy * 0.05}) rotate(${frame * 0.25}deg)`,
          }}
        />

        {/* Pedestal Papercut 3D */}
        <div
          style={{
            position: "absolute",
            bottom: 12,
            width: boxSize - 70,
            height: 38,
            borderRadius: "50%",
            background:
              "linear-gradient(180deg, rgba(245, 158, 11, 0.32) 0%, rgba(24, 10, 4, 0.92) 100%)",
            border: `1.5px solid ${accentHex}66`,
            boxShadow: "0 14px 32px rgba(0,0,0,0.65)",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            transform: `translateY(${enterY + breathY + talkBobY}px) scale(${enterScale * scaleReact}) rotateY(${swayRotateY}deg)`,
            opacity: enter,
          }}
        >
          <Img
            src={staticFile(imagePath)}
            style={{
              width: boxSize - 40,
              height: "auto",
              maxHeight: boxSize + 20,
              objectFit: "contain",
              filter: "drop-shadow(0 18px 28px rgba(0, 0, 0, 0.65))",
            }}
          />
        </div>
      </div>
    );
  }

  // Dock mode (sisi kiri di samping subtitle/konten)
  const dockSize = orientation === "portrait" ? 210 : 230;
  return (
    <div
      style={{
        position: "relative",
        width: dockSize,
        height: dockSize + 24,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          bottom: 8,
          width: dockSize - 18,
          height: dockSize - 18,
          borderRadius: 28,
          background:
            "linear-gradient(155deg, rgba(44, 18, 6, 0.94) 0%, rgba(16, 6, 2, 0.96) 100%)",
          border: `2px solid ${accentHex}88`,
          boxShadow: `0 12px 26px rgba(0,0,0,0.55), 0 0 24px ${accentHex}28`,
          transform: `scale(${1 + speechEnergy * 0.035})`,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          transform: `translateY(${enterY + breathY + talkBobY}px) scale(${enterScale * scaleReact}) rotateY(${swayRotateY}deg)`,
          opacity: enter,
        }}
      >
        <Img
          src={staticFile(imagePath)}
          style={{
            width: dockSize - 14,
            height: "auto",
            maxHeight: dockSize + 20,
            objectFit: "contain",
            filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.6))",
          }}
        />
      </div>

      {/* Name Pill */}
      <div
        style={{
          position: "absolute",
          bottom: -4,
          zIndex: 3,
          padding: "4px 12px",
          borderRadius: 999,
          background: "linear-gradient(90deg, #EA580C 0%, #F59E0B 100%)",
          color: "#0B0401",
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "0.04em",
          boxShadow: "0 4px 12px rgba(0,0,0,0.45)",
          whiteSpace: "nowrap",
        }}
      >
        Novinaldi
      </div>
    </div>
  );
};

const AudioReactiveWrapper: React.FC<{
  pose: SiakadPose;
  audioSrc: string;
  variant: "hero" | "dock";
  orientation: SiakadOrientation;
  accentHex: string;
}> = ({ pose, audioSrc, variant, orientation, accentHex }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);

  let speechEnergy = 0;
  if (audioData) {
    const spectrum = visualizeAudio({
      fps,
      frame,
      audioData,
      numberOfSamples: 16,
    });
    const avg =
      spectrum.slice(1, 8).reduce((acc, v) => acc + v, 0) / Math.max(1, 7);
    speechEnergy = Math.min(1, avg * 2.8);
  }

  return (
    <PresenterInner
      pose={pose}
      variant={variant}
      orientation={orientation}
      accentHex={accentHex}
      speechEnergy={speechEnergy}
    />
  );
};

export const NovinaldiCartoonPresenter: React.FC<
  NovinaldiCartoonPresenterProps
> = ({
  pose,
  audioSrc,
  hasAudio,
  variant,
  orientation,
  accentHex = SIAKAD_SECURITY_CONFIG.colors.goldBright,
}) => {
  const frame = useCurrentFrame();

  if (hasAudio && audioSrc) {
    return (
      <AudioReactiveWrapper
        pose={pose}
        audioSrc={audioSrc}
        variant={variant}
        orientation={orientation}
        accentHex={accentHex}
      />
    );
  }

  const idlePulse = Math.max(0, Math.sin(frame * 0.12)) * 0.35;
  return (
    <PresenterInner
      pose={pose}
      variant={variant}
      orientation={orientation}
      accentHex={accentHex}
      speechEnergy={idlePulse}
    />
  );
};
