import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ArrowDown,
  Code2,
  Database,
  FolderGit2,
  Server,
  Smartphone,
} from "lucide-react";
import { FloatingCard3D } from "../components/FloatingCard3D";
import { MODUL11_CONFIG } from "../constants/modul11Config";

export const Part2Architecture: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const layers = [
    {
      title: "Layar UI Mobile",
      detail: "login.tsx / register.tsx — Tangkap input & tampilkan pesan",
      badge: "React Native",
      color: MODUL11_CONFIG.colors.royalBlue,
      icon: Smartphone,
      delay: 75,
    },
    {
      title: "Layer API Terpisah",
      detail: "src/services/authService.ts — Kirim fetch() + JSON",
      badge: "Service Layer",
      color: MODUL11_CONFIG.colors.indigo,
      icon: Code2,
      delay: 115,
    },
    {
      title: "Laravel 13 + Sanctum",
      detail: "AuthController.php — Validasi & Terbitkan Token",
      badge: "REST API",
      color: MODUL11_CONFIG.colors.laravelRose,
      icon: Server,
      delay: 155,
    },
    {
      title: "Database MySQL",
      detail: "db_novinaldi_app — Tabel users (no_hp, foto) & tokens",
      badge: "Storage",
      color: MODUL11_CONFIG.colors.emerald,
      icon: Database,
      delay: 195,
    },
  ];

  // Animated traveling pulse orb across the 4 layers
  const orbProgress = (frame % 180) / 180;

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 26,
      }}
    >
      {/* Top 3D Folder Twin Comparison */}
      <div
        style={{
          display: "flex",
          gap: 22,
          width: "100%",
          justifyContent: "center",
        }}
      >
        <FloatingCard3D
          delayFrames={8}
          tiltX={4}
          tiltY={6}
          accentColor={MODUL11_CONFIG.colors.royalBlue}
          padding="20px 24px"
          style={{ flex: 1 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                background: "#DBEAFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FolderGit2 size={24} color="#2563EB" />
            </div>
            <div>
              <div style={{ fontSize: 21, fontWeight: 800, color: "#0F172A" }}>
                NovinaldiApp
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#2563EB" }}>
                Node.js • Expo SDK 58
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              color: "#475569",
              background: "#F1F5F9",
              padding: "6px 10px",
              borderRadius: 10,
            }}
          >
            E:\...\NovinaldiApp
          </div>
        </FloatingCard3D>

        <FloatingCard3D
          delayFrames={22}
          tiltX={4}
          tiltY={-6}
          accentColor={MODUL11_CONFIG.colors.laravelRose}
          padding="20px 24px"
          style={{ flex: 1 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                background: "#FFE4E6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FolderGit2 size={24} color="#F43F5E" />
            </div>
            <div>
              <div style={{ fontSize: 21, fontWeight: 800, color: "#0F172A" }}>
                NovinaldiAppApi
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#F43F5E" }}>
                PHP ≥ 8.3 • Laravel 13
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              color: "#475569",
              background: "#F1F5F9",
              padding: "6px 10px",
              borderRadius: 10,
            }}
          >
            E:\...\NovinaldiAppApi
          </div>
        </FloatingCard3D>
      </div>

      {/* 4-Layer 3D Pipeline */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          position: "relative",
        }}
      >
        {layers.map((layer, idx) => {
          const Icon = layer.icon;
          const enter = spring({
            frame: Math.max(0, frame - layer.delay),
            fps,
            config: { damping: 14, stiffness: 130 },
          });
          const isHighlighted =
            Math.floor(orbProgress * layers.length) === idx;

          return (
            <React.Fragment key={layer.title}>
              <div
                style={{
                  width: "100%",
                  perspective: 1400,
                  transform: `translateY(${interpolate(
                    enter,
                    [0, 1],
                    [34, 0]
                  )}px) scale(${isHighlighted ? 1.02 : 1})`,
                  opacity: enter,
                }}
              >
                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: 22,
                    padding: "18px 24px",
                    border: `2px solid ${
                      isHighlighted ? layer.color : `${layer.color}28`
                    }`,
                    borderBottom: `5px solid ${layer.color}38`,
                    boxShadow: isHighlighted
                      ? `0 22px 44px ${layer.color}26`
                      : "0 14px 32px rgba(15, 23, 42, 0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    transform: `rotateX(2deg) rotateY(${
                      idx % 2 === 0 ? -1.5 : 1.5
                    }deg)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                    <div
                      style={{
                        width: 54,
                        height: 54,
                        borderRadius: 16,
                        background: `${layer.color}18`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={28} color={layer.color} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 23,
                          fontWeight: 800,
                          color: "#0F172A",
                          marginBottom: 2,
                        }}
                      >
                        {layer.title}
                      </div>
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 600,
                          color: "#475569",
                        }}
                      >
                        {layer.detail}
                      </div>
                    </div>
                  </div>

                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      color: layer.color,
                      background: `${layer.color}15`,
                      padding: "6px 14px",
                      borderRadius: 99,
                      flexShrink: 0,
                    }}
                  >
                    {layer.badge}
                  </span>
                </div>
              </div>

              {idx < layers.length - 1 && (
                <div
                  style={{
                    opacity: enter,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: 24,
                  }}
                >
                  <ArrowDown size={22} color="#64748B" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
