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

interface PaperCutCharacter3DProps {
  imagePath: string;
  audioSrc: string | null;
  hasAudio: boolean;
  variant: "hero" | "dock";
  accentHex: string;
  flipHorizontal?: boolean;
}

const CharacterVisual: React.FC<
  PaperCutCharacter3DProps & { speechEnergy: number }
> = ({
  imagePath,
  variant,
  accentHex,
  speechEnergy,
  flipHorizontal = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 13, stiffness: 110 },
  });

  const isHero = variant === "hero";
  const breathY = Math.sin(frame * 0.055) * (isHero ? 6 : 3.5);
  const floatTiltY = Math.sin(frame * 0.035) * (isHero ? 5 : 4);
  const talkTiltZ =
    Math.sin(frame * 0.14) * (0.8 + speechEnergy * 2.1) * (isHero ? 1 : 0.8);
  const scaleReact = 1 + speechEnergy * 0.035;
  const enterY = interpolate(enter, [0, 1], [60, 0]);
  const enterScale = interpolate(enter, [0, 1], [0.82, 1]);

  if (isHero) {
    return (
      <div
        style={{
          position: "relative",
          width: 470,
          height: 550,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          transformStyle: "preserve-3d",
          perspective: "1200px",
        }}
      >
        {/* Circular Paper-Cut Halo Disc Behind Character */}
        <div
          style={{
            position: "absolute",
            bottom: 36,
            zIndex: 1,
            width: 410,
            height: 410,
            borderRadius: "50%",
            background: `radial-gradient(circle at 35% 30%, #FFFFFF 0%, ${accentHex}26 65%, ${accentHex}44 100%)`,
            border: `5px solid ${accentHex}75`,
            boxShadow: `0 12px 0 rgba(15,23,42,0.12), 0 28px 48px rgba(15,23,42,0.28), 0 0 ${
              28 + speechEnergy * 34
            }px ${accentHex}44`,
            transform: `scale(${1 + speechEnergy * 0.06})`,
            opacity: enter,
          }}
        />

        {/* Ground Craft Pedestal Disc */}
        <div
          style={{
            position: "absolute",
            bottom: 8,
            zIndex: 2,
            width: 370,
            height: 68,
            borderRadius: "50%",
            background: "linear-gradient(180deg, #EADBC0 0%, #CBB794 100%)",
            border: "3px solid #FFFDF8",
            boxShadow:
              "0 10px 0 #A79270, 0 22px 34px rgba(15, 23, 42, 0.35)",
            opacity: enter,
          }}
        />

        {/* 3D Die-Cut Character Figurine clipped smoothly to curved paper pocket */}
        <div
          style={{
            position: "relative",
            zIndex: 3,
            width: 420,
            height: 530,
            marginBottom: 38,
            borderRadius: "0 0 210px 210px",
            overflow: "hidden",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            transform: `translateZ(32px) translateY(${enterY + breathY}px) scale(${
              enterScale * scaleReact
            }) rotateY(${floatTiltY}deg) rotateZ(${talkTiltZ}deg) scaleX(${
              flipHorizontal ? -1 : 1
            })`,
            opacity: enter,
            filter: "drop-shadow(0 16px 18px rgba(15, 23, 42, 0.34))",
          }}
        >
          <Img
            src={staticFile(imagePath)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "bottom center",
            }}
          />
        </div>
      </div>
    );
  }

  // Docked Mode (Left of Subtitle Card)
  return (
    <div
      style={{
        position: "relative",
        width: 214,
        height: 236,
        flexShrink: 0,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
    >
      {/* Back Layered Paper Shadow Circle */}
      <div
        style={{
          position: "absolute",
          bottom: 4,
          width: 196,
          height: 196,
          borderRadius: "50%",
          background: "#DFCFAF",
          transform: "translate(6px, 8px)",
          boxShadow: "0 14px 28px rgba(15, 23, 42, 0.28)",
        }}
      />

      {/* Circular Craft Paper Window */}
      <div
        style={{
          position: "relative",
          width: 196,
          height: 196,
          borderRadius: "50%",
          background: `radial-gradient(circle at 40% 30%, #FFFDF8 0%, ${accentHex}24 100%)`,
          border: `4px solid ${accentHex}`,
          boxShadow: `0 7px 0 rgba(15, 23, 42, 0.16), 0 0 ${
            16 + speechEnergy * 28
          }px ${accentHex}55, inset 0 6px 14px rgba(15, 23, 42, 0.12)`,
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          transform: `scale(${enterScale * (1 + speechEnergy * 0.04)})`,
          opacity: enter,
        }}
      >
        <div
          style={{
            width: 198,
            height: 264,
            transform: `translateY(${8 + breathY}px) rotateY(${floatTiltY}deg) rotateZ(${talkTiltZ}deg) scaleX(${
              flipHorizontal ? -1 : 1
            })`,
            filter: "drop-shadow(0 10px 14px rgba(15, 23, 42, 0.34))",
          }}
        >
          <Img
            src={staticFile(imagePath)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "top center",
            }}
          />
        </div>
      </div>

      {/* Tiny Paper Name Tag Pill */}
      <div
        style={{
          position: "absolute",
          bottom: -4,
          padding: "4px 14px",
          borderRadius: 999,
          background: accentHex,
          border: "2px solid #FFFDF8",
          boxShadow: "0 4px 10px rgba(15, 23, 42, 0.28)",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 13,
          fontWeight: 900,
          color: "#FFFFFF",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        Novinaldi
      </div>
    </div>
  );
};

const AudioReactiveCharacter: React.FC<
  PaperCutCharacter3DProps & { audioSrc: string }
> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(props.audioSrc);

  let speechEnergy = 0;
  if (audioData) {
    const spectrum = visualizeAudio({
      fps,
      frame,
      audioData,
      numberOfSamples: 16,
    });
    const avg =
      spectrum.reduce((sum, v) => sum + v, 0) / Math.max(1, spectrum.length);
    speechEnergy = Math.min(1, Math.pow(avg, 0.65) * 1.9);
  }

  return <CharacterVisual {...props} speechEnergy={speechEnergy} />;
};

export const PaperCutCharacter3D: React.FC<PaperCutCharacter3DProps> = (
  props
) => {
  if (props.hasAudio && props.audioSrc) {
    return <AudioReactiveCharacter {...props} audioSrc={props.audioSrc} />;
  }
  return <CharacterVisual {...props} speechEnergy={0} />;
};
