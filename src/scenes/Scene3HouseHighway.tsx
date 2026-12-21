import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Coins,
  Home,
  KeyRound,
  Package,
  Smartphone,
  Truck,
} from "lucide-react";
import { SCENES_DATA } from "../constants/scenesData";
import { SceneDurationInfo } from "../types";
import { SceneShell } from "../components/layout/SceneShell";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene3HouseHighway: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SCENES_DATA[2];

  const leftCardSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const rightCardSpring = spring({
    frame: frame - 22,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  // Siklus perjalanan Mobil Kurir & Paket Berharga dari Smartphone (kiri) -> Rumah Aplikasi (kanan)
  const tripDuration = 165;
  const tripFrame = (frame + 20) % tripDuration;
  const truckProgress = interpolate(tripFrame, [0, tripDuration - 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Koordinat X dari -255px (kiri jalan raya) ke +255px (kanan jalan raya)
  const truckX = interpolate(truckProgress, [0, 1], [-255, 255]);
  const truckBounceY = Math.sin(frame * 0.45) * 3;

  // Paket kedua berjalan di belakang dengan offset
  const pkgFrame = (frame + 100) % tripDuration;
  const pkgProgress = interpolate(pkgFrame, [0, tripDuration - 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pkgX = interpolate(pkgProgress, [0, 1], [-255, 255]);

  // Garis putus-putus jalan raya bergerak
  const roadDashOffset = -(frame * 4) % 48;

  return (
    <SceneShell
      scene={scene}
      durationInfo={durationInfo}
      highlightWords={["Rumah", "Jalan", "Raya"]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 32,
          overflow: "hidden",
          background:
            "radial-gradient(circle at 50% 45%, rgba(6, 182, 212, 0.16) 0%, rgba(15, 23, 42, 0.88) 75%)",
          border: "1.5px solid rgba(56, 189, 248, 0.38)",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.65)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "38px 32px",
          boxSizing: "border-box",
        }}
      >
        {/* Top Analogy Legend */}
        <div
          style={{
            display: "flex",
            gap: 20,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(56, 189, 248, 0.16)",
              border: "1.5px solid #38BDF8",
              color: "#E0F2FE",
              fontFamily: "'Inter', sans-serif",
              fontSize: 18,
              fontWeight: 800,
            }}
          >
            🏠 Aplikasi = Rumah Modern
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(245, 158, 11, 0.16)",
              border: "1.5px solid #FBBF24",
              color: "#FEF08A",
              fontFamily: "'Inter', sans-serif",
              fontSize: 18,
              fontWeight: 800,
            }}
          >
            🛣️ Jaringan Internet = Jalan Raya Digital
          </div>
        </div>

        {/* MAIN STAGE: SMARTPHONE (LEFT) --- DIGITAL HIGHWAY (CENTER) --- HOUSE APP (RIGHT) */}
        <div
          style={{
            width: "100%",
            position: "relative",
            height: 430,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* DIGITAL HIGHWAY ROAD IN THE MIDDLE */}
          <div
            style={{
              position: "absolute",
              left: 175,
              right: 175,
              height: 150,
              borderRadius: 24,
              background: "linear-gradient(180deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)",
              borderTop: "4px solid #38BDF8",
              borderBottom: "4px solid #38BDF8",
              boxShadow: "0 0 35px rgba(56, 189, 248, 0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* Moving Dashed Center Line */}
            <svg width="100%" height="24" style={{ position: "absolute" }}>
              <line
                x1="0"
                y1="12"
                x2="100%"
                y2="12"
                stroke="#FBBF24"
                strokeWidth="5"
                strokeDasharray="24 24"
                strokeDashoffset={roadDashOffset}
              />
            </svg>

            <span
              style={{
                position: "absolute",
                bottom: 10,
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.18em",
                color: "rgba(148, 163, 184, 0.7)",
              }}
            >
              JALAN RAYA JARINGAN INTERNET
            </span>
          </div>

          {/* MOVING COURIER TRUCK + VALUABLE PACKAGE 1 */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(${truckX - 85}px, ${truckBounceY - 68}px)`,
              zIndex: 15,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 20,
                background:
                  "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
                border: "2.5px solid #FEF08A",
                boxShadow: "0 10px 28px rgba(245, 158, 11, 0.65)",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <Truck size={38} color="#0F172A" strokeWidth={2.4} />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 900,
                    color: "#0F172A",
                  }}
                >
                  PAKET LOGIN &
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 900,
                    color: "#0F172A",
                  }}
                >
                  TRANSFER UANG
                </span>
              </div>
              <KeyRound size={26} color="#0F172A" strokeWidth={2.5} />
            </div>
          </div>

          {/* MOVING VALUABLE PACKAGE 2 */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(${pkgX - 55}px, ${-truckBounceY + 12}px)`,
              zIndex: 14,
              padding: "8px 14px",
              borderRadius: 16,
              background: "rgba(14, 165, 233, 0.92)",
              border: "2px solid #BAE6FD",
              boxShadow: "0 8px 20px rgba(14, 165, 233, 0.55)",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Package size={26} color="#FFFFFF" />
            <Coins size={22} color="#FEF08A" />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              DATA PRIVASI
            </span>
          </div>

          {/* LEFT NODE: SMARTPHONE USER */}
          <div
            style={{
              width: 215,
              padding: "24px 16px",
              borderRadius: 28,
              background: "rgba(15, 23, 42, 0.96)",
              border: "2.5px solid #38BDF8",
              boxShadow: "0 15px 35px rgba(0, 0, 0, 0.65), 0 0 25px rgba(56, 189, 248, 0.3)",
              transform: `scale(${leftCardSpring})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 20,
            }}
          >
            <div
              style={{
                width: 92,
                height: 92,
                borderRadius: 24,
                background: "rgba(56, 189, 248, 0.16)",
                border: "2px solid #38BDF8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 12,
              }}
            >
              <Smartphone size={52} color="#38BDF8" />
            </div>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 20,
                fontWeight: 800,
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              Smartphone User
            </span>
            <span
              style={{
                marginTop: 4,
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: "#38BDF8",
              }}
            >
              Pengirim Paket Data
            </span>
          </div>

          {/* RIGHT NODE: MODERN HOUSE (APPLICATION) */}
          <div
            style={{
              width: 215,
              padding: "24px 16px",
              borderRadius: 28,
              background: "rgba(15, 23, 42, 0.96)",
              border: "2.5px solid #FBBF24",
              boxShadow: "0 15px 35px rgba(0, 0, 0, 0.65), 0 0 25px rgba(245, 158, 11, 0.3)",
              transform: `scale(${rightCardSpring})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 20,
            }}
          >
            <div
              style={{
                width: 92,
                height: 92,
                borderRadius: 24,
                background: "rgba(245, 158, 11, 0.16)",
                border: "2px solid #FBBF24",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 12,
              }}
            >
              <Home size={52} color="#FBBF24" />
            </div>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 20,
                fontWeight: 800,
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              Rumah Aplikasi
            </span>
            <span
              style={{
                marginTop: 4,
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: "#FBBF24",
              }}
            >
              Server Tujuan
            </span>
          </div>
        </div>

        {/* Bottom Explanation Banner */}
        <div
          style={{
            padding: "12px 26px",
            borderRadius: 18,
            background: "rgba(15, 23, 42, 0.9)",
            border: "1px solid rgba(56, 189, 248, 0.35)",
            color: "#BAE6FD",
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            fontWeight: 700,
            textAlign: "center",
          }}
        >
          Setiap Aktivitas Login & Transaksi = Mengirim Paket Berharga Lewat Jalan Raya Internet
        </div>
      </div>
    </SceneShell>
  );
};
