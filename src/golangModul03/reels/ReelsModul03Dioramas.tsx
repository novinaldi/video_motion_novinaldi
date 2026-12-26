import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ArrowRight, CheckCircle2, PlayCircle, ShieldCheck } from "lucide-react";
import { M3PhasePalette, withAlpha } from "../constants/modul03Config";
import { ZedIdeModul03Panel } from "../components/ZedIdeModul03Panel";
import {
  M3_REELS_GO_IFACE,
  M3_REELS_GO_STRUCT,
  M3_REELS_PHP_CLASS,
  M3_REELS_PHP_IFACE,
  M3_REELS_POINTER,
  M3ReelsSceneDef,
} from "./reelsData";

interface ReelsModul03DioramaProps {
  scene: M3ReelsSceneDef;
  palette: M3PhasePalette;
  baseDurationInFrames: number;
}

export const ReelsModul03Diorama: React.FC<ReelsModul03DioramaProps> = ({
  scene,
  palette,
  baseDurationInFrames,
}) => {
  const frame = useCurrentFrame();

  const typingProgress = interpolate(
    frame,
    [10, Math.max(30, baseDurationInFrames * 0.68)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // 1. HOOK OOP
  if (scene.variant === "hook-oop") {
    return (
      <div
        style={{
          width: "100%",
          borderRadius: 26,
          background: "rgba(9, 20, 34, 0.86)",
          border: `2px solid ${withAlpha(palette.accent, 0.48)}`,
          padding: "22px 28px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 19,
            fontWeight: 800,
            color: palette.accent,
            letterSpacing: "0.06em",
          }}
        >
          COMPOSITION OVER INHERITANCE
        </div>
        {[
          "class → type User struct (tanpa public/private)",
          "Referensi OOP → Pointer *User & &User{}",
          "implements → Implicit Interface otomatis",
        ].map((line, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <CheckCircle2 size={26} color={palette.accent} />
            <span style={{ fontSize: 25, fontWeight: 700, color: "#F8FAFC" }}>
              {line}
            </span>
          </div>
        ))}
      </div>
    );
  }

  // 2. STRUCT VS CLASS
  if (scene.variant === "struct-vs-class") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 22, padding: "12px 24px" }}>
        <ZedIdeModul03Panel
          title="User.php"
          subtitle="OOP PHP Class"
          language="php"
          chrome="php"
          code={M3_REELS_PHP_CLASS}
          palette={palette}
          fontSize={29}
          lineHeight={1.58}
          statusLabel="Lama"
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            padding: "12px 24px",
            borderRadius: 999,
            background: withAlpha(palette.accent, 0.18),
            border: `2px solid ${palette.accent}`,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 21,
            fontWeight: 800,
            color: palette.accent,
            alignSelf: "center",
          }}
        >
          <span>KAPITAL = PUBLIC</span>
          <ArrowRight size={22} />
          <span>KECIL = PRIVATE</span>
        </div>

        <ZedIdeModul03Panel
          title="user.go"
          subtitle="Exported vs Unexported"
          language="go"
          chrome="zed"
          code={M3_REELS_GO_STRUCT}
          palette={palette}
          typingProgress01={Math.max(0.08, typingProgress)}
          highlightLines={[1, 2, 3]}
          fontSize={29}
          lineHeight={1.58}
          statusLabel="Go 1.27"
        />
      </div>
    );
  }

  // 3. POINTER INTRO
  if (scene.variant === "pointer-intro") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 22, padding: "12px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div
            style={{
              padding: "18px 20px",
              borderRadius: 20,
              background: "rgba(9, 24, 22, 0.86)",
              border: "2px solid rgba(251, 113, 133, 0.55)",
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 36, fontWeight: 900, color: "#FB7185" }}>
              &amp;x
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#FFFFFF" }}>Address-of</div>
            <div style={{ fontSize: 18, color: "#CBD5E1" }}>Ambil alamat memori</div>
          </div>
          <div
            style={{
              padding: "18px 20px",
              borderRadius: 20,
              background: "rgba(9, 24, 22, 0.86)",
              border: "2px solid rgba(52, 211, 153, 0.55)",
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 36, fontWeight: 900, color: "#34D399" }}>
              *p
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#FFFFFF" }}>Dereference</div>
            <div style={{ fontSize: 18, color: "#CBD5E1" }}>Ubah nilai asli di memori</div>
          </div>
        </div>

        <ZedIdeModul03Panel
          title="pointer.go"
          subtitle="Pointer Receiver (*User)"
          language="go"
          chrome="zed"
          code={M3_REELS_POINTER}
          palette={palette}
          typingProgress01={Math.max(0.08, typingProgress)}
          highlightLines={[1, 2, 6]}
          fontSize={27}
          lineHeight={1.58}
          statusLabel="Ubah Asli ✓"
        />
      </div>
    );
  }

  // 4. IMPLICIT INTERFACE
  if (scene.variant === "implicit-iface") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 22, padding: "12px 24px" }}>
        <ZedIdeModul03Panel
          title="PHP: implements"
          subtitle="Deklarasi Eksplisit"
          language="php"
          chrome="php"
          code={M3_REELS_PHP_IFACE}
          palette={palette}
          fontSize={26}
          lineHeight={1.56}
          statusLabel="Lama"
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            color: palette.accent,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 21,
            fontWeight: 800,
          }}
        >
          <ShieldCheck size={28} />
          <span>CUKUP PUNYA METHOD YANG COCOK!</span>
        </div>

        <ZedIdeModul03Panel
          title="Go: Implicit Interface"
          subtitle="Otomatis memenuhi PaymentGateway"
          language="go"
          chrome="zed"
          code={M3_REELS_GO_IFACE}
          palette={palette}
          highlightLines={[1, 2, 4, 5]}
          fontSize={26}
          lineHeight={1.56}
          statusLabel="Idiomatik ✓"
        />
      </div>
    );
  }

  // 5. CLOSING CTA (exact requested callout wording!)
  return (
    <div
      style={{
        width: "100%",
        borderRadius: 28,
        background: `linear-gradient(155deg, ${withAlpha(palette.accent, 0.25)} 0%, rgba(16, 18, 10, 0.92) 100%)`,
        border: `2.5px solid ${palette.accent}`,
        boxShadow: `0 18px 40px rgba(0,0,0,0.5), 0 0 24px ${withAlpha(palette.accent, 0.22)}`,
        padding: "24px 28px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 12,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "7px 18px",
          borderRadius: 999,
          background: "rgba(239, 68, 68, 0.22)",
          border: "1.8px solid #EF4444",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 18,
          fontWeight: 800,
          color: "#FCA5A5",
        }}
      >
        <PlayCircle size={22} color="#EF4444" />
        <span>TUTORIAL LENGKAP 13 MENIT</span>
      </div>

      <div
        style={{
          fontSize: 33,
          fontWeight: 900,
          color: "#FFFFFF",
          lineHeight: 1.24,
        }}
      >
        &ldquo;Yuk, untuk selengkapnya silahkan kunjungi channel saya:{" "}
        <span style={{ color: palette.accent }}>Novinaldi</span>&rdquo;
      </div>
    </div>
  );
};
