import React, { useState } from "react";
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { ShieldCheck, Sparkles, Terminal } from "lucide-react";
import { THEME } from "../../constants/theme";
import { VIDEO_CONFIG } from "../../constants/config";

interface ProfileAvatarImageProps {
  size: number;
  borderColor?: string;
}

const ProfileAvatarImage: React.FC<ProfileAvatarImageProps> = ({
  size,
  borderColor = THEME.colors.cyanLight,
}) => {
  const [imgError, setImgError] = useState(false);
  const src = staticFile(VIDEO_CONFIG.profileImagePath);

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        position: "relative",
        border: `2.5px solid ${borderColor}`,
        background: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {!imgError ? (
        <img
          src={src}
          alt="Novinaldi"
          onError={() => setImgError(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
          }}
        />
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: THEME.colors.goldLight,
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            fontSize: size * 0.36,
          }}
        >
          <span>NV</span>
        </div>
      )}
    </div>
  );
};

/**
 * Visual internal untuk Mode Speaker Badge dengan Audio-Reactive Glow Ring
 */
const SpeakerBadgeVisual: React.FC<{
  amplitude: number;
  lowFreq: number;
  highFreq: number;
}> = ({ amplitude, lowFreq, highFreq }) => {
  const frame = useCurrentFrame();

  const ringScaleOuter = 1 + amplitude * 0.42 + lowFreq * 0.22;
  const ringScaleInner = 1 + amplitude * 0.24 + highFreq * 0.15;
  const glowOpacity = interpolate(amplitude, [0, 0.6], [0.45, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotation = (frame * 1.4) % 360;

  return (
    <div
      style={{
        width: 112,
        height: 132,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 96,
          height: 96,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Outer Audio-Reactive Gold/Cyan Glow Ring */}
        <div
          style={{
            position: "absolute",
            width: 96,
            height: 96,
            borderRadius: "50%",
            background:
              "conic-gradient(from 0deg, #38BDF8, #F59E0B, #38BDF8, #10B981, #F59E0B, #38BDF8)",
            transform: `scale(${ringScaleOuter}) rotate(${rotation}deg)`,
            opacity: glowOpacity * 0.65,
            filter: "blur(8px)",
          }}
        />

        {/* Secondary Sharp Reactive Ring */}
        <div
          style={{
            position: "absolute",
            width: 92,
            height: 92,
            borderRadius: "50%",
            border: "2.5px dashed rgba(251, 191, 36, 0.85)",
            boxShadow: `0 0 ${14 + amplitude * 28}px rgba(56, 189, 248, 0.85), inset 0 0 12px rgba(245, 158, 11, 0.5)`,
            transform: `scale(${ringScaleInner}) rotate(${-rotation * 0.7}deg)`,
            opacity: glowOpacity,
          }}
        />

        {/* Circular Avatar */}
        <ProfileAvatarImage size={80} borderColor={THEME.colors.goldLight} />
      </div>

      {/* Mini Live Speaker Tag */}
      <div
        style={{
          marginTop: 6,
          padding: "3px 10px",
          borderRadius: 999,
          background: "rgba(15, 23, 42, 0.92)",
          border: "1px solid rgba(56, 189, 248, 0.45)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          gap: 5,
          zIndex: 2,
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: amplitude > 0.08 ? "#38BDF8" : "#F59E0B",
            boxShadow: "0 0 8px #38BDF8",
          }}
        />
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: "#F8FAFC",
          }}
        >
          NOVINALDI
        </span>
      </div>
    </div>
  );
};

const AudioReactiveSpeakerBadge: React.FC<{ audioSrc: string }> = ({
  audioSrc,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);

  let amplitude = 0.08;
  let lowFreq = 0.1;
  let highFreq = 0.05;

  if (audioData) {
    const samples = visualizeAudio({
      fps,
      frame,
      audioData,
      numberOfSamples: 16,
    });
    if (samples && samples.length > 0) {
      amplitude = samples.reduce((acc, v) => acc + v, 0) / samples.length;
      lowFreq = (samples[0] + samples[1] + samples[2]) / 3;
      highFreq = (samples[8] + samples[9] + samples[10]) / 3;
    }
  }

  return (
    <SpeakerBadgeVisual
      amplitude={amplitude}
      lowFreq={lowFreq}
      highFreq={highFreq}
    />
  );
};

const FallbackSpeakerBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = (Math.sin(frame * 0.22) + 1) * 0.5;
  const speakingGate = Math.sin(frame * 0.14) > -0.25 ? 1 : 0.2;
  const amplitude = pulse * 0.38 * speakingGate;
  const lowFreq = Math.abs(Math.sin(frame * 0.18)) * 0.4 * speakingGate;
  const highFreq = Math.abs(Math.cos(frame * 0.29)) * 0.3 * speakingGate;

  return (
    <SpeakerBadgeVisual
      amplitude={amplitude}
      lowFreq={lowFreq}
      highFreq={highFreq}
    />
  );
};

