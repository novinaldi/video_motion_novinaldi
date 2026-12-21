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
import { MODUL13_CONFIG } from "../constants/modul13Config";
import { Modul13Pose } from "../constants/modul13Data";

interface AlgrafikaPresenter3DProps {
  pose: Modul13Pose;
  audioSrc: string | null;
  hasAudio: boolean;
  variant?: "hero" | "dock";
  accentHex?: string;
  isDarkStage?: boolean;
}

const PresenterVisual: React.FC<{
  pose: Modul13Pose;
  variant: "hero" | "dock";
  accentHex: string;
  isDarkStage: boolean;
  speechEnergy: number;
  lowBand: number;
  midBand: number;
  highBand: number;
}> = ({
  pose,
  variant,
  accentHex,
  isDarkStage,
  speechEnergy,
  lowBand,
  midBand,
  highBand,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 14, stiffness: 112 },
  });

  const isHero = variant === "hero";
  const imagePath = MODUL13_CONFIG.poses[pose];

  // Gerakan organik 3D saat presenter menjelaskan materi
  const breathY = Math.sin(frame * 0.052) * (isHero ? 5.5 : 3.2);
  const talkBobY = -speechEnergy * (isHero ? 7.0 : 4.2);
  const swayRotateY =
    Math.sin(frame * 0.032) * (isHero ? 5.5 : 4.5) +
    Math.sin(frame * 0.14) * speechEnergy * 3.5;
  const tiltRotateZ =
    Math.sin(frame * 0.04) * 1.1 +
    Math.sin(frame * 0.22) * speechEnergy * 1.8;
  const scaleReact = 1 + speechEnergy * (isHero ? 0.032 : 0.042);

  const enterY = interpolate(enter, [0, 1], [46, 0]);
  const enterScale = interpolate(enter, [0, 1], [0.84, 1]);

  if (isHero) {
    return (
      <div
        style={{
          position: "relative",
          width: 520,
          height: 590,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          perspective: "1400px",
          transformStyle: "preserve-3d",
          flexShrink: 0,
        }}
      >
        {/* Audio-Reactive 3D Studio Halo Ring */}
        <div
          style={{
            position: "absolute",
            bottom: 52,
            width: 465,
            height: 465,
            borderRadius: "50%",
            background: isDarkStage
              ? `radial-gradient(circle at 38% 30%, rgba(30,41,59,0.92) 0%, ${accentHex}40 70%, transparent 100%)`
              : `radial-gradient(circle at 35% 28%, #FFFFFF 0%, ${accentHex}24 66%, ${accentHex}44 100%)`,
            border: `5px solid ${accentHex}80`,
            boxShadow: `0 12px 0 ${accentHex}33, 0 28px 54px rgba(15,23,42,0.22), 0 0 ${
              24 + speechEnergy * 38
            }px ${accentHex}55`,
            transform: `scale(${1 + speechEnergy * 0.06})`,
            opacity: enter,
          }}
        />

        {/* 3D Clay Pedestal Disc */}
        <div
          style={{
            position: "absolute",
            bottom: 14,
            width: 410,
            height: 72,
            borderRadius: "50%",
            background: isDarkStage
              ? "linear-gradient(180deg, #334155 0%, #1E293B 100%)"
              : "linear-gradient(180deg, #FFFFFF 0%, #DBEAFE 100%)",
            border: "3px solid rgba(255,255,255,0.9)",
            boxShadow: `0 10px 0 ${
              isDarkStage ? "#0F172A" : "#93C5FD"
            }, 0 22px 36px rgba(15, 23, 42, 0.28)`,
            opacity: enter,
          }}
        />

        {/* Character Pop-Out 3D Figurine */}
        <div
          style={{
            position: "relative",
            zIndex: 3,
            width: 455,
            height: 555,
            marginBottom: 42,
            borderRadius: "0 0 222px 222px",
            overflow: "hidden",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            transform: `translateZ(36px) translateY(${
              enterY + breathY + talkBobY
            }px) scale(${enterScale * scaleReact}) rotateY(${swayRotateY}deg) rotateZ(${tiltRotateZ}deg)`,
            transformOrigin: "50% 72%",
            opacity: enter,
            filter: "drop-shadow(0 18px 22px rgba(15, 23, 42, 0.30))",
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

        {/* Equalizer Name Badge Pill */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            zIndex: 10,
            padding: "8px 22px",
            borderRadius: 999,
            background: "#0F172A",
            border: "2.5px solid #FFFFFF",
            boxShadow: `0 6px 0 ${accentHex}, 0 14px 26px rgba(15, 23, 42, 0.32)`,
            display: "flex",
            alignItems: "center",
            gap: 10,
            opacity: enter,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 3.5,
              height: 18,
            }}
          >
            {[lowBand, midBand, speechEnergy, highBand].map((lvl, idx) => {
              const boosted = lvl > 0.008 ? Math.pow(lvl, 0.55) : 0;
              const h = Math.max(4, Math.min(18, 4 + boosted * 18));
              return (
                <span
                  key={idx}
                  style={{
                    width: 3.5,
                    height: h,
                    borderRadius: 99,
                    background: "#38BDF8",
                    display: "inline-block",
                  }}
                />
              );
            })}
          </div>
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 16,
              fontWeight: 900,
              letterSpacing: "0.06em",
              color: "#FFFFFF",
            }}
          >
            NOVINALDI • DOSEN
          </span>
        </div>
      </div>
    );
  }

  // Dock Mode: Berlabuh di kiri bar subtitle dengan efek karakter 3D pop-out
  return (
    <div
      style={{
        position: "relative",
        width: 224,
        height: 244,
        flexShrink: 0,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        perspective: "1000px",
      }}
    >
      {/* Back 3D Extruded Shadow Disc */}
      <div
        style={{
          position: "absolute",
          bottom: 10,
          width: 204,
          height: 204,
          borderRadius: 46,
          background: isDarkStage ? "#1E293B" : "#CBD5E1",
          transform: "translate(5px, 8px)",
          boxShadow: "0 14px 28px rgba(15, 23, 42, 0.25)",
        }}
      />

      {/* Studio Clay Portal Frame */}
      <div
        style={{
          position: "relative",
          width: 204,
          height: 204,
          marginBottom: 10,
          borderRadius: 46,
          background: isDarkStage
            ? `radial-gradient(circle at 40% 25%, #1E293B 0%, #0F172A 100%)`
            : `radial-gradient(circle at 38% 24%, #FFFFFF 0%, ${accentHex}24 100%)`,
          border: `4px solid ${isDarkStage ? "#38BDF8" : accentHex}`,
          boxShadow: `0 0 ${16 + speechEnergy * 28}px ${
            isDarkStage ? "#38BDF8" : accentHex
          }55, inset 0 6px 14px rgba(255, 255, 255, 0.55)`,
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          transform: `scale(${enterScale * scaleReact})`,
          opacity: enter,
        }}
      >
        <div
          style={{
            width: 190,
            height: 220,
            marginBottom: -30,
            transform: `translateY(${10 + breathY + talkBobY}px) rotateY(${swayRotateY}deg) rotateZ(${tiltRotateZ}deg)`,
            transformOrigin: "50% 60%",
            filter: "drop-shadow(0 10px 14px rgba(15, 23, 42, 0.30))",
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

      {/* Equalizer Name Pill */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          zIndex: 8,
          padding: "5px 14px",
          borderRadius: 999,
          background: "#0F172A",
          border: "2px solid #FFFFFF",
          boxShadow: `0 4px 0 ${
            isDarkStage ? "#38BDF8" : accentHex
          }, 0 8px 18px rgba(15, 23, 42, 0.35)`,
          display: "flex",
          alignItems: "center",
          gap: 7,
          opacity: enter,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 2.5,
            height: 13,
          }}
        >
          {[lowBand, midBand, speechEnergy, highBand].map((lvl, idx) => {
            const boosted = lvl > 0.008 ? Math.pow(lvl, 0.55) : 0;
            const h = Math.max(3, Math.min(13, 3 + boosted * 13));
            return (
              <span
                key={idx}
                style={{
                  width: 3,
                  height: h,
                  borderRadius: 99,
                  background: isDarkStage ? "#38BDF8" : "#60A5FA",
                  display: "inline-block",
                }}
              />
            );
          })}
        </div>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 12.5,
            fontWeight: 900,
            letterSpacing: "0.06em",
            color: "#FFFFFF",
          }}
        >
          NOVINALDI
        </span>
      </div>
    </div>
  );
};

