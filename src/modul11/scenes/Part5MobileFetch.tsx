import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FolderTree, HardDrive, Key, Zap } from "lucide-react";
import { FloatingCard3D } from "../components/FloatingCard3D";
import { LightCodeCard } from "../components/LightCodeCard";
import { MODUL11_CONFIG } from "../constants/modul11Config";

export const Part5MobileFetch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chipEnter = spring({
    frame: Math.max(0, frame - 180),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
      }}
    >
      {/* 0 KB Native fetch() Banner */}
      <FloatingCard3D
        delayFrames={6}
        tiltX={3}
        tiltY={-3}
        accentColor={MODUL11_CONFIG.colors.royalBlue}
        padding="18px 26px"
        style={{ width: "100%" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 16,
                background: "#DBEAFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Zap size={28} color="#2563EB" />
            </div>
            <div>
              <div style={{ fontSize: 23, fontWeight: 800, color: "#0F172A" }}>
                Native <code style={{ color: "#2563EB" }}>fetch()</code> Bawaan Hermes
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, color: "#475569" }}>
                Tanpa instal Axios — ringan, cepat, paham protokol HTTP
              </div>
            </div>
          </div>

          <span
            style={{
              background: "#D1FAE5",
              color: "#047857",
              fontSize: 15,
              fontWeight: 800,
              padding: "8px 16px",
              borderRadius: 99,
            }}
          >
            0 KB Ekstra
          </span>
        </div>
      </FloatingCard3D>

      {/* Folder Tree Architecture Card */}
      <FloatingCard3D
        delayFrames={55}
        tiltX={2}
        tiltY={3}
        accentColor={MODUL11_CONFIG.colors.indigo}
        padding="20px 24px"
        style={{ width: "100%" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 12,
          }}
        >
          <FolderTree size={20} color="#4F46E5" />
          <span style={{ fontSize: 18, fontWeight: 800, color: "#0F172A" }}>
            Struktur Layer Terpisah di <code style={{ color: "#4F46E5" }}>src/</code>
          </span>
        </div>

        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 17,
            lineHeight: 1.75,
            background: "#F8FAFC",
            padding: "14px 18px",
            borderRadius: 16,
            border: "1px solid #E2E8F0",
            color: "#334155",
          }}
        >
          <div>
            ├── <b style={{ color: "#2563EB" }}>config/api.ts</b>{" "}
            <span style={{ color: "#64748B" }}># Pusat API_BASE_URL</span>
          </div>
          <div>
            ├── <b style={{ color: "#4F46E5" }}>services/authService.ts</b>{" "}
            <span style={{ color: "#64748B" }}># fetch() & AsyncStorage</span>
          </div>
          <div>
            └── <b style={{ color: "#059669" }}>app/</b>{" "}
            <span style={{ color: "#64748B" }}>
              index, login, register, (tabs)/home & profil
            </span>
          </div>
        </div>
      </FloatingCard3D>

      {/* Code Snippet: config/api.ts */}
      <LightCodeCard
        title="src/config/api.ts"
        badge="Pusat Endpoint"
        delayFrames={115}
        accentColor={MODUL11_CONFIG.colors.royalBlue}
        fontSize={17}
        lines={[
          {
            text: 'export const API_BASE_URL = "http://192.168.1.15:8000/api";',
            marker: "add",
          },
          {
            text: "export const API_ENDPOINTS = { LOGIN, REGISTER, PROFILE, LOGOUT };",
            marker: "normal",
          },
        ]}
      />

      {/* 3D AsyncStorage Memory Vault */}
      <div
        style={{
          width: "100%",
          perspective: 1400,
          transform: `translateY(${interpolate(chipEnter, [0, 1], [32, 0])}px) scale(${chipEnter})`,
          opacity: chipEnter,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #FFFFFF 0%, #EEF2FF 100%)",
            borderRadius: 24,
            border: "2px solid rgba(79, 70, 229, 0.28)",
            borderBottom: "5px solid rgba(79, 70, 229, 0.35)",
            padding: "18px 24px",
            boxShadow: "0 20px 44px rgba(79, 70, 229, 0.14)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 16,
                background: "#E0E7FF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <HardDrive size={28} color="#4F46E5" />
            </div>
            <div>
              <div style={{ fontSize: 21, fontWeight: 800, color: "#0F172A" }}>
                AsyncStorage — Memori Permanen HP
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 14,
                  color: "#4338CA",
                  marginTop: 4,
                }}
              >
                @novinaldiapp_token &nbsp;|&nbsp; @novinaldiapp_user
              </div>
            </div>
          </div>

          <Key size={26} color="#4F46E5" />
        </div>
      </div>
    </div>
  );
};
