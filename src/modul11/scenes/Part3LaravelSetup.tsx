import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Database, KeyRound, Terminal } from "lucide-react";
import { LightCodeCard } from "../components/LightCodeCard";
import { FloatingCard3D } from "../components/FloatingCard3D";
import { MODUL11_CONFIG } from "../constants/modul11Config";

export const Part3LaravelSetup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const legendPop = spring({
    frame,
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
      {/* Panduan Legend + PHP 8.3 Pill */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          opacity: legendPop,
          transform: `translateY(${interpolate(legendPop, [0, 1], [16, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#FFFFFF",
            border: "1.5px solid #FDA4AF",
            padding: "8px 16px",
            borderRadius: 99,
            fontSize: 15,
            fontWeight: 800,
            color: "#E11D48",
            boxShadow: "0 8px 20px rgba(244, 63, 94, 0.12)",
          }}
        >
          <Terminal size={17} />
          <span>Wajib PHP ≥ 8.3 (Laragon)</span>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <span
            style={{
              background: "#DCFCE7",
              color: "#15803D",
              fontSize: 14,
              fontWeight: 800,
              padding: "6px 12px",
              borderRadius: 10,
              border: "1px solid #86EFAC",
            }}
          >
            + Baris Baru
          </span>
          <span
            style={{
              background: "#FEF3C7",
              color: "#B45309",
              fontSize: 14,
              fontWeight: 800,
              padding: "6px 12px",
              borderRadius: 10,
              border: "1px solid #FCD34D",
            }}
          >
            ~ Dimodifikasi
          </span>
        </div>
      </div>

      {/* Card 1: Composer Create Project */}
      <LightCodeCard
        title="Terminal — Buat Proyek Laravel 13"
        badge="Langkah 1"
        delayFrames={10}
        accentColor={MODUL11_CONFIG.colors.laravelRose}
        fontSize={18}
        lines={[
          { text: "cd E:\\ReactNativeExpo2026", marker: "normal" },
          {
            text: "composer create-project laravel/laravel:^13.0 NovinaldiAppApi",
            marker: "add",
          },
        ]}
      />

      {/* Card 2: Migration create_users_table + Fillable */}
      <LightCodeCard
        title="create_users_table.php & User.php"
        badge="Sebelum Migrasi"
        delayFrames={80}
        accentColor={MODUL11_CONFIG.colors.emerald}
        fontSize={18}
        lines={[
          { text: "$table->string('email')->unique();", marker: "normal" },
          { text: "$table->string('no_hp', 20)->nullable();", marker: "add" },
          { text: "$table->string('foto')->nullable();", marker: "add" },
          {
            text: "#[Fillable(['name', 'email', 'no_hp', 'foto', 'password'])]",
            marker: "modify",
          },
        ]}
      />

      {/* Card 3: .env MySQL Config */}
      <LightCodeCard
        title=".env — Koneksi MySQL"
        badge="Database"
        delayFrames={165}
        accentColor={MODUL11_CONFIG.colors.amber}
        fontSize={18}
        lines={[
          { text: "DB_CONNECTION=mysql", marker: "modify" },
          { text: "DB_HOST=127.0.0.1   DB_PORT=3306", marker: "modify" },
          { text: "DB_DATABASE=db_novinaldi_app", marker: "modify" },
        ]}
      />

      {/* Bottom Mini Reminder */}
      <FloatingCard3D
        delayFrames={215}
        tiltX={2}
        tiltY={0}
        accentColor={MODUL11_CONFIG.colors.royalBlue}
        padding="14px 24px"
        style={{ width: "100%" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Database size={22} color="#2563EB" />
            <span style={{ fontSize: 18, fontWeight: 700, color: "#0F172A" }}>
              Jalankan <code style={{ color: "#2563EB" }}>php artisan migrate</code> setelah DB dibuat
            </span>
          </div>
          <KeyRound size={20} color="#059669" />
        </div>
      </FloatingCard3D>
    </div>
  );
};
