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
import { CheckCircle2, FileCode, HardDriveUpload, Link2, Sparkles } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { MODUL12_SCENES } from "../constants/modul12Data";
import { MODUL12_CONFIG } from "../constants/modul12Config";
import { Modul12SceneShell } from "../components/Modul12SceneShell";
import { TalkingCartoonAvatar } from "../components/TalkingCartoonAvatar";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene6ClosingChecklist: React.FC<SceneProps> = ({
  durationInfo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = MODUL12_SCENES[5];
  const audioSrc =
    durationInfo.hasAudio && durationInfo.audioFileName
      ? staticFile(durationInfo.audioFileName)
      : null;

  const check1 = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const check2 = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const check3 = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const outroBanner = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: { damping: 13, stiffness: 115 },
  });

  const checklistItems = [
    {
      anim: check1,
      icon: <Link2 size={22} color="#38BDF8" />,
      title: "php artisan storage:link",
      desc: "Wajib aktif agar folder profiles/*.webp bisa diakses aplikasi HP",
      accent: "#38BDF8",
    },
    {
      anim: check2,
      icon: <HardDriveUpload size={22} color="#FBBF24" />,
      title: "php.ini: upload_max_filesize = 8M",
      desc: "Set post_max_size = 10M & pastikan ekstensi PHP GD aktif",
      accent: "#FBBF24",
    },
    {
      anim: check3,
      icon: <FileCode size={22} color="#34D399" />,
      title: "new File(asset.uri) + IP Wi-Fi",
      desc: "Gunakan expo-file-system di FormData & cek IP --host=0.0.0.0",
      accent: "#34D399",
    },
  ];

  return (
    <Modul12SceneShell
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="hero"
    >
      <Sequence from={24} durationInFrames={18}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.pop)}
          volume={MODUL12_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={54} durationInFrames={18}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.pop)}
          volume={MODUL12_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={116} durationInFrames={36}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.ding)}
          volume={MODUL12_CONFIG.actionSfxVolume * 1.1}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 36,
          background:
            "radial-gradient(circle at 50% 34%, rgba(251, 191, 36, 0.18) 0%, rgba(16, 185, 129, 0.12) 52%, rgba(15, 23, 42, 0.90) 86%)",
          border: "2px solid rgba(251, 191, 36, 0.45)",
          boxShadow: "0 0 55px rgba(245, 158, 11, 0.22)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-evenly",
          padding: "18px 26px",
          gap: 14,
          overflow: "hidden",
        }}
      >
        {/* HERO AVATAR PENUTUP */}
        <TalkingCartoonAvatar
          audioSrc={audioSrc}
          hasAudio={durationInfo.hasAudio}
          variant="hero"
          accentHex={scene.accentHex}
        />

        {/* 3 CHECKLIST WAJIB */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 11,
          }}
        >
          {checklistItems.map((item) => (
            <div
              key={item.title}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "12px 18px",
                borderRadius: 20,
                background: "rgba(9, 13, 26, 0.88)",
                border: `1.5px solid ${item.accent}55`,
                transform: `translateX(${interpolate(item.anim, [0, 1], [-24, 0])}px)`,
                opacity: item.anim,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  background: `${item.accent}1A`,
                  border: `1.5px solid ${item.accent}66`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: 18,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  {item.title}
                </div>
                <div style={{ fontSize: 14.5, color: "#CBD5E1", fontWeight: 600 }}>
                  {item.desc}
                </div>
              </div>
              <CheckCircle2 size={24} color="#34D399" />
            </div>
          ))}
        </div>

        {/* BANNER PENUTUP */}
        <div
          style={{
            width: "100%",
            padding: "16px 22px",
            borderRadius: 22,
            background: "linear-gradient(135deg, rgba(37, 99, 235, 0.30), rgba(16, 185, 129, 0.25))",
            border: "2px solid #FBBF24",
            textAlign: "center",
            transform: `scale(${outroBanner})`,
            opacity: outroBanner,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              fontSize: 25,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            <Sparkles size={22} color="#FBBF24" />
            <span>Selamat Mempraktikkan Modul 12!</span>
          </div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: "#FDE68A",
              marginTop: 4,
            }}
          >
            NOVINALDI, S.KOM., M.KOM. • PRAKTIKUM APLIKASI MOBILE 2
          </div>
        </div>
      </div>
    </Modul12SceneShell>
  );
};
