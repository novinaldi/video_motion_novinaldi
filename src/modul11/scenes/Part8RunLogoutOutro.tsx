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
import {
  AlertTriangle,
  CheckCircle2,
  LogOut,
  ShieldOff,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import { Phone3DMockup } from "../components/Phone3DMockup";
import { FloatingCard3D } from "../components/FloatingCard3D";
import { MODUL11_CONFIG } from "../constants/modul11Config";

export const Part8RunLogoutOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline (~17.45s = 1047 frames):
  // 0..320: Tab Profil -> tap Keluar dari Akun di 280 -> Token dihapus di server & HP (330)
  // 330..1047: Redirect ke Login + 2 Checklist Troubleshooting (480) + Outro Banner (660)
  const isTapLogout = frame >= 275 && frame <= 295;
  const isLoggedOut = frame >= 330;

  const badgePop = spring({
    frame: Math.max(0, frame - 335),
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  const outroPop = spring({
    frame: Math.max(0, frame - 660),
    fps,
    config: { damping: 13, stiffness: 115 },
  });

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 28,
      }}
    >
      <Sequence from={278} durationInFrames={20}>
        <Audio src={staticFile("audio/sfx/click.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={335} durationInFrames={45}>
        <Audio src={staticFile("audio/sfx/ding.wav")} volume={0.4} />
      </Sequence>

      {/* Kolom Kiri: Tab Profil -> Logout -> Kembali ke Login */}
      <Phone3DMockup
        width={435}
        height={780}
        rotateY={6}
        rotateX={3}
        accentColor={MODUL11_CONFIG.colors.indigo}
      >
        {isLoggedOut ? (
          <div
            style={{
              height: "100%",
              background: "#F8FAFC",
              padding: "24px 20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 20,
                background: "#D1FAE5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CheckCircle2 size={36} color="#059669" />
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#0F172A" }}>
              Berhasil Keluar!
            </div>
            <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.5 }}>
              Token di server & sesi di <b>AsyncStorage</b> telah dihapus bersih.
              Layar kembali ke <code>/login</code>.
            </div>
          </div>
        ) : (
          /* Layar profil.tsx */
          <div
            style={{
              height: "100%",
              background: "#F8FAFC",
              padding: "24px 20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#64748B",
                  textAlign: "center",
                  marginBottom: 14,
                }}
              >
                (tabs)/profil.tsx
              </div>

              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: 22,
                  padding: "22px 18px",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 10px 26px rgba(15, 23, 42, 0.05)",
                  textAlign: "center",
                  marginBottom: 18,
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: "#DBEAFE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 12px",
                  }}
                >
                  <User size={32} color="#2563EB" />
                </div>
                <div style={{ fontSize: 19, fontWeight: 800, color: "#0F172A" }}>
                  Muhammad Rizki
                </div>
                <div style={{ fontSize: 13, color: "#475569", marginTop: 6 }}>
                  Email: rizki@kampus.ac.id
                </div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#059669",
                    marginTop: 4,
                  }}
                >
                  Nomor HP: 081234567890
                </div>
              </div>

              {/* Tombol Merah Keluar dari Akun */}
              <div
                style={{
                  height: 48,
                  borderRadius: 14,
                  background: "#FEF2F2",
                  border: "1.5px solid #FCA5A5",
                  transform: `scale(${isTapLogout ? 0.94 : 1})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  color: "#DC2626",
                  fontSize: 15,
                  fontWeight: 800,
                }}
              >
                <LogOut size={18} />
                <span>Keluar dari Akun</span>
              </div>
            </div>

            <div
              style={{
                fontSize: 11,
                textAlign: "center",
                color: "#94A3B8",
                fontWeight: 600,
              }}
            >
              logoutApi(token) + clearAuthSession()
            </div>
          </div>
        )}
      </Phone3DMockup>

      {/* Kolom Kanan: Revoke Token + 2 Tips + Outro */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {/* Token Revoked Card */}
        <FloatingCard3D
          delayFrames={15}
          tiltX={3}
          tiltY={-5}
          accentColor={MODUL11_CONFIG.colors.laravelRose}
          padding="18px 22px"
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            {isLoggedOut ? (
              <Trash2 size={22} color="#E11D48" />
            ) : (
              <ShieldOff size={22} color="#E11D48" />
            )}
            <span style={{ fontSize: 18, fontWeight: 800, color: "#0F172A" }}>
              {isLoggedOut ? "Token Dihapus Permanen!" : "Aksi Logout Aman"}
            </span>
          </div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 600,
              color: "#475569",
              transform: `scale(${isLoggedOut ? badgePop : 1})`,
            }}
          >
            {isLoggedOut
              ? "Baris di personal_access_tokens & AsyncStorage dibersihkan."
              : "currentAccessToken()->delete() + multiRemove()"}
          </div>
        </FloatingCard3D>

        {/* Checklist Kendala Umum */}
        <FloatingCard3D
          delayFrames={460}
          tiltX={2}
          tiltY={-4}
          accentColor={MODUL11_CONFIG.colors.amber}
          padding="18px 22px"
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <AlertTriangle size={20} color="#D97706" />
            <span style={{ fontSize: 18, fontWeight: 800, color: "#0F172A" }}>
              2 Cek Wajib Saat Praktikum
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 15, fontWeight: 600, color: "#334155" }}>
            <div>
              1. Cek IP Wi-Fi <code>ipconfig</code> &{" "}
              <code style={{ color: "#2563EB" }}>--host=0.0.0.0</code>
            </div>
            <div>
              2. Pastikan <code style={{ color: "#059669" }}>no_hp</code> ada di{" "}
              <code style={{ color: "#D97706" }}>#[Fillable]</code>
            </div>
          </div>
        </FloatingCard3D>

        {/* Outro Card Novinaldi */}
        <div
          style={{
            transform: `translateY(${interpolate(outroPop, [0, 1], [32, 0])}px) scale(${Math.max(0.92, outroPop)})`,
            opacity: frame >= 630 ? Math.max(0.3, outroPop) : 0.25,
          }}
        >
          <FloatingCard3D
            delayFrames={0}
            tiltX={2}
            tiltY={-3}
            accentColor={MODUL11_CONFIG.colors.royalBlue}
            padding="18px 22px"
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Img
                src={staticFile(MODUL11_CONFIG.profileImagePath)}
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2.5px solid #2563EB",
                }}
              />
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 19,
                    fontWeight: 800,
                    color: "#2563EB",
                  }}
                >
                  <Sparkles size={18} />
                  <span>Selamat Praktikum Modul 11!</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#475569", marginTop: 2 }}>
                  Novinaldi, S.Kom., M.Kom. • Aplikasi Mobile 2
                </div>
              </div>
            </div>
          </FloatingCard3D>
        </div>
      </div>
    </div>
  );
};
