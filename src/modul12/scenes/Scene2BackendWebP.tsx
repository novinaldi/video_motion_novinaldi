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
  ArrowRight,
  Cpu,
  HardDrive,
  ImageDown,
  Lock,
  Server,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { MODUL12_SCENES } from "../constants/modul12Data";
import { MODUL12_CONFIG } from "../constants/modul12Config";
import { Modul12SceneShell } from "../components/Modul12SceneShell";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene2BackendWebP: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = MODUL12_SCENES[1];

  const pipeCard = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const compressCard = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 14, stiffness: 115 },
  });
  const routesCard = spring({
    frame: Math.max(0, frame - 65),
    fps,
    config: { damping: 14, stiffness: 115 },
  });

  // Animasi penyusutan ukuran foto (4.8 MB -> 13 KB)
  const shrinkProgress = interpolate(frame, [95, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const barWidthPct = interpolate(shrinkProgress, [0, 1], [100, 7]);
  const displayKb = Math.round(interpolate(shrinkProgress, [0, 1], [4915, 13]));
  const isCompressed = shrinkProgress >= 0.95;

  const activeNodeIdx = Math.floor((frame / 48) % 4);

  const pipelineNodes = [
    { title: "Kamera/Galeri", sub: "Crop 1:1 ≤ 5 MB" },
    { title: "POST /photo", sub: "Multipart + Bearer" },
    { title: "PHP GD Engine", sub: "EXIF + 512px WebP" },
    { title: "Public Storage", sub: "storage:link Aktif" },
  ];

  const routes = [
    { method: "PUT", path: "/api/profile", desc: "Update Nama, Email, HP" },
    { method: "PUT", path: "/api/profile/password", desc: "Cek Hash::check()" },
    { method: "POST", path: "/api/profile/photo", desc: "MIME + Max 5 MB → WebP" },
  ];

  return (
    <Modul12SceneShell scene={scene} durationInfo={durationInfo} layoutMode="dock">
      <Sequence from={36} durationInFrames={18}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.pop)}
          volume={MODUL12_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={215} durationInFrames={30}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.ding)}
          volume={MODUL12_CONFIG.actionSfxVolume}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {/* 1. Animated 4-Stage Pipeline */}
        <div
          style={{
            borderRadius: 28,
            background: "rgba(15, 23, 42, 0.86)",
            border: "1.5px solid rgba(6, 182, 212, 0.40)",
            padding: "24px 22px",
            boxShadow: "0 18px 46px rgba(0,0,0,0.45)",
            transform: `translateY(${interpolate(pipeCard, [0, 1], [24, 0])}px)`,
            opacity: pipeCard,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 18,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Server size={24} color="#22D3EE" />
              <span style={{ fontSize: 23, fontWeight: 800, color: "#FFFFFF" }}>
                Alur ProfilePhotoService.php
              </span>
            </div>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 15,
                fontWeight: 800,
                color: "#67E8F9",
                background: "rgba(6, 182, 212, 0.16)",
                padding: "5px 12px",
                borderRadius: 99,
              }}
            >
              php artisan storage:link
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 10,
            }}
          >
            {pipelineNodes.map((node, idx) => {
              const isActive = activeNodeIdx === idx;
              return (
                <div
                  key={node.title}
                  style={{
                    borderRadius: 18,
                    padding: "14px 10px",
                    background: isActive
                      ? "rgba(6, 182, 212, 0.18)"
                      : "rgba(30, 41, 59, 0.65)",
                    border: isActive
                      ? "2px solid #22D3EE"
                      : "1px solid rgba(148, 163, 184, 0.22)",
                    textAlign: "center",
                    transform: `scale(${isActive ? 1.04 : 1})`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 900,
                      color: isActive ? "#67E8F9" : "#F8FAFC",
                      marginBottom: 4,
                    }}
                  >
                    {node.title}
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: "#94A3B8" }}>
                    {node.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Live WebP Compression Visualizer */}
        <div
          style={{
            borderRadius: 28,
            background: "rgba(15, 23, 42, 0.88)",
            border: isCompressed
              ? "2px solid #34D399"
              : "1.5px solid rgba(56, 189, 248, 0.35)",
            padding: "24px 24px",
            boxShadow: isCompressed
              ? "0 0 36px rgba(16, 185, 129, 0.25)"
              : "0 18px 46px rgba(0,0,0,0.45)",
            transform: `translateY(${interpolate(compressCard, [0, 1], [24, 0])}px)`,
            opacity: compressCard,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <ImageDown size={26} color="#34D399" />
              <span style={{ fontSize: 23, fontWeight: 800, color: "#FFFFFF" }}>
                Kompresi Otomatis PHP GD
              </span>
            </div>
            <span
              style={{
                fontSize: 16,
                fontWeight: 900,
                color: isCompressed ? "#064E3B" : "#E0F2FE",
                background: isCompressed ? "#34D399" : "rgba(56, 189, 248, 0.22)",
                padding: "5px 14px",
                borderRadius: 99,
              }}
            >
              {isCompressed ? "Hemat 99% Kuota ✓" : "Mengompresi..."}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <div
              style={{
                padding: "10px 16px",
                borderRadius: 14,
                background: "rgba(244, 63, 94, 0.14)",
                border: "1px solid rgba(251, 113, 133, 0.45)",
              }}
            >
              <div style={{ fontSize: 13, color: "#FDA4AF", fontWeight: 700 }}>
                FOTO KAMERA ASLI
              </div>
              <div style={{ fontSize: 26, color: "#FFFFFF", fontWeight: 900 }}>
                4.8 MB <span style={{ fontSize: 16, color: "#FDA4AF" }}>(.jpg)</span>
              </div>
            </div>

            <ArrowRight size={28} color="#34D399" />

            <div
              style={{
                padding: "10px 18px",
                borderRadius: 14,
                background: "rgba(16, 185, 129, 0.16)",
                border: "1.5px solid #34D399",
                textAlign: "right",
              }}
            >
              <div style={{ fontSize: 13, color: "#6EE7B7", fontWeight: 700 }}>
                HASIL SERVER (512×512)
              </div>
              <div style={{ fontSize: 28, color: "#34D399", fontWeight: 900 }}>
                {displayKb >= 1024
                  ? `${(displayKb / 1024).toFixed(1)} MB`
                  : `${displayKb} KB`}{" "}
                <span style={{ fontSize: 16 }}>(.webp)</span>
              </div>
            </div>
          </div>

          {/* Shrinking Progress Bar */}
          <div
            style={{
              width: "100%",
              height: 16,
              borderRadius: 99,
              background: "rgba(255,255,255,0.08)",
              overflow: "hidden",
              marginBottom: 14,
            }}
          >
            <div
              style={{
                width: `${barWidthPct}%`,
                height: "100%",
                borderRadius: 99,
                background: isCompressed
                  ? "linear-gradient(90deg, #10B981, #34D399)"
                  : "linear-gradient(90deg, #F43F5E, #F59E0B)",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 10,
              fontSize: 15,
              fontWeight: 700,
              color: "#CBD5E1",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <ShieldCheck size={18} color="#38BDF8" /> Validasi MIME Ketat
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Cpu size={18} color="#FBBF24" /> Auto-Rotate EXIF
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Trash2 size={18} color="#34D399" /> Hapus Foto Lama
            </span>
          </div>
        </div>

        {/* 3. Sanctum API Routes Card */}
        <div
          style={{
            borderRadius: 28,
            background: "rgba(15, 23, 42, 0.86)",
            border: "1.5px solid rgba(56, 189, 248, 0.30)",
            padding: "22px 24px",
            transform: `translateY(${interpolate(routesCard, [0, 1], [24, 0])}px)`,
            opacity: routesCard,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <Lock size={21} color="#38BDF8" />
              <span style={{ fontSize: 21, fontWeight: 800, color: "#FFFFFF" }}>
                3 Rute Baru (auth:sanctum)
              </span>
            </div>
            <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 14, fontWeight: 700, color: "#94A3B8" }}>
              <HardDrive size={16} /> routes/api.php
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {routes.map((r) => (
              <div
                key={r.path}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "11px 14px",
                  borderRadius: 14,
                  background: "rgba(30, 41, 59, 0.72)",
                  border: "1px solid rgba(148, 163, 184, 0.16)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: 14,
                      fontWeight: 900,
                      padding: "4px 10px",
                      borderRadius: 8,
                      background:
                        r.method === "POST"
                          ? "rgba(16, 185, 129, 0.22)"
                          : "rgba(56, 189, 248, 0.22)",
                      color: r.method === "POST" ? "#34D399" : "#38BDF8",
                    }}
                  >
                    {r.method}
                  </span>
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: 17,
                      fontWeight: 700,
                      color: "#F8FAFC",
                    }}
                  >
                    {r.path}
                  </span>
                </div>
                <span style={{ fontSize: 15, fontWeight: 600, color: "#CBD5E1" }}>
                  {r.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modul12SceneShell>
  );
};
