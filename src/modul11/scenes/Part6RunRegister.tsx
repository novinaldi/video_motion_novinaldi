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
  CheckCircle2,
  Database,
  Loader2,
  Send,
  UserPlus,
} from "lucide-react";
import { Phone3DMockup } from "../components/Phone3DMockup";
import { FloatingCard3D } from "../components/FloatingCard3D";
import { MODUL11_CONFIG } from "../constants/modul11Config";

export const Part6RunRegister: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Simulasi ketikan bertahap
  const namaFull = "Muhammad Rizki";
  const emailFull = "rizki@kampus.ac.id";
  const hpFull = "081234567890";

  const namaLen = Math.floor(
    interpolate(frame, [90, 185], [0, namaFull.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const emailLen = Math.floor(
    interpolate(frame, [190, 285], [0, emailFull.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const hpLen = Math.floor(
    interpolate(frame, [290, 385], [0, hpFull.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const passCount = Math.floor(
    interpolate(frame, [390, 445], [0, 8], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Tap button di frame 465 (~7.7s), loading 475..590, sukses >= 590 (~9.8s)
  const isTapFrame = frame >= 458 && frame <= 478;
  const isLoading = frame >= 475 && frame < 595;
  const isSuccess = frame >= 595;

  const packetProgress = interpolate(frame, [485, 585], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dbRowPop = spring({
    frame: Math.max(0, frame - 585),
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  const alertPop = spring({
    frame: Math.max(0, frame - 615),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 28,
        position: "relative",
      }}
    >
      {/* Audio UI SFX */}
      <Sequence from={95} durationInFrames={50}>
        <Audio src={staticFile("audio/sfx/typing.wav")} volume={0.35} />
      </Sequence>
      <Sequence from={462} durationInFrames={20}>
        <Audio src={staticFile("audio/sfx/click.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={595} durationInFrames={45}>
        <Audio src={staticFile("audio/sfx/ding.wav")} volume={0.5} />
      </Sequence>

      {/* Kolom Kiri: Live Running App di Smartphone 3D */}
      <Phone3DMockup
        width={440}
        height={780}
        rotateY={7}
        rotateX={3}
        accentColor={MODUL11_CONFIG.colors.emerald}
      >
        <div
          style={{
            padding: "16px 20px",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            background: "#F8FAFC",
            position: "relative",
          }}
        >
          {/* Header RegisterScreen */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginBottom: 14,
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 15,
                background: "#DBEAFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 8,
              }}
            >
              <UserPlus size={24} color="#2563EB" />
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#0F172A" }}>
              Buat Akun Baru
            </div>
            <div style={{ fontSize: 11, color: "#64748B", fontWeight: 600 }}>
              register.tsx • POST /api/register
            </div>
          </div>

          {/* Card Form */}
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: 20,
              padding: "16px 16px",
              border: "1px solid #E2E8F0",
              boxShadow: "0 8px 24px rgba(15, 23, 42, 0.05)",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <MockField
              label="Nama Lengkap"
              value={namaFull.slice(0, namaLen)}
              placeholder="Contoh: Muhammad Rizki"
              focused={frame >= 90 && frame < 190}
            />
            <MockField
              label="Alamat Email"
              value={emailFull.slice(0, emailLen)}
              placeholder="nama@kampus.ac.id"
              focused={frame >= 190 && frame < 290}
            />
            <MockField
              label="Nomor HP / WhatsApp"
              value={hpFull.slice(0, hpLen)}
              placeholder="081234567890"
              focused={frame >= 290 && frame < 390}
              highlightBadge="+ Field Baru"
            />
            <MockField
              label="Kata Sandi"
              value={"•".repeat(passCount)}
              placeholder="Minimal 6 karakter"
              focused={frame >= 390 && frame < 455}
            />

            {/* Tombol Daftar Akun */}
            <div
              style={{
                marginTop: 6,
                height: 46,
                borderRadius: 14,
                background: isLoading ? "#60A5FA" : "#2563EB",
                transform: `scale(${isTapFrame ? 0.94 : 1})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                color: "#FFFFFF",
                fontWeight: 800,
                fontSize: 15,
                boxShadow: "0 8px 20px rgba(37, 99, 235, 0.3)",
                position: "relative",
              }}
            >
              {isLoading ? (
                <>
                  <Loader2
                    size={18}
                    style={{ transform: `rotate(${frame * 9}deg)` }}
                  />
                  <span>Mengirim ke Server...</span>
                </>
              ) : (
                <span>Daftar Akun ✓</span>
              )}

              {/* Tap Ripple Indicator */}
              {isTapFrame && (
                <div
                  style={{
                    position: "absolute",
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    border: "3px solid rgba(255,255,255,0.9)",
                    background: "rgba(255,255,255,0.35)",
                  }}
                />
              )}
            </div>
          </div>

          {/* Native Alert Banner on Success (tanpa memburamkan form) */}
          {isSuccess && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `rgba(15, 23, 42, ${0.18 * alertPop})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
                zIndex: 30,
              }}
            >
              <div
                style={{
                  transform: `scale(${Math.max(0.75, alertPop)})`,
                  opacity: alertPop,
                  background: "#FFFFFF",
                  borderRadius: 22,
                  padding: "20px 18px",
                  width: "100%",
                  boxShadow: "0 22px 45px rgba(15, 23, 42, 0.25)",
                  border: "2px solid #10B981",
                  textAlign: "center",
                }}
              >
                <CheckCircle2
                  size={38}
                  color="#059669"
                  style={{ margin: "0 auto 8px" }}
                />
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 800,
                    color: "#0F172A",
                    marginBottom: 4,
                  }}
                >
                  Pendaftaran Berhasil!
                </div>
                <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.4 }}>
                  Akun atas nama <b>Muhammad Rizki</b> telah tersimpan ke
                  database.
                </div>
              </div>
            </div>
          )}
        </div>
      </Phone3DMockup>

      {/* Kolom Kanan: JSON Payload + MySQL Table Live Insert */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        {/* Step 1: JSON Packet */}
        <FloatingCard3D
          delayFrames={30}
          tiltX={3}
          tiltY={-5}
          accentColor={MODUL11_CONFIG.colors.royalBlue}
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
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Send size={18} color="#2563EB" />
              <span style={{ fontSize: 18, fontWeight: 800, color: "#0F172A" }}>
                fetch() Payload JSON
              </span>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: "#2563EB",
                background: "#DBEAFE",
                padding: "4px 10px",
                borderRadius: 99,
              }}
            >
              POST /register
            </span>
          </div>

          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 14,
              lineHeight: 1.6,
              background: "#F8FAFC",
              padding: "12px 14px",
              borderRadius: 14,
              border: "1px solid #E2E8F0",
              color: "#334155",
            }}
          >
            <div>{"{"}</div>
            <div>&nbsp;&nbsp;"name": "{namaFull.slice(0, namaLen)}",</div>
            <div>&nbsp;&nbsp;"email": "{emailFull.slice(0, emailLen)}",</div>
            <div style={{ color: "#059669", fontWeight: 700 }}>
              &nbsp;&nbsp;"no_hp": "{hpFull.slice(0, hpLen)}",
            </div>
            <div>&nbsp;&nbsp;"password": "{'*'.repeat(passCount)}"</div>
            <div>{"}"}</div>
          </div>

          {/* Animated Transmission Beam */}
          {frame >= 480 && (
            <div
              style={{
                marginTop: 12,
                height: 8,
                borderRadius: 99,
                background: "#E2E8F0",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${packetProgress * 100}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #2563EB, #10B981)",
                  borderRadius: 99,
                }}
              />
            </div>
          )}
        </FloatingCard3D>

        {/* Step 2: MySQL Tabel users Live Row */}
        <FloatingCard3D
          delayFrames={80}
          tiltX={3}
          tiltY={-5}
          accentColor={MODUL11_CONFIG.colors.emerald}
          padding="20px 22px"
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Database size={20} color="#059669" />
              <span style={{ fontSize: 18, fontWeight: 800, color: "#0F172A" }}>
                MySQL • Tabel <code style={{ color: "#059669" }}>users</code>
              </span>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: isSuccess ? "#047857" : "#64748B",
                background: isSuccess ? "#D1FAE5" : "#F1F5F9",
                padding: "4px 10px",
                borderRadius: 99,
              }}
            >
              {isSuccess ? "201 Created ✓" : "Menunggu..."}
            </span>
          </div>

          {/* Table Header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "40px 1.2fr 1.1fr",
              gap: 8,
              fontSize: 12,
              fontWeight: 800,
              color: "#64748B",
              padding: "8px 12px",
              background: "#F1F5F9",
              borderRadius: 10,
              marginBottom: 8,
            }}
          >
            <span>id</span>
            <span>name / email</span>
            <span>no_hp</span>
          </div>

          {/* Inserted Row */}
          {frame >= 585 ? (
            <div
              style={{
                transform: `scale(${dbRowPop})`,
                opacity: dbRowPop,
                display: "grid",
                gridTemplateColumns: "40px 1.2fr 1.1fr",
                gap: 8,
                fontSize: 13,
                fontWeight: 700,
                color: "#065F46",
                padding: "12px 12px",
                background: "#DCFCE7",
                border: "1.5px solid #34D399",
                borderRadius: 12,
                alignItems: "center",
              }}
            >
              <span>1</span>
              <div>
                <div>Muhammad Rizki</div>
                <div style={{ fontSize: 11, color: "#047857" }}>
                  rizki@kampus.ac.id
                </div>
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                081234567890
              </span>
            </div>
          ) : (
            <div
              style={{
                padding: "16px 12px",
                textAlign: "center",
                fontSize: 13,
                color: "#94A3B8",
                border: "1.5px dashed #CBD5E1",
                borderRadius: 12,
              }}
            >
              Belum ada baris tersimpan
            </div>
          )}

          <div
            style={{
              marginTop: 12,
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 14,
              fontWeight: 700,
              color: "#334155",
            }}
          >
            <ArrowRight size={16} color="#059669" />
            <span>Password otomatis di-hash aman oleh Laravel</span>
          </div>
        </FloatingCard3D>
      </div>
    </div>
  );
};

const MockField: React.FC<{
  label: string;
  value: string;
  placeholder: string;
  focused: boolean;
  highlightBadge?: string;
}> = ({ label, value, placeholder, focused, highlightBadge }) => (
  <div>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 4,
      }}
    >
      <span style={{ fontSize: 11, fontWeight: 700, color: "#334155" }}>
        {label}
      </span>
      {highlightBadge && (
        <span
          style={{
            fontSize: 9,
            fontWeight: 800,
            color: "#059669",
            background: "#D1FAE5",
            padding: "2px 6px",
            borderRadius: 99,
          }}
        >
          {highlightBadge}
        </span>
      )}
    </div>
    <div
      style={{
        height: 36,
        borderRadius: 10,
        padding: "0 10px",
        display: "flex",
        alignItems: "center",
        fontSize: 12,
        fontWeight: 600,
        background: "#FFFFFF",
        border: focused ? "2px solid #2563EB" : "1.5px solid #CBD5E1",
        boxShadow: focused ? "0 0 0 3px rgba(37, 99, 235, 0.14)" : "none",
        color: value ? "#0F172A" : "#94A3B8",
      }}
    >
      {value || placeholder}
    </div>
  </div>
);
