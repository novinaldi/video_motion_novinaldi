import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Bug,
  DoorOpen,
  Eye,
  Home,
  KeyRound,
  Package,
  Skull,
  Smartphone,
  Unlock,
} from "lucide-react";
import { SCENES_DATA } from "../constants/scenesData";
import { SceneDurationInfo } from "../types";
import { SceneShell } from "../components/layout/SceneShell";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene4FatalGap: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SCENES_DATA[3];

  // Siklus penyergapan (240 frames per siklus agar terlihat dramatis & berulang selama narasi 18 detik)
  const cycleFrame = frame % 240;

  // Fase 1 (0..95): Paket transparan berjalan dari kiri (-250) ke tengah jalan raya (-20)
  // Fase 2 (95..140): Peretas Merah turun menyergap dari atas (-210 -> -15)
  // Fase 3 (140..215): Peretas menarik paket transparan ke atas keluar dari jalan raya (-15 -> -190)
  const pkgX = interpolate(cycleFrame, [0, 95], [-250, -20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pkgY = interpolate(cycleFrame, [135, 205], [0, -185], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const hackerY = interpolate(
    cycleFrame,
    [70, 120, 135, 205],
    [-225, -18, -18, -195],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const hackerOpacity = interpolate(
    cycleFrame,
    [65, 85, 205, 225],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const isSnatched = cycleFrame >= 120 && cycleFrame <= 215;

  // Animasi Pintu Belakang Terbuka Tanpa Gembok di Rumah sebelah kanan
  const doorPulse = (Math.sin(frame * 0.25) + 1) * 0.5;
  const cardSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  return (
    <SceneShell
      scene={scene}
      durationInfo={durationInfo}
      highlightWords={["Celah", "Fatal", "Jaringan"]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 32,
          overflow: "hidden",
          background:
            "radial-gradient(circle at 50% 45%, rgba(239, 68, 68, 0.18) 0%, rgba(15, 23, 42, 0.9) 75%)",
          border: "1.5px solid rgba(239, 68, 68, 0.45)",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.65)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "34px 30px",
          boxSizing: "border-box",
        }}
      >
        {/* Top Dual Vulnerability Badges */}
        <div style={{ display: "flex", gap: 18, zIndex: 20 }}>
          <div
            style={{
              padding: "9px 20px",
              borderRadius: 999,
              background: "rgba(239, 68, 68, 0.2)",
              border: "1.5px solid #F87171",
              color: "#FECACA",
              fontFamily: "'Inter', sans-serif",
              fontSize: 16,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Eye size={18} color="#F87171" />
            Paket Plastik Bening (HTTP Tanpa Enkripsi)
          </div>
          <div
            style={{
              padding: "9px 20px",
              borderRadius: 999,
              background: "rgba(245, 158, 11, 0.2)",
              border: "1.5px solid #FBBF24",
              color: "#FEF08A",
              fontFamily: "'Inter', sans-serif",
              fontSize: 16,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <DoorOpen size={18} color="#FBBF24" />
            Pintu Belakang Server Terbuka Tanpa Gembok
          </div>
        </div>

        {/* STAGE CENTER: UNPROTECTED HIGHWAY + HACKER AMBUSH + OPEN BACKDOOR HOUSE */}
        <div
          style={{
            width: "100%",
            height: 470,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Unprotected Highway */}
          <div
            style={{
              position: "absolute",
              left: 165,
              right: 235,
              height: 138,
              borderRadius: 20,
              background: "rgba(15, 23, 42, 0.95)",
              borderTop: "3px dashed #EF4444",
              borderBottom: "3px dashed #EF4444",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                position: "absolute",
                bottom: 8,
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: "#F87171",
              }}
            >
              JALUR JARINGAN TANPA PENGAWALAN
            </span>
          </div>

          {/* RED HACKER (Skull + Bug) DESCENDING & SNATCHING THE TRANSPARENT PACKAGE */}
          <div
            style={{
              position: "absolute",
              left: "46%",
              top: "50%",
              transform: `translate(-95px, ${hackerY - 95}px)`,
              opacity: hackerOpacity,
              zIndex: 25,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                padding: "12px 20px",
                borderRadius: 24,
                background:
                  "linear-gradient(135deg, #DC2626 0%, #991B1B 100%)",
                border: "2.5px solid #FCA5A5",
                boxShadow: "0 0 35px rgba(239, 68, 68, 0.95)",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <Skull size={36} color="#FFFFFF" />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 14,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  PENJAHAT SIBER
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#FECACA",
                  }}
                >
                  MENYERGAP PAKET!
                </span>
              </div>
              <Bug size={28} color="#FEF08A" />
            </div>
            {/* Laser Grabber tether */}
            <div
              style={{
                width: 4,
                height: 36,
                background: "#EF4444",
                boxShadow: "0 0 12px #EF4444",
              }}
            />
          </div>

          {/* TRANSPARENT PLASTIC PACKAGE WITHOUT PADLOCK */}
          <div
            style={{
              position: "absolute",
              left: "46%",
              top: "50%",
              transform: `translate(${pkgX - 85}px, ${pkgY - 40}px)`,
              zIndex: 22,
              padding: "12px 18px",
              borderRadius: 20,
              background: isSnatched
                ? "rgba(239, 68, 68, 0.28)"
                : "rgba(255, 255, 255, 0.12)",
              border: `2.5px dashed ${isSnatched ? "#EF4444" : "#E2E8F0"}`,
              backdropFilter: "blur(4px)",
              boxShadow: isSnatched
                ? "0 0 30px rgba(239, 68, 68, 0.85)"
                : "0 8px 24px rgba(255, 255, 255, 0.18)",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Package size={32} color="#F8FAFC" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  fontWeight: 900,
                  color: "#FEF08A",
                }}
              >
                PLASTIK BENING
              </span>
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                PIN: 123456 (TERLIHAT!)
              </span>
            </div>
            <Unlock size={26} color="#F87171" />
          </div>

          {/* LEFT: SMARTPHONE SENDER */}
          <div
            style={{
              width: 185,
              padding: "20px 14px",
              borderRadius: 24,
              background: "rgba(15, 23, 42, 0.95)",
              border: "2px solid #38BDF8",
              transform: `scale(${cardSpring})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 20,
            }}
          >
            <Smartphone size={48} color="#38BDF8" />
            <span
              style={{
                marginTop: 10,
                fontFamily: "'Inter', sans-serif",
                fontSize: 17,
                fontWeight: 800,
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              User Login
            </span>
            <span
              style={{
                marginTop: 4,
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                fontWeight: 700,
                color: "#94A3B8",
                textAlign: "center",
              }}
            >
              Kirim Tanpa Gembok
            </span>
          </div>

          {/* RIGHT: HOUSE WITH WIDE OPEN BACKDOOR (DoorOpen + Unlock) */}
          <div
            style={{
              width: 255,
              padding: "22px 18px",
              borderRadius: 26,
              background: "rgba(15, 23, 42, 0.96)",
              border: "2.5px solid #EF4444",
              boxShadow: `0 0 ${20 + doorPulse * 25}px rgba(239, 68, 68, 0.55)`,
              transform: `scale(${cardSpring})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 20,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Home size={46} color="#FBBF24" />
              <DoorOpen size={52} color="#EF4444" />
              <Unlock size={38} color="#F87171" />
            </div>

            <span
              style={{
                marginTop: 12,
                fontFamily: "'Inter', sans-serif",
                fontSize: 19,
                fontWeight: 900,
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              Rumah Aplikasi
            </span>

            <div
              style={{
                marginTop: 8,
                padding: "6px 12px",
                borderRadius: 10,
                background: "rgba(239, 68, 68, 0.25)",
                border: "1px solid #EF4444",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <KeyRound size={15} color="#FCA5A5" />
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  fontWeight: 800,
                  color: "#FCA5A5",
                }}
              >
                PINTU BELAKANG TERBUKA!
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Caption */}
        <div
          style={{
            padding: "12px 24px",
            borderRadius: 16,
            background: "rgba(15, 23, 42, 0.9)",
            border: "1px solid rgba(239, 68, 68, 0.45)",
            color: "#FECACA",
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            fontWeight: 700,
            textAlign: "center",
          }}
        >
          Data Tanpa Enkripsi & Port Terbuka = Sasaran Empuk Penyadapan di Tengah Jalan
        </div>
      </div>
    </SceneShell>
  );
};
