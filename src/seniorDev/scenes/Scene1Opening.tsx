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
import { Code2, Coffee, Mic, Sparkles } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { SENIOR_DEV_SCENES } from "../constants/seniorDevData";
import { SENIOR_DEV_CONFIG } from "../constants/seniorDevConfig";
import { SeniorDevSceneShell } from "../components/SeniorDevSceneShell";
import { TalkingCartoonAvatar } from "../components/TalkingCartoonAvatar";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene1Opening: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SENIOR_DEV_SCENES[0];
  const audioSrc =
    durationInfo.hasAudio && durationInfo.audioFileName
      ? staticFile(durationInfo.audioFileName)
      : null;

  const pill1 = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const pill2 = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const coffeeSpring = spring({
    frame: Math.max(0, frame - 38),
    fps,
    config: { damping: 13, stiffness: 110 },
  });

  const floatA = Math.sin(frame * 0.06) * 8;
  const floatB = Math.cos(frame * 0.05) * 9;
  const steamOffset = (frame * 1.1) % 36;

  return (
    <SeniorDevSceneShell
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="hero"
    >
      {/* Subtle Pop SFX on badge appearance */}
      <Sequence from={16} durationInFrames={20}>
        <Audio
          src={staticFile(SENIOR_DEV_CONFIG.sfx.pop)}
          volume={SENIOR_DEV_CONFIG.actionSfxVolume}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 36,
          background:
            "radial-gradient(circle at 50% 42%, rgba(245, 158, 11, 0.16) 0%, rgba(15, 23, 42, 0.72) 70%)",
          border: "1.5px solid rgba(251, 191, 36, 0.30)",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          padding: "28px 28px",
          gap: 20,
        }}
      >
        {/* Decorative Floating Code Tokens in Background */}
        <div
          style={{
            position: "absolute",
            left: 42,
            top: 56,
            transform: `translateY(${floatA}px) rotate(-8deg)`,
            padding: "12px 18px",
            borderRadius: 18,
            background: "rgba(15, 23, 42, 0.85)",
            border: "1.5px solid rgba(56, 189, 248, 0.35)",
            color: "#38BDF8",
            fontFamily: "monospace",
            fontSize: 22,
            fontWeight: 800,
            opacity: interpolate(pill1, [0, 1], [0, 0.9]),
          }}
        >
          {"<SeniorDev />"}
        </div>

        <div
          style={{
            position: "absolute",
            right: 42,
            top: 80,
            transform: `translateY(${floatB}px) rotate(6deg)`,
            padding: "14px 18px",
            borderRadius: 20,
            background: "rgba(15, 23, 42, 0.88)",
            border: "1.5px solid rgba(251, 191, 36, 0.45)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
            opacity: coffeeSpring,
          }}
        >
          {/* Animated Steam Waves */}
          <svg width="36" height="22" viewBox="0 0 36 22" style={{ overflow: "visible" }}>
            <path
              d={`M10 20 Q${6 + Math.sin(frame * 0.12) * 3} 10 10 ${2 - steamOffset * 0.12}`}
              stroke="#FDE68A"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity={0.75}
            />
            <path
              d={`M22 20 Q${26 + Math.cos(frame * 0.12) * 3} 10 22 ${2 - steamOffset * 0.12}`}
              stroke="#FBBF24"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity={0.75}
            />
          </svg>
          <Coffee size={38} color="#FBBF24" strokeWidth={2.2} />
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 12,
              fontWeight: 800,
              color: "#FDE68A",
            }}
          >
            KOPI MALAM
          </span>
        </div>

        {/* HERO TALKING CARTOON AVATAR (novinaldi_cutout.png) */}
        <TalkingCartoonAvatar
          audioSrc={audioSrc}
          hasAudio={durationInfo.hasAudio}
          variant="hero"
          accentHex={scene.accentHex}
        />

        {/* Identity & Authority Badges */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 14,
            marginTop: 4,
          }}
        >
          <div
            style={{
              transform: `scale(${pill1})`,
              opacity: pill1,
              padding: "12px 22px",
              borderRadius: 999,
              background: "rgba(245, 158, 11, 0.16)",
              border: "1.5px solid rgba(251, 191, 36, 0.55)",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Code2 size={22} color="#FBBF24" />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 20,
                fontWeight: 800,
                color: "#FEF08A",
              }}
            >
              Senior Developer
            </span>
          </div>

          <div
            style={{
              transform: `scale(${pill2})`,
              opacity: pill2,
              padding: "12px 22px",
              borderRadius: 999,
              background: "rgba(56, 189, 248, 0.16)",
              border: "1.5px solid rgba(56, 189, 248, 0.55)",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Mic size={22} color="#38BDF8" />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 20,
                fontWeight: 800,
                color: "#E0F2FE",
              }}
            >
              Tech Speaker & Mentor
            </span>
          </div>
        </div>

        {/* Subtle Story Quote Strip */}
        <div
          style={{
            marginTop: 6,
            padding: "12px 26px",
            borderRadius: 18,
            background: "rgba(9, 13, 26, 0.72)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            opacity: coffeeSpring,
          }}
        >
          <Sparkles size={20} color="#FBBF24" />
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 19,
              fontWeight: 700,
              color: "#CBD5E1",
            }}
          >
            Sebuah Cerita Hangat dari Balik Layar Keyboard
          </span>
        </div>
      </div>
    </SeniorDevSceneShell>
  );
};