export interface CreatorProfileProps {
  mode: "hero" | "badge";
  size?: "md" | "lg";
  audioSrc?: string | null;
  hasAudio?: boolean;
  showVerifiedShield?: boolean;
}

export const CreatorProfile: React.FC<CreatorProfileProps> = ({
  mode,
  size = "md",
  audioSrc = null,
  hasAudio = false,
  showVerifiedShield = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (mode === "badge") {
    if (hasAudio && audioSrc) {
      return <AudioReactiveSpeakerBadge audioSrc={audioSrc} />;
    }
    return <FallbackSpeakerBadge />;
  }

  // Mode Hero (Scene 1 Intro & Scene 7 Outro): Kartu Cyber Glassmorphism
  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const scale = interpolate(entrance, [0, 1], [0.88, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const floatY = Math.sin(frame * 0.06) * 4;
  const isLarge = size === "lg";
  const avatarDim = isLarge ? 128 : 92;

  const shieldPop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 10, stiffness: 140 },
  });

  return (
    <div
      style={{
        transform: `translateY(${floatY}px) scale(${scale})`,
        opacity,
        display: "flex",
        alignItems: "center",
        gap: isLarge ? 24 : 18,
        padding: isLarge ? "22px 32px" : "14px 24px",
        borderRadius: isLarge ? 28 : 22,
        background:
          "linear-gradient(135deg, rgba(15, 23, 42, 0.88) 0%, rgba(30, 41, 59, 0.78) 100%)",
        border: "1.5px solid rgba(56, 189, 248, 0.42)",
        boxShadow:
          "0 20px 45px rgba(0, 0, 0, 0.65), 0 0 30px rgba(56, 189, 248, 0.22), inset 0 1px 1px rgba(255, 255, 255, 0.18)",
        backdropFilter: "blur(16px)",
        position: "relative",
        maxWidth: isLarge ? 880 : 780,
      }}
    >
      {/* Avatar Wrapper with Neon Halo */}
      <div style={{ position: "relative", flexShrink: 0 }}>
        <div
          style={{
            position: "absolute",
            inset: -6,
            borderRadius: "50%",
            background:
              "conic-gradient(from 90deg, #38BDF8, #F59E0B, #10B981, #38BDF8)",
            opacity: 0.75,
            filter: "blur(6px)",
            transform: `rotate(${(frame * 1.2) % 360}deg)`,
          }}
        />
        <ProfileAvatarImage
          size={avatarDim}
          borderColor={showVerifiedShield ? "#10B981" : "#38BDF8"}
        />

        {showVerifiedShield && (
          <div
            style={{
              position: "absolute",
              right: -6,
              bottom: -4,
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #059669 0%, #10B981 100%)",
              border: "3px solid #0F172A",
              boxShadow: "0 0 18px rgba(16, 185, 129, 0.8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${shieldPop})`,
            }}
          >
            <ShieldCheck size={24} color="#FFFFFF" strokeWidth={2.5} />
          </div>
        )}
      </div>

      {/* Creator Details */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: isLarge ? 34 : 26,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
            }}
          >
            Novinaldi
          </span>
          <span
            style={{
              padding: "3px 10px",
              borderRadius: 999,
              background: "rgba(245, 158, 11, 0.18)",
              border: "1px solid rgba(251, 191, 36, 0.5)",
              color: THEME.colors.goldLight,
              fontFamily: "'Inter', sans-serif",
              fontSize: isLarge ? 13 : 11,
              fontWeight: 800,
              letterSpacing: "0.06em",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Sparkles size={12} /> CREATOR
          </span>
        </div>

        {/* Badge: Tech & Network Security Insights */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: isLarge ? "7px 16px" : "5px 13px",
            borderRadius: 12,
            background:
              "linear-gradient(90deg, rgba(6, 182, 212, 0.22) 0%, rgba(29, 78, 216, 0.22) 100%)",
            border: "1px solid rgba(56, 189, 248, 0.45)",
          }}
        >
          <Terminal size={isLarge ? 18 : 15} color="#38BDF8" />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: isLarge ? 18 : 15,
              fontWeight: 700,
              color: "#E0F2FE",
              letterSpacing: "0.02em",
            }}
          >
            Tech & Network Security Insights
          </span>
        </div>
      </div>
    </div>
  );
};
