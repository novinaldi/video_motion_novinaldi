import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Database,
  LockOpen,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { FloatingCard3D } from "../components/FloatingCard3D";
import { MODUL11_CONFIG } from "../constants/modul11Config";

export const Part1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const avatarPop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 110 },
  });

  // 3D Flip transform between Statis -> Real-Time Backend around frame 320 (~5.3s)
  const flipProgress = spring({
    frame: Math.max(0, frame - 320),
    fps,
    config: { damping: 15, stiffness: 90 },
  });

  const isBackShown = flipProgress >= 0.5;
  const flipDeg = interpolate(flipProgress, [0, 1], [0, 180]);

  const badges = [
    { label: "Laravel 13", color: MODUL11_CONFIG.colors.laravelRose, x: -260, y: -25 },
    { label: "Sanctum API", color: MODUL11_CONFIG.colors.royalBlue, x: 260, y: -25 },
    { label: "MySQL + Fetch", color: MODUL11_CONFIG.colors.emerald, x: 0, y: 140 },
  ];

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 38,
      }}
    >
      {/* 3D Presenter Avatar + Orbiting Tech Pills */}
      <div
        style={{
          position: "relative",
          width: 680,
          height: 310,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          perspective: 1400,
        }}
      >
        {/* Outer Glowing Light Ring */}
        <div
          style={{
            position: "absolute",
            width: 248,
            height: 248,
            borderRadius: "50%",
            border: "3px dashed rgba(37, 99, 235, 0.25)",
            transform: `rotate(${frame * 0.45}deg) scale(${avatarPop})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 218,
            height: 218,
            borderRadius: "50%",
            background:
              "linear-gradient(135deg, rgba(37,99,235,0.18), rgba(244,63,94,0.15))",
            transform: `scale(${avatarPop})`,
            filter: "blur(10px)",
          }}
        />

        {/* Avatar Photo */}
        <div
          style={{
            transform: `scale(${avatarPop})`,
            width: 196,
            height: 196,
            borderRadius: "50%",
            padding: 6,
            background: "linear-gradient(135deg, #2563EB, #4F46E5, #F43F5E)",
            boxShadow: "0 24px 50px rgba(37, 99, 235, 0.28)",
            zIndex: 10,
          }}
        >
          <Img
            src={staticFile(MODUL11_CONFIG.profileImagePath)}
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              objectFit: "cover",
              background: "#FFFFFF",
            }}
          />
        </div>

        {/* Floating 3D Tech Badges */}
        {badges.map((b, i) => {
          const bPop = spring({
            frame: Math.max(0, frame - 20 - i * 14),
            fps,
            config: { damping: 12, stiffness: 130 },
          });
          const floatY = Math.sin(frame * 0.05 + i * 2) * 8;
          return (
            <div
              key={b.label}
              style={{
                position: "absolute",
                transform: `translate(${b.x}px, ${b.y + floatY}px) scale(${bPop})`,
                opacity: bPop,
                background: "#FFFFFF",
                border: `1.5px solid ${b.color}38`,
                borderBottom: `4px solid ${b.color}45`,
                padding: "10px 20px",
                borderRadius: 18,
                boxShadow: `0 16px 34px rgba(15, 23, 42, 0.09), 0 6px 16px ${b.color}20`,
                display: "flex",
                alignItems: "center",
                gap: 8,
                zIndex: 20,
              }}
            >
              <Sparkles size={18} color={b.color} />
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: "#0F172A",
                }}
              >
                {b.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Greeting Bubble */}
      <FloatingCard3D
        delayFrames={15}
        tiltX={2}
        tiltY={-2}
        accentColor={MODUL11_CONFIG.colors.royalBlue}
        padding="18px 32px"
        borderRadius={22}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 24,
            fontWeight: 800,
            color: "#0F172A",
          }}
        >
          <span style={{ fontSize: 28 }}>👋</span>
          <span>Halo, saya Novinaldi — Selamat belajar kembali!</span>
        </div>
      </FloatingCard3D>

      {/* 3D Flip Card: Statis -> Terhubung Database Asli */}
      <div
        style={{
          perspective: 1800,
          width: 880,
          height: 360,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
            transformStyle: "preserve-3d",
            transform: `rotateY(${flipDeg}deg)`,
          }}
        >
          {/* Sisi Depan: Form Statis */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              background: "#FFFFFF",
              borderRadius: 30,
              border: "2px solid rgba(244, 63, 94, 0.25)",
              borderBottom: "6px solid rgba(244, 63, 94, 0.30)",
              boxShadow: "0 26px 60px rgba(244, 63, 94, 0.12)",
              padding: "34px 40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: isBackShown ? 0 : 1,
            }}
          >
            <div style={{ maxWidth: 530 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#FFE4E6",
                  color: "#E11D48",
                  padding: "6px 14px",
                  borderRadius: 99,
                  fontSize: 15,
                  fontWeight: 800,
                  marginBottom: 14,
                }}
              >
                <LockOpen size={16} />
                <span>SEBELUMNYA (MODUL 10)</span>
              </div>
              <h3
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  color: "#0F172A",
                  margin: "0 0 10px 0",
                }}
              >
                Login & Register Masih Statis
              </h3>
              <p
                style={{
                  fontSize: 21,
                  color: "#475569",
                  margin: 0,
                  lineHeight: 1.45,
                }}
              >
                Asal input terisi langsung masuk ke Home. Data akun belum
                dicek atau disimpan ke database mana pun.
              </p>
            </div>
            <div
              style={{
                width: 170,
                height: 170,
                borderRadius: 32,
                background: "#FFF1F2",
                border: "2px solid #FECDD3",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
              }}
            >
              <Smartphone size={58} color="#F43F5E" />
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  color: "#E11D48",
                }}
              >
                Offline UI
              </span>
            </div>
          </div>

          {/* Sisi Belakang: Aplikasi Beneran Terhubung Laravel 13 + MySQL */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              background: "linear-gradient(135deg, #FFFFFF 0%, #EFF6FF 100%)",
              borderRadius: 30,
              border: "2px solid rgba(37, 99, 235, 0.30)",
              borderBottom: "6px solid rgba(37, 99, 235, 0.35)",
              boxShadow: "0 28px 64px rgba(37, 99, 235, 0.16)",
              padding: "34px 40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: isBackShown ? 1 : 0,
            }}
          >
            <div style={{ maxWidth: 530 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#DBEAFE",
                  color: "#1D4ED8",
                  padding: "6px 14px",
                  borderRadius: 99,
                  fontSize: 15,
                  fontWeight: 800,
                  marginBottom: 14,
                }}
              >
                <ShieldCheck size={16} />
                <span>TARGET MODUL 11</span>
              </div>
              <h3
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  color: "#0F172A",
                  margin: "0 0 10px 0",
                }}
              >
                Terhubung Laravel 13 & MySQL
              </h3>
              <p
                style={{
                  fontSize: 21,
                  color: "#334155",
                  margin: 0,
                  lineHeight: 1.45,
                }}
              >
                Autentikasi nyata memakai Sanctum API Token, fetch(), dan sesi
                permanen di memori HP via AsyncStorage.
              </p>
            </div>
            <div
              style={{
                width: 170,
                height: 170,
                borderRadius: 32,
                background: "#DBEAFE",
                border: "2px solid #93C5FD",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", gap: 8 }}>
                <Server size={44} color="#2563EB" />
                <Database size={44} color="#059669" />
              </div>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  color: "#1D4ED8",
                }}
              >
                Full-Stack Sync
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
