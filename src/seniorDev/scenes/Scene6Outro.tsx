import React from "react";
import {
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Heart, Laptop, Sparkles, Star } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { SENIOR_DEV_SCENES } from "../constants/seniorDevData";
import { SENIOR_DEV_CONFIG } from "../constants/seniorDevConfig";
import { SeniorDevSceneShell } from "../components/SeniorDevSceneShell";
import { TalkingCartoonAvatar } from "../components/TalkingCartoonAvatar";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene6Outro: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SENIOR_DEV_SCENES[5];
  const audioSrc =
    durationInfo.hasAudio && durationInfo.audioFileName
      ? staticFile(durationInfo.audioFileName)
      : null;

  const badge1 = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const badge2 = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const quoteCard = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: { damping: 13, stiffness: 115 },
  });

  const warmGlow = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.45, 0.9]);

  return (
    <SeniorDevSceneShell
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="hero"
    >
      {/* Gentle Closing Chime SFX */}
      <Sequence from={46} durationInFrames={36}>
        <Audio
          src={staticFile(SENIOR_DEV_CONFIG.sfx.ding)}
          volume={SENIOR_DEV_CONFIG.actionSfxVolume * 1.1}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 36,
          background:
            "radial-gradient(circle at 50% 38%, rgba(251, 191, 36, 0.22) 0%, rgba(16, 185, 129, 0.14) 52%, rgba(15, 23, 42, 0.92) 86%)",
          border: "2px solid rgba(251, 191, 36, 0.50)",
          boxShadow: "0 0 60px rgba(245, 158, 11, 0.24)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "26px 32px 30px",
          overflow: "hidden",
        }}
      >
        {/* HERO TALKING CARTOON AVATAR PENUTUP */}
        <TalkingCartoonAvatar
          audioSrc={audioSrc}
          hasAudio={durationInfo.hasAudio}
          variant="hero"
          accentHex={scene.accentHex}
        />

        {/* HARMONY PILLS: KARIER PRODUKTIF + WAKTU KELUARGA */}
        <div
          style={{
            display: "flex",
            gap: 18,
            justifyContent: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              transform: `scale(${badge1})`,
              opacity: badge1,
              padding: "12px 22px",
              borderRadius: 999,
              background: "rgba(56, 189, 248, 0.16)",
              border: "1.5px solid #38BDF8",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Laptop size={22} color="#38BDF8" />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 19,
                fontWeight: 800,
                color: "#E0F2FE",
              }}
            >
              Produktif & Berbagi Ilmu
            </span>
          </div>

          <div
            style={{
              transform: `scale(${badge2})`,
              opacity: badge2,
              padding: "12px 22px",
              borderRadius: 999,
              background: "rgba(16, 185, 129, 0.18)",
              border: "1.5px solid #34D399",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Heart size={22} color="#34D399" fill="#34D399" />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 19,
                fontWeight: 800,
                color: "#A7F3D0",
              }}
            >
              Waktu Berharga Keluarga
            </span>
          </div>
        </div>

        {/* DIGNIFIED CLOSING QUOTE CARD */}
        <div
          style={{
            width: "100%",
            padding: "24px 30px",
            borderRadius: 28,
            background:
              "linear-gradient(135deg, rgba(15, 23, 42, 0.92) 0%, rgba(30, 41, 59, 0.88) 100%)",
            border: "2px solid #FBBF24",
            boxShadow: `0 0 ${36 * warmGlow}px rgba(245, 158, 11, 0.38)`,
            transform: `translateY(${interpolate(quoteCard, [0, 1], [24, 0])}px) scale(${quoteCard})`,
            opacity: quoteCard,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            textAlign: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Sparkles size={24} color="#FBBF24" />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 28,
                fontWeight: 900,
                lineHeight: 1.28,
                color: "#FFFFFF",
              }}
            >
              “Teknologi Boleh Cepat, Tapi Pengalaman & Keluarga Tetap Nomor Satu.”
            </span>
            <Star size={24} color="#34D399" fill="#34D399" />
          </div>

          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: "#FDE68A",
            }}
          >
            NOVINALDI • SENIOR DEVELOPER & TECH SPEAKER
          </span>
        </div>
      </div>
    </SeniorDevSceneShell>
  );
};
