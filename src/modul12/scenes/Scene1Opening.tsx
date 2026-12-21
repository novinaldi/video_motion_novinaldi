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
import { ArrowRight, Camera, KeyRound, Sparkles, UserCog } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { MODUL12_SCENES } from "../constants/modul12Data";
import { MODUL12_CONFIG } from "../constants/modul12Config";
import { Modul12SceneShell } from "../components/Modul12SceneShell";
import { TalkingCartoonAvatar } from "../components/TalkingCartoonAvatar";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene1Opening: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = MODUL12_SCENES[0];
  const audioSrc =
    durationInfo.hasAudio && durationInfo.audioFileName
      ? staticFile(durationInfo.audioFileName)
      : null;

  const badge1 = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const badge2 = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const badge3 = spring({
    frame: Math.max(0, frame - 46),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const compareCard = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: { damping: 13, stiffness: 115 },
  });

  const floatLeft = Math.sin(frame * 0.05) * 7;
  const floatRight = Math.cos(frame * 0.045) * 7;

  return (
    <Modul12SceneShell
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="hero"
    >
      <Sequence from={18} durationInFrames={18}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.pop)}
          volume={MODUL12_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={65} durationInFrames={30}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.ding)}
          volume={MODUL12_CONFIG.actionSfxVolume * 0.9}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 36,
          background:
            "radial-gradient(circle at 50% 38%, rgba(37, 99, 235, 0.22) 0%, rgba(15, 23, 42, 0.78) 72%)",
          border: "1.5px solid rgba(56, 189, 248, 0.34)",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-evenly",
          overflow: "hidden",
          padding: "20px 26px",
          gap: 16,
        }}
      >
        {/* Floating Tech Tags */}
        <div
          style={{
            position: "absolute",
            left: 28,
            top: 34,
            transform: `translateY(${floatLeft}px) rotate(-6deg)`,
            padding: "9px 16px",
            borderRadius: 14,
            background: "rgba(15, 23, 42, 0.88)",
            border: "1.5px solid rgba(56, 189, 248, 0.40)",
            color: "#38BDF8",
            fontFamily: "monospace",
            fontSize: 18,
            fontWeight: 800,
            opacity: badge1,
          }}
        >
          Expo SDK 58+
        </div>

        <div
          style={{
            position: "absolute",
            right: 28,
            top: 40,
            transform: `translateY(${floatRight}px) rotate(5deg)`,
            padding: "9px 16px",
            borderRadius: 14,
            background: "rgba(15, 23, 42, 0.88)",
            border: "1.5px solid rgba(16, 185, 129, 0.45)",
            color: "#34D399",
            fontFamily: "monospace",
            fontSize: 18,
            fontWeight: 800,
            opacity: badge2,
          }}
        >
          Laravel 13 • WebP
        </div>

        {/* HERO TALKING CARTOON AVATAR */}
        <TalkingCartoonAvatar
          audioSrc={audioSrc}
          hasAudio={durationInfo.hasAudio}
          variant="hero"
          accentHex={scene.accentHex}
        />

        {/* 3 Fitur Utama Modul 12 */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 12,
            width: "100%",
          }}
        >
          <FeaturePill
            anim={badge1}
            icon={<UserCog size={20} color="#38BDF8" />}
            label="Update Profil"
            border="rgba(56, 189, 248, 0.5)"
            bg="rgba(56, 189, 248, 0.14)"
          />
          <FeaturePill
            anim={badge2}
            icon={<KeyRound size={20} color="#FBBF24" />}
            label="Ganti Kata Sandi"
            border="rgba(251, 191, 36, 0.5)"
            bg="rgba(251, 191, 36, 0.14)"
          />
          <FeaturePill
            anim={badge3}
            icon={<Camera size={20} color="#34D399" />}
            label="Foto Kamera & Galeri"
            border="rgba(52, 211, 153, 0.5)"
            bg="rgba(52, 211, 153, 0.14)"
          />
        </div>

        {/* Before -> After Transformation Strip */}
        <div
          style={{
            width: "100%",
            padding: "18px 22px",
            borderRadius: 24,
            background: "rgba(9, 13, 26, 0.86)",
            border: "1.5px solid rgba(56, 189, 248, 0.32)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
            transform: `translateY(${interpolate(compareCard, [0, 1], [22, 0])}px)`,
            opacity: compareCard,
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#94A3B8" }}>
              MODUL 11
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#CBD5E1" }}>
              Profil Baca-Saja
            </div>
          </div>

          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "rgba(37, 99, 235, 0.22)",
              border: "1.5px solid #38BDF8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <ArrowRight size={22} color="#38BDF8" />
          </div>

          <div style={{ flex: 1.2, textAlign: "right" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontSize: 13,
                fontWeight: 800,
                color: "#34D399",
              }}
            >
              <Sparkles size={14} color="#34D399" />
              <span>MODUL 12</span>
            </div>
            <div style={{ fontSize: 21, fontWeight: 900, color: "#FFFFFF" }}>
              Interaktif &amp; Ringan
            </div>
          </div>
        </div>
      </div>
    </Modul12SceneShell>
  );
};

const FeaturePill: React.FC<{
  anim: number;
  icon: React.ReactNode;
  label: string;
  border: string;
  bg: string;
}> = ({ anim, icon, label, border, bg }) => (
  <div
    style={{
      transform: `scale(${anim})`,
      opacity: anim,
      padding: "10px 18px",
      borderRadius: 999,
      background: bg,
      border: `1.5px solid ${border}`,
      display: "flex",
      alignItems: "center",
      gap: 9,
    }}
  >
    {icon}
    <span
      style={{
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
        fontSize: 18,
        fontWeight: 800,
        color: "#F8FAFC",
      }}
    >
      {label}
    </span>
  </div>
);
