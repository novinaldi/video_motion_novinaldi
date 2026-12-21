import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Globe, Lock, ShieldCheck, Unlock, Wifi } from "lucide-react";
import { FloatingCard3D } from "../components/FloatingCard3D";
import { LightCodeCard } from "../components/LightCodeCard";
import { MODUL11_CONFIG } from "../constants/modul11Config";

export const Part4SanctumServer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shieldPop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  // Gentle 3D shield rotation
  const shieldRotY = Math.sin(frame * 0.04) * 14;
  const wifiPulse = 1 + Math.sin(frame * 0.12) * 0.08;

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
      {/* 3D Sanctum Bearer Token Shield Card */}
      <FloatingCard3D
        delayFrames={5}
        tiltX={3}
        tiltY={-3}
        accentColor={MODUL11_CONFIG.colors.amber}
        padding="22px 28px"
        style={{ width: "100%" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ maxWidth: 620 }}>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 19,
                fontWeight: 700,
                color: "#B45309",
                background: "#FEF3C7",
                padding: "6px 14px",
                borderRadius: 10,
                display: "inline-block",
                marginBottom: 10,
              }}
            >
              php artisan install:api
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#0F172A" }}>
              Laravel Sanctum Bearer Token
            </div>
            <div style={{ fontSize: 17, fontWeight: 600, color: "#475569", marginTop: 4 }}>
              Mobile memakai Token digital + trait{" "}
              <code style={{ color: "#2563EB" }}>HasApiTokens</code>
            </div>
          </div>

          <div
            style={{
              perspective: 800,
              transform: `scale(${shieldPop}) rotateY(${shieldRotY}deg)`,
              width: 112,
              height: 112,
              borderRadius: 28,
              background: "linear-gradient(135deg, #FEF3C7, #FDE68A)",
              border: "2px solid #F59E0B",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 16px 32px rgba(245, 158, 11, 0.25)",
            }}
          >
            <ShieldCheck size={48} color="#D97706" />
            <span style={{ fontSize: 12, fontWeight: 800, color: "#92400E" }}>
              BEARER
            </span>
          </div>
        </div>
      </FloatingCard3D>

      {/* Public vs Protected Routes */}
      <div
        style={{
          display: "flex",
          gap: 18,
          width: "100%",
        }}
      >
        <FloatingCard3D
          delayFrames={65}
          tiltX={3}
          tiltY={4}
          accentColor={MODUL11_CONFIG.colors.royalBlue}
          padding="18px 22px"
          style={{ flex: 1 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <Unlock size={20} color="#2563EB" />
            <span style={{ fontSize: 17, fontWeight: 800, color: "#0F172A" }}>
              Rute Publik
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <code
              style={{
                fontSize: 15,
                fontWeight: 700,
                background: "#EFF6FF",
                color: "#1D4ED8",
                padding: "6px 10px",
                borderRadius: 8,
              }}
            >
              POST /api/register
            </code>
            <code
              style={{
                fontSize: 15,
                fontWeight: 700,
                background: "#EFF6FF",
                color: "#1D4ED8",
                padding: "6px 10px",
                borderRadius: 8,
              }}
            >
              POST /api/login
            </code>
          </div>
        </FloatingCard3D>

        <FloatingCard3D
          delayFrames={95}
          tiltX={3}
          tiltY={-4}
          accentColor={MODUL11_CONFIG.colors.emerald}
          padding="18px 22px"
          style={{ flex: 1 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <Lock size={20} color="#059669" />
            <span style={{ fontSize: 17, fontWeight: 800, color: "#0F172A" }}>
              auth:sanctum
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <code
              style={{
                fontSize: 15,
                fontWeight: 700,
                background: "#ECFDF5",
                color: "#047857",
                padding: "6px 10px",
                borderRadius: 8,
              }}
            >
              GET /api/profile
            </code>
            <code
              style={{
                fontSize: 15,
                fontWeight: 700,
                background: "#ECFDF5",
                color: "#047857",
                padding: "6px 10px",
                borderRadius: 8,
              }}
            >
              POST /api/logout
            </code>
          </div>
        </FloatingCard3D>
      </div>

      {/* Crucial Server LAN Command */}
      <LightCodeCard
        title="Nyalakan Server untuk HP (Wi-Fi LAN)"
        badge="Wajib --host=0.0.0.0"
        delayFrames={150}
        accentColor={MODUL11_CONFIG.colors.laravelRose}
        fontSize={18}
        lines={[
          { text: "php artisan config:publish cors", marker: "normal" },
          {
            text: "php artisan serve --host=0.0.0.0 --port=8000",
            marker: "add",
          },
        ]}
      />

      {/* Wi-Fi IPv4 Bridge Card */}
      <FloatingCard3D
        delayFrames={210}
        tiltX={2}
        tiltY={0}
        accentColor={MODUL11_CONFIG.colors.royalBlue}
        padding="16px 24px"
        style={{ width: "100%" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                transform: `scale(${wifiPulse})`,
                width: 48,
                height: 48,
                borderRadius: 14,
                background: "#DBEAFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Wifi size={26} color="#2563EB" />
            </div>
            <div>
              <div style={{ fontSize: 19, fontWeight: 800, color: "#0F172A" }}>
                Cek IPv4 Laptop via <code style={{ color: "#2563EB" }}>ipconfig</code>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#64748B" }}>
                HP & Laptop wajib 1 jaringan Wi-Fi agar tidak ditolak!
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 16,
              fontWeight: 700,
              color: "#1D4ED8",
              background: "#EFF6FF",
              padding: "8px 14px",
              borderRadius: 12,
              border: "1px solid #BFDBFE",
            }}
          >
            <Globe size={16} />
            <span>192.168.1.15:8000</span>
          </div>
        </div>
      </FloatingCard3D>
    </div>
  );
};
