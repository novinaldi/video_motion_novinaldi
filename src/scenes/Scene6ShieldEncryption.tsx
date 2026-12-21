import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Bug,
  CheckCircle2,
  Home,
  Lock,
  Package,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { SCENES_DATA } from "../constants/scenesData";
import { SceneDurationInfo } from "../types";
import { SceneShell } from "../components/layout/SceneShell";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

const DEFLECTED_BUGS = [
  { id: 1, startX: 430, startY: -170, hitX: 165, hitY: -65, outX: 460, outY: -250, delay: 45 },
  { id: 2, startX: 460, startY: 15, hitX: 165, hitY: 10, outX: 480, outY: 95, delay: 80 },
  { id: 3, startX: 430, startY: 185, hitX: 165, hitY: 85, outX: 460, outY: 260, delay: 115 },
  { id: 4, startX: 450, startY: -95, hitX: 165, hitY: -25, outX: 470, outY: -180, delay: 150 },
];

export const Scene6ShieldEncryption: React.FC<SceneProps> = ({
  durationInfo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SCENES_DATA[5];

  // Gembok Emas (Lock) bergerak turun mengunci paket & mengaktifkan Terowongan HTTPS
  const lockDrop = spring({
    frame: frame - 18,
    fps,
    config: { damping: 12, stiffness: 120 },
  });
  const lockY = interpolate(lockDrop, [0, 1], [-180, -92]);

  // Terowongan Aman HTTPS menyala membungkus jalan raya
  const tunnelGlow = interpolate(frame, [25, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Paket Terenkripsi berjalan mulus dari kiri (-235) ke kanan (+140) di dalam terowongan HTTPS
  const pkgTrip = (frame % 140) / 140;
  const pkgX = interpolate(pkgTrip, [0, 1], [-235, 110]);

  // Perisai Digital (ShieldCheck) bergerak maju menjaga gerbang depan server
  const shieldAdvance = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, stiffness: 110 },
  });
  const shieldX = interpolate(shieldAdvance, [0, 1], [60, 145]);
  const shieldPulse = 1 + Math.sin(frame * 0.2) * 0.05;

  return (
    <SceneShell
      scene={scene}
      durationInfo={durationInfo}
      highlightWords={["Perisai", "Jaringan", "Enkripsi", "Data"]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 32,
          overflow: "hidden",
          background:
            "radial-gradient(circle at 50% 45%, rgba(6, 182, 212, 0.22) 0%, rgba(245, 158, 11, 0.12) 45%, rgba(15, 23, 42, 0.92) 80%)",
          border: "2px solid rgba(56, 189, 248, 0.55)",
          boxShadow:
            "0 0 55px rgba(56, 189, 248, 0.25), inset 0 0 35px rgba(245, 158, 11, 0.12)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "36px 30px",
          boxSizing: "border-box",
        }}
      >
        {/* Top Optimistic Cyan & Gold Security Pills */}
        <div style={{ display: "flex", gap: 18, zIndex: 20 }}>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(245, 158, 11, 0.2)",
              border: "1.5px solid #FBBF24",
              color: "#FEF08A",
              fontFamily: "'Inter', sans-serif",
              fontSize: 17,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Lock size={19} color="#FBBF24" />
            Enkripsi Data End-to-End (HTTPS / TLS)
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(6, 182, 212, 0.22)",
              border: "1.5px solid #38BDF8",
              color: "#E0F2FE",
              fontFamily: "'Inter', sans-serif",
              fontSize: 17,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <ShieldCheck size={19} color="#38BDF8" />
            Pos Satpam Digital (Firewall & WAF)
          </div>
        </div>

        {/* MAIN STAGE: ENCRYPTED HTTPS TUNNEL + GOLD LOCK + FIREWALL SHIELD DEFLECTING BUGS */}
        <div
          style={{
            width: "100%",
            height: 460,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* HTTPS ENCRYPTED TUNNEL WRAPPING THE HIGHWAY */}
          <div
            style={{
              position: "absolute",
              left: 165,
              right: 225,
              height: 156,
              borderRadius: 999,
              background:
                "linear-gradient(90deg, rgba(6, 182, 212, 0.28) 0%, rgba(245, 158, 11, 0.25) 50%, rgba(16, 185, 129, 0.28) 100%)",
              border: "3.5px solid #38BDF8",
              boxShadow: `0 0 ${35 * tunnelGlow}px rgba(56, 189, 248, 0.65), inset 0 0 28px rgba(251, 191, 36, 0.35)`,
              opacity: tunnelGlow,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                position: "absolute",
                bottom: 12,
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 900,
                letterSpacing: "0.18em",
                color: "#FEF08A",
              }}
            >
              🔒 HTTPS ENCRYPTED SECURE TUNNEL 🔒
            </span>
          </div>

          {/* GOLD LOCK DESCENDING TO LOCK THE TUNNEL */}
          <div
            style={{
              position: "absolute",
              left: "41%",
              top: "50%",
              transform: `translate(-42px, ${lockY}px) scale(${lockDrop})`,
              zIndex: 25,
              width: 84,
              height: 84,
              borderRadius: 24,
              background: "linear-gradient(135deg, #FBBF24 0%, #D97706 100%)",
              border: "3px solid #FEF08A",
              boxShadow: "0 0 35px rgba(245, 158, 11, 0.9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Lock size={44} color="#0F172A" strokeWidth={2.6} />
          </div>

          {/* LOCKED DATA PACKAGE TRAVELING SAFELY INSIDE TUNNEL */}
          <div
            style={{
              position: "absolute",
              left: "42%",
              top: "50%",
              transform: `translate(${pkgX - 75}px, -32px)`,
              zIndex: 22,
              padding: "10px 18px",
              borderRadius: 18,
              background: "linear-gradient(135deg, #0284C7 0%, #0369A1 100%)",
              border: "2.5px solid #FEF08A",
              boxShadow: "0 0 24px rgba(56, 189, 248, 0.8)",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Package size={28} color="#FFFFFF" />
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 13,
                fontWeight: 900,
                color: "#FEF08A",
              }}
            >
              AES-256: #9F8A2C
            </span>
            <Lock size={22} color="#FEF08A" />
          </div>

          {/* DIGITAL FIREWALL SHIELD (ShieldCheck) MOVING FORWARD & BOUNCING OFF RED BUGS */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(${shieldX - 58}px, -68px) scale(${shieldPulse})`,
              zIndex: 28,
              width: 120,
              height: 136,
              borderRadius: 32,
              background:
                "linear-gradient(135deg, rgba(6, 182, 212, 0.95) 0%, rgba(16, 185, 129, 0.95) 100%)",
              border: "3.5px solid #FEF08A",
              boxShadow:
                "0 0 45px rgba(56, 189, 248, 0.95), 0 0 25px rgba(245, 158, 11, 0.8)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ShieldCheck size={66} color="#FFFFFF" strokeWidth={2.4} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 11,
                fontWeight: 900,
                color: "#0F172A",
                background: "#FEF08A",
                padding: "2px 8px",
                borderRadius: 999,
                marginTop: 4,
              }}
            >
              FIREWALL
            </span>
          </div>

          {/* RED PARTICLES / BUGS BOUNCING AWAY OFF THE DIGITAL SHIELD */}
          {DEFLECTED_BUGS.map((b) => {
            const localF = Math.max(0, (frame - b.delay) % 90);
            // 0..40: bergerak menuju perisai; 40..90: terpental jauh keluar
            const x = interpolate(
              localF,
              [0, 40, 90],
              [b.startX, b.hitX, b.outX],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const y = interpolate(
              localF,
              [0, 40, 90],
              [b.startY, b.hitY, b.outY],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const rot = localF > 40 ? (localF - 40) * 14 : 0;
            const opacity =
              frame < b.delay
                ? 0
                : interpolate(localF, [0, 15, 75, 90], [0, 1, 1, 0]);

            return (
              <div
                key={b.id}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: `translate(${x - 24}px, ${y - 24}px) rotate(${rot}deg)`,
                  opacity,
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "rgba(239, 68, 68, 0.9)",
                  border: "2px solid #FCA5A5",
                  boxShadow: "0 0 20px rgba(239, 68, 68, 0.8)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 26,
                }}
              >
                <Bug size={26} color="#FFFFFF" />
              </div>
            );
          })}

          {/* LEFT: SMARTPHONE USER */}
          <div
            style={{
              width: 185,
              padding: "20px 14px",
              borderRadius: 24,
              background: "rgba(15, 23, 42, 0.96)",
              border: "2.5px solid #38BDF8",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 20,
            }}
          >
            <Smartphone size={48} color="#38BDF8" />
            <span
              style={{
                marginTop: 8,
                fontFamily: "'Inter', sans-serif",
                fontSize: 17,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              User Aman
            </span>
            <span
              style={{
                marginTop: 2,
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                fontWeight: 700,
                color: "#38BDF8",
              }}
            >
              Data Digembok
            </span>
          </div>

          {/* RIGHT: PROTECTED APPLICATION HOUSE */}
          <div
            style={{
              width: 215,
              padding: "22px 16px",
              borderRadius: 26,
              background: "rgba(15, 23, 42, 0.96)",
              border: "2.5px solid #FBBF24",
              boxShadow: "0 0 30px rgba(245, 158, 11, 0.35)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 20,
            }}
          >
            <Home size={50} color="#FBBF24" />
            <span
              style={{
                marginTop: 10,
                fontFamily: "'Inter', sans-serif",
                fontSize: 18,
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              Server Terlindungi
            </span>
            <div
              style={{
                marginTop: 6,
                display: "flex",
                alignItems: "center",
                gap: 5,
                color: "#34D399",
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              <CheckCircle2 size={16} color="#34D399" />
              100% Terbentengi
            </div>
          </div>
        </div>

        {/* Bottom Summary Banner */}
        <div
          style={{
            padding: "12px 26px",
            borderRadius: 16,
            background: "rgba(15, 23, 42, 0.92)",
            border: "1.5px solid #FBBF24",
            color: "#FEF08A",
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            fontWeight: 800,
            textAlign: "center",
          }}
        >
          Enkripsi Menggembok Paket Data + Pos Satpam Firewall Menangkis Penyusup di Gerbang Depan!
        </div>
      </div>
    </SceneShell>
  );
};
