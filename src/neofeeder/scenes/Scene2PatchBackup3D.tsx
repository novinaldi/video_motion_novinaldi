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
import {
  CheckCircle2,
  Database,
  FileArchive,
  HardDrive,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { NEOFEEDER_SCENES } from "../constants/neofeederData";
import { NEOFEEDER_CONFIG } from "../constants/neofeederConfig";
import { PaperCut3DStage } from "../components/PaperCut3DStage";
import { Cuboid3D, PaperCard3D } from "../components/VolumetricObjects3D";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene2PatchBackup3D: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = NEOFEEDER_SCENES[1];

  const boxWinSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const boxLinuxSpring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 13, stiffness: 120 },
  });
  const layer1Spring = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const layer2Spring = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const layer3Spring = spring({
    frame: Math.max(0, frame - 80),
    fps,
    config: { damping: 14, stiffness: 125 },
  });

  const floatL = Math.sin(frame * 0.05) * 6;
  const floatR = Math.cos(frame * 0.05) * 6;

  const backupLayers = [
    {
      num: "LAPIS 1",
      title: "File Aplikasi & Konfigurasi",
      desc: "Arsip lengkap binary & env sebelum patch",
      color: "#145369",
      edge: "#0B3544",
      icon: FileArchive,
      anim: layer1Spring,
    },
    {
      num: "LAPIS 2",
      title: "Snapshot Docker Image",
      desc: "Tag image cadangan siap restore instan",
      color: "#1E7898",
      edge: "#114E64",
      icon: HardDrive,
      anim: layer2Spring,
    },
    {
      num: "LAPIS 3",
      title: "Cold Backup PostgreSQL",
      desc: "Salinan utuh database sebelum migrasi skema",
      color: "#D98218",
      edge: "#9C5B0C",
      icon: Database,
      anim: layer3Spring,
    },
  ];

  return (
    <PaperCut3DStage
      scene={scene}
      durationInfo={durationInfo}
      characterImage={NEOFEEDER_CONFIG.characters.scene2}
      layoutMode="dock"
    >
      <Sequence from={48} durationInFrames={20}>
        <Audio
          src={staticFile(NEOFEEDER_CONFIG.sfx.pop)}
          volume={NEOFEEDER_CONFIG.actionSfxVolume}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          perspective: "1400px",
        }}
      >
        {/* TOP SECTION: 3D PATCH PACKAGE COMPARISON */}
        <PaperCard3D
          width="100%"
          padding="20px 24px 24px"
          bg="#FFFDF8"
          edgeColor="#C7D8DE"
          borderColor="rgba(20, 83, 105, 0.22)"
          tapeColor="rgba(20, 83, 105, 0.65)"
        >
          <div
            style={{
              textAlign: "center",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 22,
              fontWeight: 900,
              color: "#145369",
              marginBottom: 18,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Jebakan #1: Pastikan Binary Cocok!
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              gap: 20,
            }}
          >
            {/* Left 3D Box: Windows Only */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                transform: `translateY(${floatL}px) scale(${boxWinSpring})`,
                opacity: boxWinSpring,
              }}
            >
              <Cuboid3D
                width={205}
                height={138}
                depth={92}
                rotateX={-14}
                rotateY={20}
                frontBg="linear-gradient(145deg, #F1E4E2 0%, #DFC8C4 100%)"
                leftBg="#E5D1CE"
                rightBg="#B89B96"
                topBg="#F7ECEA"
                borderColor="#D94E3E"
                frontContent={
                  <div style={{ textAlign: "center", padding: 10 }}>
                    <XCircle
                      size={32}
                      color="#D94E3E"
                      style={{ margin: "0 auto 4px" }}
                    />
                    <div
                      style={{
                        fontFamily: "monospace",
                        fontSize: 16,
                        fontWeight: 900,
                        color: "#7F1D1D",
                      }}
                    >
                      server-win.exe
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 800,
                        color: "#B91C1C",
                        marginTop: 4,
                      }}
                    >
                      Paket Windows 64-bit
                    </div>
                  </div>
                }
              />
              <div
                style={{
                  padding: "6px 16px",
                  borderRadius: 999,
                  background: "#FEE2E2",
                  border: "1.5px solid #D94E3E",
                  fontSize: 16,
                  fontWeight: 800,
                  color: "#B91C1C",
                }}
              >
                Bukan untuk Linux!
              </div>
            </div>

            {/* Right 3D Box: Linux Docker */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                transform: `translateY(${floatR}px) scale(${boxLinuxSpring})`,
                opacity: boxLinuxSpring,
              }}
            >
              <Cuboid3D
                width={215}
                height={145}
                depth={96}
                rotateX={-14}
                rotateY={-20}
                frontBg="linear-gradient(145deg, #1E7898 0%, #145369 100%)"
                leftBg="#2894B8"
                rightBg="#0B3442"
                topBg="#58B6D6"
                borderColor="#108A5C"
                frontContent={
                  <div style={{ textAlign: "center", padding: 10 }}>
                    <CheckCircle2
                      size={34}
                      color="#6EE7B7"
                      style={{ margin: "0 auto 4px" }}
                    />
                    <div
                      style={{
                        fontFamily: "monospace",
                        fontSize: 17,
                        fontWeight: 900,
                        color: "#FFFFFF",
                      }}
                    >
                      server-linux
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 800,
                        color: "#FDE68A",
                        marginTop: 4,
                      }}
                    >
                      Binary Docker Linux
                    </div>
                  </div>
                }
              />
              <div
                style={{
                  padding: "6px 18px",
                  borderRadius: 999,
                  background: "#D1FAE5",
                  border: "2px solid #108A5C",
                  fontSize: 16,
                  fontWeight: 900,
                  color: "#065F46",
                }}
              >
                Cocok & Siap Pasang ✓
              </div>
            </div>
          </div>
        </PaperCard3D>

        {/* BOTTOM SECTION: 3-LAYER PAPER BACKUP STACK */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              marginBottom: 2,
            }}
          >
            <ShieldCheck size={28} color="#145369" />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 25,
                fontWeight: 900,
                color: "#0F172A",
              }}
            >
              Wajib Backup 3-Lapis Sebelum Migrasi!
            </span>
          </div>

          {backupLayers.map((layer, idx) => {
            const Icon = layer.icon;
            const slideX = interpolate(layer.anim, [0, 1], [-45, 0]);
            return (
              <div
                key={idx}
                style={{
                  transform: `translateX(${slideX}px) scale(${interpolate(
                    layer.anim,
                    [0, 1],
                    [0.92, 1]
                  )})`,
                  opacity: layer.anim,
                }}
              >
                <div
                  style={{
                    borderRadius: 20,
                    background: "#FFFDF8",
                    border: `2.5px solid ${layer.color}`,
                    boxShadow: `0 7px 0 ${layer.edge}, 0 14px 24px rgba(15, 23, 42, 0.16)`,
                    padding: "14px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 16,
                      background: layer.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      boxShadow: "inset 0 2px 0 rgba(255,255,255,0.3)",
                    }}
                  >
                    <Icon size={28} color="#FFFDF8" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 13,
                        fontWeight: 900,
                        color: layer.color,
                        letterSpacing: "0.1em",
                      }}
                    >
                      {layer.num}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 23,
                        fontWeight: 900,
                        color: "#0F172A",
                      }}
                    >
                      {layer.title}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 16,
                        fontWeight: 600,
                        color: "#475569",
                      }}
                    >
                      {layer.desc}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: 999,
                      background: "#ECFDF5",
                      border: "1.5px solid #108A5C",
                      fontSize: 14,
                      fontWeight: 900,
                      color: "#065F46",
                    }}
                  >
                    AMAN
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PaperCut3DStage>
  );
};
