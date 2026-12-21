import React from "react";
import {
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CheckCircle2, Cloud, FolderCheck, Zap } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { NEOFEEDER_SCENES } from "../constants/neofeederData";
import { NEOFEEDER_CONFIG } from "../constants/neofeederConfig";
import { PaperCut3DStage } from "../components/PaperCut3DStage";
import { Cuboid3D, PaperCard3D } from "../components/VolumetricObjects3D";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene5LiveSolution3D: React.FC<SceneProps> = ({
  durationInfo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = NEOFEEDER_SCENES[4];

  const topSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const dioramaSpring = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 14, stiffness: 115 },
  });
  const badgeSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  const floatBadge = Math.sin(frame * 0.055) * 6;
  const cubeRotY = -18 + Math.sin(frame * 0.032) * 10;

  return (
    <PaperCut3DStage
      scene={scene}
      durationInfo={durationInfo}
      characterImage={NEOFEEDER_CONFIG.characters.scene5}
      layoutMode="dock"
    >
      <Sequence from={42} durationInFrames={24}>
        <Audio
          src={staticFile(NEOFEEDER_CONFIG.sfx.ding)}
          volume={NEOFEEDER_CONFIG.actionSfxVolume}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 26,
          perspective: "1400px",
        }}
      >
        {/* TOP STRIP: SOURCE & BINARY SWAP */}
        <div
          style={{
            transform: `translateY(${interpolate(
              topSpring,
              [0, 1],
              [-16, 0]
            )}px)`,
            opacity: topSpring,
          }}
        >
          <PaperCard3D
            padding="16px 22px"
            bg="#FFFDF8"
            edgeColor="#83C4AA"
            borderColor="#108A5C"
            showTape={false}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: "#108A5C",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FolderCheck size={26} color="#FFFFFF" />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 900,
                      color: "#108A5C",
                      letterSpacing: "0.08em",
                    }}
                  >
                    FOLDER RESMI PATCH DOCKER
                  </div>
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 900,
                      color: "#0F172A",
                    }}
                  >
                    Ganti Binary server-linux Build Terbaru
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: "8px 16px",
                  borderRadius: 999,
                  background: "#D1FAE5",
                  border: "2px solid #108A5C",
                  fontSize: 16,
                  fontWeight: 900,
                  color: "#065F46",
                  whiteSpace: "nowrap",
                }}
              >
                Mode: LIVE ✓
              </div>
            </div>
          </PaperCard3D>
        </div>

        {/* MIDDLE: VIRTUAL 3D PAPER-CUT DIORAMA (CONNECTED LIVE CAMPUS) */}
        <div
          style={{
            position: "relative",
            width: "100%",
            display: "flex",
            justifyContent: "center",
            transform: `scale(${interpolate(
              dioramaSpring,
              [0, 1],
              [0.9, 1]
            )})`,
            opacity: dioramaSpring,
          }}
        >
          <PaperCard3D
            width={920}
            padding="14px"
            bg="#FFFDF8"
            edgeColor="#0D6E49"
            borderColor="#108A5C"
            tapeColor="rgba(16, 138, 92, 0.72)"
            tiltDeg={0.7}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                height: 500,
                borderRadius: 18,
                overflow: "hidden",
              }}
            >
              <Img
                src={staticFile(NEOFEEDER_CONFIG.dioramas.liveSync)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 45%",
                }}
              />

              {/* Floating 3D Volumetric LIVE Badge */}
              <div
                style={{
                  position: "absolute",
                  top: 18,
                  right: 22,
                  transform: `translateY(${floatBadge}px) scale(${badgeSpring})`,
                  opacity: badgeSpring,
                }}
              >
                <Cuboid3D
                  width={235}
                  height={84}
                  depth={38}
                  rotateX={-10}
                  rotateY={cubeRotY}
                  frontBg="linear-gradient(135deg, #108A5C 0%, #059669 100%)"
                  leftBg="#34D399"
                  rightBg="#065F46"
                  topBg="#6EE7B7"
                  borderRadius={16}
                  borderColor="#FFFDF8"
                  frontContent={
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "0 14px",
                      }}
                    >
                      <CheckCircle2 size={28} color="#FEF08A" />
                      <div>
                        <div
                          style={{
                            fontFamily: "monospace",
                            fontSize: 16,
                            fontWeight: 900,
                            color: "#FFFFFF",
                          }}
                        >
                          200 VERIFIED
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            fontWeight: 800,
                            color: "#D1FAE5",
                          }}
                        >
                          LIVE PUSAT AKTIF
                        </div>
                      </div>
                    </div>
                  }
                />
              </div>
            </div>
          </PaperCard3D>
        </div>

        {/* BOTTOM METRICS: INSTANT DROPDOWN & SYNC SUCCESS */}
        <div
          style={{
            display: "flex",
            gap: 16,
            width: "100%",
            opacity: badgeSpring,
            transform: `translateY(${interpolate(
              badgeSpring,
              [0, 1],
              [18, 0]
            )}px)`,
          }}
        >
          <PaperCard3D
            width="50%"
            padding="16px 20px"
            bg="#FFFDF8"
            edgeColor="#83C4AA"
            borderColor="#108A5C"
            showTape={false}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Zap size={28} color="#D98218" />
              <div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    color: "#475569",
                  }}
                >
                  Tahun Ajaran Login
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 900,
                    color: "#065F46",
                  }}
                >
                  Muncul 0,03 detik!
                </div>
              </div>
            </div>
          </PaperCard3D>

          <PaperCard3D
            width="50%"
            padding="16px 20px"
            bg="#FFFDF8"
            edgeColor="#83C4AA"
            borderColor="#108A5C"
            showTape={false}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Cloud size={28} color="#108A5C" />
              <div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    color: "#475569",
                  }}
                >
                  Sinkronisasi PDDikti
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 900,
                    color: "#065F46",
                  }}
                >
                  Tembus Mulus ✓
                </div>
              </div>
            </div>
          </PaperCard3D>
        </div>
      </div>
    </PaperCut3DStage>
  );
};
