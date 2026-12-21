import React from "react";
import {
  Audio,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ArrowRight, Database, Image as ImageIcon, Layers, Smartphone } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { MODUL13_SCENES } from "../constants/modul13Data";
import { MODUL13_CONFIG } from "../constants/modul13Config";
import { getWordFrame } from "../utils/modul13Audio";
import { Algrafika3DStage } from "../components/Algrafika3DStage";
import { AlgrafikaPresenter3D } from "../components/AlgrafikaPresenter3D";
import { AlgrafikaClayCard } from "../components/AlgrafikaClayCard";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene1Opening3D: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = MODUL13_SCENES[0];
  const baseFrames = durationInfo.baseDurationInFrames;
  const audioSrc =
    durationInfo.hasAudio && durationInfo.audioFileName
      ? staticFile(durationInfo.audioFileName)
      : null;

  // Trigger animasi tepat mengikuti suara asli Pak Novinaldi
  const fDummy = getWordFrame(1, ["dummy", "tinggalkan"], 0.25, baseFrames, fps, -8);
  const fTables = getWordFrame(1, ["empat", "mysql"], 0.48, baseFrames, fps, -8);
  const fWebP = getWordFrame(1, ["webp", "gambar"], 0.72, baseFrames, fps, -8);
  const fExpo = getWordFrame(1, ["expo"], 0.84, baseFrames, fps, -12);

  const badge1 = spring({
    frame: Math.max(0, frame - fTables),
    fps,
    config: { damping: 15, stiffness: 135 },
  });
  const badge2 = spring({
    frame: Math.max(0, frame - fWebP),
    fps,
    config: { damping: 15, stiffness: 135 },
  });
  const badge3 = spring({
    frame: Math.max(0, frame - Math.min(fExpo, Math.round(baseFrames * 0.78))),
    fps,
    config: { damping: 15, stiffness: 135 },
  });

  const floatA = Math.sin(frame * 0.048) * 8;
  const floatB = Math.cos(frame * 0.044) * 8;
  const floatC = Math.sin(frame * 0.04 + 1.2) * 7;

  return (
    <Algrafika3DStage
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="hero"
    >
      <Sequence from={Math.max(1, fDummy)} durationInFrames={16}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.pop)}
          volume={MODUL13_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={Math.max(1, fTables)} durationInFrames={16}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.pop)}
          volume={MODUL13_CONFIG.actionSfxVolume * 0.9}
        />
      </Sequence>
      <Sequence from={Math.max(1, fWebP)} durationInFrames={34}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.ding)}
          volume={MODUL13_CONFIG.actionSfxVolume * 0.85}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-evenly",
          padding: "8px 10px 4px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Floating 3D Clay Tech Badges (muncul sinkron ucapan) */}
        <div
          style={{
            position: "absolute",
            left: 14,
            top: 22,
            transform: `translateY(${floatA}px) rotate(-5deg) scale(${badge1})`,
            opacity: badge1,
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 18px",
              borderRadius: 20,
              background: "#FFFFFF",
              border: "2px solid #DBEAFE",
              boxShadow: "0 7px 0 #BFDBFE, 0 16px 28px rgba(37,99,235,0.20)",
            }}
          >
            <Database size={22} color="#2563EB" />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 18,
                fontWeight: 800,
                color: "#1E3A8A",
              }}
            >
              4 Tabel MySQL
            </span>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 14,
            top: 28,
            transform: `translateY(${floatB}px) rotate(5deg) scale(${badge2})`,
            opacity: badge2,
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 18px",
              borderRadius: 20,
              background: "#FFFFFF",
              border: "2px solid #A7F3D0",
              boxShadow: "0 7px 0 #6EE7B7, 0 16px 28px rgba(16,185,129,0.20)",
            }}
          >
            <ImageIcon size={22} color="#059669" />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 18,
                fontWeight: 800,
                color: "#065F46",
              }}
            >
              WebP 600px
            </span>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 22,
            top: 235,
            transform: `translateY(${floatC}px) rotate(-4deg) scale(${badge3})`,
            opacity: badge3,
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "9px 16px",
              borderRadius: 18,
              background: "#FFFFFF",
              border: "2px solid #FDE68A",
              boxShadow: "0 6px 0 #FCD34D, 0 14px 24px rgba(245,158,11,0.20)",
            }}
          >
            <Smartphone size={20} color="#D97706" />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 17,
                fontWeight: 800,
                color: "#92400E",
              }}
            >
              Expo SDK 58+
            </span>
          </div>
        </div>

        {/* Hero 3D Algrafika Presenter */}
        <div
          style={{
            marginTop: 58,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <AlgrafikaPresenter3D
            pose="greeting"
            audioSrc={audioSrc}
            hasAudio={durationInfo.hasAudio}
            variant="hero"
            accentHex={scene.accentHex}
          />
        </div>

        {/* 3D Clay Comparison Card: DUMMY_PRODUK -> Katalog Nyata */}
        <AlgrafikaClayCard
          delayFrames={fDummy}
          background="#FFFFFF"
          shadeColor="#93C5FD"
          borderColor="#EFF6FF"
          extrusionDepth={10}
          padding="20px 26px"
          sheen
          style={{
            width: "100%",
            marginBottom: 4,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <div
              style={{
                flex: 1,
                padding: "14px 16px",
                borderRadius: 18,
                background: "#FEF2F2",
                border: "2px solid #FECACA",
                boxShadow: "0 5px 0 #FCA5A5",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: "#DC2626",
                  letterSpacing: "0.08em",
                  marginBottom: 4,
                }}
              >
                MODUL LAMA
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 21,
                  fontWeight: 800,
                  color: "#991B1B",
                  textDecoration: "line-through",
                }}
              >
                DUMMY_PRODUK
              </div>
            </div>

            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 99,
                background: "linear-gradient(135deg, #2563EB, #0EA5E9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 5px 0 #1D4ED8",
                flexShrink: 0,
              }}
            >
              <ArrowRight size={26} color="#FFFFFF" strokeWidth={3} />
            </div>

            <div
              style={{
                flex: 1.2,
                padding: "14px 16px",
                borderRadius: 18,
                background: "#ECFDF5",
                border: "2px solid #A7F3D0",
                boxShadow: "0 5px 0 #6EE7B7",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: "#059669",
                  letterSpacing: "0.08em",
                  marginBottom: 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                }}
              >
                <Layers size={15} />
                MODUL 13 LIVE
              </div>
              <div
                style={{
                  fontSize: 21,
                  fontWeight: 900,
                  color: "#065F46",
                }}
              >
                CRUD + Stok Terpisah
              </div>
            </div>
          </div>
        </AlgrafikaClayCard>
      </div>
    </Algrafika3DStage>
  );
};
