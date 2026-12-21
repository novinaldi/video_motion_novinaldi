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
  CheckCircle2,
  ClipboardList,
  HardDrive,
  Home,
  KeyRound,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  User,
} from "lucide-react";
import { Phone3DMockup } from "../components/Phone3DMockup";
import { FloatingCard3D } from "../components/FloatingCard3D";
import { MODUL11_CONFIG } from "../constants/modul11Config";

export const Part7RunLoginAuto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline (~17.5s = 1050 frames):
  // 0..240: Login Screen -> tap Masuk Sekarang di 215 -> Sanctum Token issued di 260
  // 320..660: Home Screen muncul ("Terhubung ke Server Laravel 13", Halo Muhammad Rizki!)
  // 660..775: Simulasi Tutup & Buka Ulang App -> index.tsx cek AsyncStorage -> Auto-Login ke /home di 775!
  const isTapLogin = frame >= 210 && frame <= 232;
  const isTokenIssued = frame >= 260;
  const isHomeScreen = frame >= 320 && frame < 660;
  const isRestartSplash = frame >= 660 && frame < 775;
  const isAutoLoggedIn = frame >= 775;

  const tokenPop = spring({
    frame: Math.max(0, frame - 260),
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  const autoPop = spring({
    frame: Math.max(0, frame - 660),
    fps,
    config: { damping: 14, stiffness: 120 },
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
      <Sequence from={212} durationInFrames={20}>
        <Audio src={staticFile("audio/sfx/click.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={315} durationInFrames={45}>
        <Audio src={staticFile("audio/sfx/ding.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={775} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/pop.wav")} volume={0.5} />
      </Sequence>

      {/* Kolom Kiri: Live Running App (Login -> Home -> Auto-Login Splash -> Home) */}
      <Phone3DMockup
        width={440}
        height={780}
        rotateY={6}
        rotateX={3}
        accentColor={MODUL11_CONFIG.colors.royalBlue}
      >
        {isRestartSplash ? (
          /* Layar index.tsx mengecek getAuthSession() */
          <div
            style={{
              height: "100%",
              background: "#F8FAFC",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
              gap: 14,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                border: "5px solid #DBEAFE",
                borderTopColor: "#2563EB",
                transform: `rotate(${frame * 10}deg)`,
              }}
            />
            <div style={{ fontSize: 16, fontWeight: 800, color: "#0F172A" }}>
              Aplikasi Dibuka Ulang...
            </div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                color: "#2563EB",
                background: "#EFF6FF",
                padding: "6px 12px",
                borderRadius: 10,
              }}
            >
              getAuthSession() ➔ Token Ada!
            </div>
          </div>
        ) : isHomeScreen || isAutoLoggedIn ? (
          /* Layar home.tsx */
          <div
            style={{
              height: "100%",
              background: "#F8FAFC",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ padding: "18px 18px" }}>
              {/* Status Badge Hijau */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: "#D1FAE5",
                  color: "#059669",
                  padding: "6px 12px",
                  borderRadius: 99,
                  fontSize: 11,
                  fontWeight: 800,
                  marginBottom: 14,
                }}
              >
                <CheckCircle2 size={14} />
                <span>Terhubung ke Server Laravel 13</span>
              </div>

              {/* Welcome Card */}
              <div
                style={{
                  background: "linear-gradient(135deg, #2563EB, #4F46E5)",
                  borderRadius: 22,
                  padding: "20px 18px",
                  color: "#FFFFFF",
                  boxShadow: "0 14px 30px rgba(37, 99, 235, 0.25)",
                  marginBottom: 16,
                }}
              >
                <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600 }}>
                  Portal Praktikum Mobile 2
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
                  Halo, Muhammad Rizki!
                </div>
                <div style={{ fontSize: 13, opacity: 0.9, marginTop: 2 }}>
                  rizki@kampus.ac.id
                </div>
              </div>

              {/* Marketplace Mini Grid Preview */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                }}
              >
                {["Produk Toko", "Riwayat Order", "Stok Gudang", "Laporan"].map(
                  (item) => (
                    <div
                      key={item}
                      style={{
                        background: "#FFFFFF",
                        borderRadius: 16,
                        padding: 14,
                        border: "1px solid #E2E8F0",
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                      }}
                    >
                      <ShoppingBag size={20} color="#2563EB" />
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: "#1E293B",
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  )
                )}
              </div>

              {isAutoLoggedIn && (
                <div
                  style={{
                    marginTop: 14,
                    background: "#FEF3C7",
                    border: "1.5px solid #F59E0B",
                    borderRadius: 14,
                    padding: "10px 14px",
                    fontSize: 12,
                    fontWeight: 800,
                    color: "#92400E",
                    textAlign: "center",
                  }}
                >
                  ⚡ Auto-Login Aktif! Langsung masuk /home
                </div>
              )}
            </div>

            {/* Bottom Navigation 5 Tab */}
            <div
              style={{
                height: 62,
                background: "#FFFFFF",
                borderTop: "1px solid #E2E8F0",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
                padding: "0 6px",
              }}
            >
              <div style={{ textAlign: "center", color: "#2563EB" }}>
                <Home size={18} style={{ margin: "0 auto" }} />
                <div style={{ fontSize: 9, fontWeight: 800 }}>Home</div>
              </div>
              <div style={{ textAlign: "center", color: "#94A3B8" }}>
                <ShoppingBag size={18} style={{ margin: "0 auto" }} />
                <div style={{ fontSize: 9, fontWeight: 600 }}>Produk</div>
              </div>
              <div style={{ textAlign: "center", color: "#94A3B8" }}>
                <ShoppingCart size={18} style={{ margin: "0 auto" }} />
                <div style={{ fontSize: 9, fontWeight: 600 }}>Keranjang</div>
              </div>
              <div style={{ textAlign: "center", color: "#94A3B8" }}>
                <ClipboardList size={18} style={{ margin: "0 auto" }} />
                <div style={{ fontSize: 9, fontWeight: 600 }}>Riwayat</div>
              </div>
              <div style={{ textAlign: "center", color: "#94A3B8" }}>
                <User size={18} style={{ margin: "0 auto" }} />
                <div style={{ fontSize: 9, fontWeight: 600 }}>Profil</div>
              </div>
            </div>
          </div>
        ) : (
          /* Layar login.tsx */
          <div
            style={{
              height: "100%",
              background: "#F8FAFC",
              padding: "24px 20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  background: "#DBEAFE",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 10px",
                }}
              >
                <ShieldCheck size={28} color="#2563EB" />
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#0F172A" }}>
                Selamat Datang
              </div>
              <div style={{ fontSize: 12, color: "#64748B", fontWeight: 600 }}>
                login.tsx • POST /api/login
              </div>
            </div>

            <div
              style={{
                background: "#FFFFFF",
                borderRadius: 20,
                padding: 18,
                border: "1px solid #E2E8F0",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#334155" }}>
                  Alamat Email
                </div>
                <div
                  style={{
                    marginTop: 4,
                    padding: "9px 12px",
                    borderRadius: 10,
                    border: "1.5px solid #2563EB",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#0F172A",
                  }}
                >
                  rizki@kampus.ac.id
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#334155" }}>
                  Kata Sandi
                </div>
                <div
                  style={{
                    marginTop: 4,
                    padding: "9px 12px",
                    borderRadius: 10,
                    border: "1.5px solid #CBD5E1",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#0F172A",
                  }}
                >
                  ••••••••
                </div>
              </div>

              <div
                style={{
                  marginTop: 6,
                  height: 46,
                  borderRadius: 14,
                  background: "#2563EB",
                  transform: `scale(${isTapLogin ? 0.94 : 1})`,
                  color: "#FFFFFF",
                  fontSize: 15,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 8px 20px rgba(37, 99, 235, 0.3)",
                }}
              >
                Masuk Sekarang →
              </div>
            </div>
          </div>
        )}
      </Phone3DMockup>

      {/* Kolom Kanan: Sanctum Token + AsyncStorage + Siklus Auto-Login */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {/* Card 1: Token Terbit */}
        <FloatingCard3D
          delayFrames={20}
          tiltX={3}
          tiltY={-5}
          accentColor={MODUL11_CONFIG.colors.amber}
          padding="20px 22px"
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <KeyRound size={20} color="#D97706" />
              <span style={{ fontSize: 18, fontWeight: 800, color: "#0F172A" }}>
                personal_access_tokens
              </span>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                background: isTokenIssued ? "#FEF3C7" : "#F1F5F9",
                color: isTokenIssued ? "#B45309" : "#64748B",
                padding: "4px 10px",
                borderRadius: 99,
              }}
            >
              {isTokenIssued ? "200 OK • Token Terbit" : "Menunggu Login"}
            </span>
          </div>

          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 14,
              background: "#FFFBEB",
              border: "1px solid #FDE68A",
              padding: "10px 14px",
              borderRadius: 12,
              color: "#92400E",
              transform: `scale(${isTokenIssued ? tokenPop : 0.96})`,
              opacity: isTokenIssued ? 1 : 0.45,
            }}
          >
            Bearer 1|xK9mPzQ82vL0wR7t...
          </div>
        </FloatingCard3D>

        {/* Card 2: AsyncStorage Save */}
        <FloatingCard3D
          delayFrames={65}
          tiltX={3}
          tiltY={-5}
          accentColor={MODUL11_CONFIG.colors.royalBlue}
          padding="20px 22px"
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <HardDrive size={20} color="#2563EB" />
            <span style={{ fontSize: 18, fontWeight: 800, color: "#0F172A" }}>
              saveAuthSession()
            </span>
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              background: "#EFF6FF",
              borderRadius: 12,
              padding: "10px 14px",
              color: "#1E40AF",
              lineHeight: 1.55,
            }}
          >
            <div>@novinaldiapp_token : "1|xK9m..."</div>
            <div>@novinaldiapp_user &nbsp;: {"{ name: 'Muhammad Rizki' }"}</div>
          </div>
        </FloatingCard3D>

        {/* Card 3: Auto-Login Flow */}
        <div
          style={{
            transform: `translateY(${interpolate(autoPop, [0, 1], [28, 0])}px)`,
            opacity: frame >= 640 ? Math.max(0.4, autoPop) : 0.35,
          }}
        >
          <FloatingCard3D
            delayFrames={0}
            tiltX={2}
            tiltY={-4}
            accentColor={MODUL11_CONFIG.colors.emerald}
            padding="20px 22px"
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <RotateCcw size={20} color="#059669" />
              <span style={{ fontSize: 18, fontWeight: 800, color: "#0F172A" }}>
                Auto-Login via <code style={{ color: "#059669" }}>index.tsx</code>
              </span>
            </div>
            <p style={{ fontSize: 15, fontWeight: 600, color: "#475569", margin: 0, lineHeight: 1.45 }}>
              Tutup penuh Expo Go lalu buka lagi: token terbaca di{" "}
              <b>AsyncStorage</b> ➔ langsung diarahkan ke <code>/home</code>.
            </p>
          </FloatingCard3D>
        </div>
      </div>
    </div>
  );
};
