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
import { Check, Database, Settings2, Terminal } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { NEOFEEDER_SCENES } from "../constants/neofeederData";
import { NEOFEEDER_CONFIG } from "../constants/neofeederConfig";
import { PaperCut3DStage } from "../components/PaperCut3DStage";
import {
  Cuboid3D,
  PaperCard3D,
  ServerRack3D,
} from "../components/VolumetricObjects3D";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene3DockerMigration3D: React.FC<SceneProps> = ({
  durationInfo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = NEOFEEDER_SCENES[2];

  const stageSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const cardSpring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const migrationSpring = spring({
    frame: Math.max(0, frame - 54),
    fps,
    config: { damping: 14, stiffness: 115 },
  });

  // Animated schema migration progress (0 -> 100%)
  const progress = interpolate(frame, [65, 220], [18, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isMigrationDone = progress >= 99;
  const cubeFloat = Math.sin(frame * 0.055) * 9;
  const cubeRotY = -20 + Math.sin(frame * 0.03) * 12;

  return (
    <PaperCut3DStage
      scene={scene}
      durationInfo={durationInfo}
      characterImage={NEOFEEDER_CONFIG.characters.scene3}
      layoutMode="dock"
    >
      <Sequence from={220} durationInFrames={24}>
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
          gap: 36,
          perspective: "1400px",
        }}
      >
        {/* TOP 3D DIORAMA ROW: SERVER RACK + DOCKER CUBE + CONFIG CARD */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          {/* Left: 3D Server Rack & Floating 3D Docker Cube */}
          <div
            style={{
              width: 390,
              height: 410,
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transformStyle: "preserve-3d",
              transform: `scale(${stageSpring})`,
              opacity: stageSpring,
            }}
          >
            {/* Paper Craft Stage Base */}
            <div
              style={{
                position: "absolute",
                bottom: 24,
                width: 340,
                height: 82,
                borderRadius: "50%",
                background: "linear-gradient(180deg, #E2EFF5 0%, #B4D2E0 100%)",
                border: "3px solid #FFFDF8",
                boxShadow: "0 10px 0 #7CA3B8, 0 24px 36px rgba(15,23,42,0.35)",
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 18,
                transformStyle: "preserve-3d",
                marginBottom: 18,
              }}
            >
              <ServerRack3D
                frame={frame}
                ledColor={isMigrationDone ? "#34D399" : "#38BDF8"}
                label="APP CONTAINER"
                sublabel="Linux Docker"
                rotateY={20}
              />

              {/* Floating 3D PostgreSQL / Docker Cube */}
              <div
                style={{
                  transform: `translateY(${-28 + cubeFloat}px)`,
                  transformStyle: "preserve-3d",
                }}
              >
                <Cuboid3D
                  width={132}
                  height={132}
                  depth={100}
                  rotateX={-14}
                  rotateY={cubeRotY}
                  frontBg="linear-gradient(145deg, #2563EB 0%, #1D4ED8 100%)"
                  leftBg="#3B82F6"
                  rightBg="#1E3A8A"
                  topBg="#60A5FA"
                  borderRadius={18}
                  frontContent={
                    <div style={{ textAlign: "center", padding: 8 }}>
                      <Database
                        size={34}
                        color="#FFFFFF"
                        style={{ margin: "0 auto 4px" }}
                      />
                      <div
                        style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          fontSize: 13,
                          fontWeight: 900,
                          color: "#E0F2FE",
                        }}
                      >
                        POSTGRES 12
                      </div>
                    </div>
                  }
                />
              </div>
            </div>
          </div>

          {/* Right: Paper Card Docker Configuration Checklist */}
          <div
            style={{
              flex: 1,
              transform: `translateX(${interpolate(
                cardSpring,
                [0, 1],
                [34, 0]
              )}px)`,
              opacity: cardSpring,
            }}
          >
            <PaperCard3D
              padding="22px 22px"
              bg="#FFFDF8"
              edgeColor="#94B5C8"
              borderColor="#1E7898"
              tapeColor="rgba(229, 154, 26, 0.78)"
              tiltDeg={1.2}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: "#1E7898",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Settings2 size={22} color="#FFFFFF" />
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 22,
                    fontWeight: 900,
                    color: "#0F172A",
                  }}
                >
                  Penyelarasan Docker
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  {
                    key: "working_dir",
                    desc: "Direktori kerja container",
                    delay: 30,
                  },
                  {
                    key: "PGHOST",
                    desc: "Host layanan database DB",
                    delay: 42,
                  },
                  {
                    key: "INSTALL_TYPE",
                    desc: "Mode instalasi Docker aktif",
                    delay: 54,
                  },
                ].map((item, idx) => {
                  const s = spring({
                    frame: Math.max(0, frame - item.delay),
                    fps,
                    config: { damping: 14, stiffness: 140 },
                  });
                  return (
                    <div
                      key={idx}
                      style={{
                        padding: "12px 14px",
                        borderRadius: 14,
                        background: "#EFF6FA",
                        border: "1.5px solid #B7D7E8",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        transform: `scale(${s})`,
                        opacity: s,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: "monospace",
                            fontSize: 17,
                            fontWeight: 900,
                            color: "#145369",
                          }}
                        >
                          {item.key}
                        </div>
                        <div
                          style={{
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                            fontSize: 14,
                            fontWeight: 700,
                            color: "#475569",
                          }}
                        >
                          {item.desc}
                        </div>
                      </div>
                      <div
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: "50%",
                          background: "#108A5C",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Check size={18} color="#FFFFFF" strokeWidth={3} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </PaperCard3D>
          </div>
        </div>

        {/* BOTTOM MIGRATION STATUS CARD */}
        <div
          style={{
            transform: `translateY(${interpolate(
              migrationSpring,
              [0, 1],
              [26, 0]
            )}px)`,
            opacity: migrationSpring,
          }}
        >
          <PaperCard3D
            padding="20px 26px"
            bg="#FFFDF8"
            edgeColor="#9BB9CA"
            borderColor={isMigrationDone ? "#108A5C" : "#E59A1A"}
            showTape={false}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Terminal
                  size={24}
                  color={isMigrationDone ? "#108A5C" : "#D98218"}
                />
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: 20,
                    fontWeight: 900,
                    color: "#0F172A",
                  }}
                >
                  {isMigrationDone
                    ? "DATA_UPDATE_COMPLETE"
                    : "DATA_UPDATE_IN_PROGRESS"}
                </span>
              </div>
              <span
                style={{
                  padding: "6px 16px",
                  borderRadius: 999,
                  background: isMigrationDone ? "#D1FAE5" : "#FEF3C7",
                  border: `1.5px solid ${
                    isMigrationDone ? "#108A5C" : "#D98218"
                  }`,
                  fontSize: 15,
                  fontWeight: 900,
                  color: isMigrationDone ? "#065F46" : "#92400E",
                }}
              >
                {isMigrationDone
                  ? "Migrasi Skema Selesai ✓"
                  : "Memicu Migrasi Resmi..."}
              </span>
            </div>

            {/* Tactile Progress Bar */}
            <div
              style={{
                width: "100%",
                height: 22,
                borderRadius: 999,
                background: "#E2E8F0",
                border: "2px solid #CBD5E1",
                overflow: "hidden",
                padding: 2,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: isMigrationDone
                    ? "linear-gradient(90deg, #108A5C, #18B479)"
                    : "linear-gradient(90deg, #1E7898, #38BDF8)",
                }}
              />
            </div>

            <div
              style={{
                marginTop: 10,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                color: "#475569",
              }}
            >
              <span>Endpoint pemicu patch skema v4.0.0</span>
              <span style={{ color: "#0F172A", fontWeight: 900 }}>
                {Math.round(progress)}%
              </span>
            </div>
          </PaperCard3D>
        </div>
      </div>
    </PaperCut3DStage>
  );
};
