import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { THEME } from "../../constants/theme";

interface BadgeVisualProps {
  amplitude: number;
}

const CreatorBadgeVisual: React.FC<BadgeVisualProps> = ({ amplitude }) => {
  const ringScale = 1 + amplitude * 0.16;
  const glowOpacity = interpolate(amplitude, [0, 0.7], [0.45, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "8px 16px 8px 8px",
        borderRadius: 999,
        background:
          "linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(30, 41, 59, 0.85) 100%)",
        border: "1.5px solid rgba(56, 189, 248, 0.45)",
        boxShadow:
          "0 10px 28px rgba(0, 0, 0, 0.55), 0 0 18px rgba(56, 189, 248, 0.22)",
        backdropFilter: "blur(14px)",
      }}
    >
      {/* Foto Profil Kecil Novinaldi dengan Audio-Reactive Ring */}
      <div
        style={{
          position: "relative",
          width: 56,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -3,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #38BDF8 0%, #FBBF24 100%)",
            transform: `scale(${ringScale})`,
            opacity: glowOpacity,
            filter: "blur(3px)",
          }}
        />
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: "50%",
            overflow: "hidden",
            border: "2.5px solid #38BDF8",
            background: "#0F172A",
            position: "relative",
            zIndex: 2,
          }}
        >
          <Img
            src={staticFile("images/foto_novinaldi.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />
        </div>

        {/* Live Speaker Indicator Dot */}
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: "#10B981",
            border: "2.5px solid #0F172A",
            boxShadow: "0 0 10px rgba(16, 185, 129, 0.9)",
            zIndex: 3,
          }}
        />
      </div>

      {/* Nama Novinaldi */}
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 20,
            fontWeight: 900,
            color: THEME.colors.white,
            letterSpacing: "-0.01em",
            lineHeight: 1.1,
          }}
        >
          Novinaldi
        </span>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 800,
            color: THEME.colors.cyanLight,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          LIVE DEMO • SIAKAD
        </span>
      </div>
    </div>
  );
};

const AudioReactiveCreatorBadge: React.FC<{ audioSrc: string }> = ({
  audioSrc,
}) => {
  const frame = useCurrentFrame();
  const audioData = useAudioData(audioSrc);

  let amplitude = 0;
  if (audioData) {
    const samples = visualizeAudio({
      fps: 60,
      frame,
      audioData,
      numberOfSamples: 16,
    });
    amplitude = Math.min(
      1,
      (samples.reduce((acc, v) => acc + v, 0) / samples.length) * 3.2
    );
  }

  return <CreatorBadgeVisual amplitude={amplitude} />;
};

const FallbackCreatorBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const amplitude = (Math.sin(frame * 0.25) + 1) * 0.15;
  return <CreatorBadgeVisual amplitude={amplitude} />;
};

interface TopLeftCreatorBadgeProps {
  audioSrc: string | null;
  hasAudio: boolean;
}

export const TopLeftCreatorBadge: React.FC<TopLeftCreatorBadgeProps> = ({
  audioSrc,
  hasAudio,
}) => {
  if (hasAudio && audioSrc) {
    return <AudioReactiveCreatorBadge audioSrc={audioSrc} />;
  }
  return <FallbackCreatorBadge />;
};