const AudioReactivePresenter: React.FC<
  AlgrafikaPresenter3DProps & { audioSrc: string }
> = ({ audioSrc, pose, variant = "dock", accentHex = "#2563EB", isDarkStage = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);

  let amplitude = 0;
  let lowBand = 0;
  let midBand = 0;
  let highBand = 0;

  if (audioData) {
    const samples = visualizeAudio({
      fps,
      frame,
      audioData,
      numberOfSamples: 16,
    });
    if (samples && samples.length > 0) {
      lowBand = (samples[0] + samples[1]) / 2;
      midBand = (samples[2] + samples[3] + samples[4]) / 3;
      highBand = (samples[5] + samples[6] + samples[7]) / 3;
      amplitude = lowBand * 0.35 + midBand * 0.45 + highBand * 0.2;
    }
  }

  const speechEnergy = Math.min(
    1,
    Math.max(0, amplitude > 0.008 ? Math.pow(amplitude, 0.58) * 1.9 : 0)
  );

  return (
    <PresenterVisual
      pose={pose}
      variant={variant}
      accentHex={accentHex}
      isDarkStage={isDarkStage}
      speechEnergy={speechEnergy}
      lowBand={lowBand}
      midBand={midBand}
      highBand={highBand}
    />
  );
};

const FallbackPresenter: React.FC<AlgrafikaPresenter3DProps> = ({
  pose,
  variant = "dock",
  accentHex = "#2563EB",
  isDarkStage = false,
}) => {
  const frame = useCurrentFrame();
  const wave = Math.abs(Math.sin(frame * 0.28)) * 0.4;
  return (
    <PresenterVisual
      pose={pose}
      variant={variant}
      accentHex={accentHex}
      isDarkStage={isDarkStage}
      speechEnergy={wave}
      lowBand={wave * 0.9}
      midBand={wave * 1.1}
      highBand={wave * 0.7}
    />
  );
};

export const AlgrafikaPresenter3D: React.FC<AlgrafikaPresenter3DProps> = (
  props
) => {
  if (props.hasAudio && props.audioSrc) {
    return <AudioReactivePresenter {...props} audioSrc={props.audioSrc} />;
  }
  return <FallbackPresenter {...props} />;
};
