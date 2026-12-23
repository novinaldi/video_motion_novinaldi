import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ArrowRight, CheckCircle2, PlayCircle, ShieldCheck } from "lucide-react";
import { M2PhasePalette, withAlpha } from "../constants/modul02Config";
import { ZedLiveIdePanel } from "../components/ZedLiveIdePanel";
import {
  M2_REELS_FOR_LOOP,
  M2_REELS_GO_ERR,
  M2_REELS_GO_VARS,
  M2_REELS_PHP_ERR,
  M2_REELS_PHP_VARS,
  M2ReelsSceneDef,
} from "./reelsData";

interface ReelsModul02DioramaProps {
  scene: M2ReelsSceneDef;
  palette: M2PhasePalette;
  baseDurationInFrames: number;
}

export const ReelsModul02Diorama: React.FC<ReelsModul02DioramaProps> = ({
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

  // 1. HOOK INTRO
  if (scene.variant === "hook-intro") {
    return (
      <div
        style={{
          width: "100%",
          borderRadius: 26,
          background: "rgba(9, 22, 34, 0.84)",
          border: `2px solid ${withAlpha(palette.accent, 0.45)}`,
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
          3 PERBEDAAN INTI DALAM 50 DETIK
        </div>
        {[
          "Variabel tanpa $ dan tanpa titik koma (;)",
          "Hanya 1 loop: for (tanpa while / foreach)",
          "Error eksplisit if err != nil tanpa try-catch",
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

  // 2. PHP vs GO VARS (Vertical Stacked)
  if (scene.variant === "php-vs-go-vars") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: "12px 10px" }}>
        <ZedLiveIdePanel
          title="Contoh.php"
          subtitle="Kebiasaan PHP"
          language="php"
          chrome="php"
          code={M2_REELS_PHP_VARS}
          palette={palette}
          fontSize={30}
          lineHeight={1.6}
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
            fontSize: 22,
            fontWeight: 800,
            color: palette.accent,
            alignSelf: "center",
          }}
        >
          <span>PINDAH KE GO</span>
          <ArrowRight size={24} />
          <span>LEBIH BERSIH</span>
        </div>

        <ZedLiveIdePanel
          title="main.go"
          subtitle="Short Declaration :="
          language="go"
          chrome="zed"
          code={M2_REELS_GO_VARS}
          palette={palette}
          typingProgress01={Math.max(0.08, typingProgress)}
          highlightLines={[1, 2, 3]}
          showInlayHints
          fontSize={30}
          lineHeight={1.6}
          statusLabel="Go 1.27"
        />
      </div>
    );
  }

  // 3. SINGLE FOR LOOP
  if (scene.variant === "single-for-loop") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 22, padding: "8px 10px" }}>
        <ZedLiveIdePanel
          title="loop.go"
          subtitle="Semua cukup 1 keyword: for"
          language="go"
          chrome="zed"
          code={M2_REELS_FOR_LOOP}
          palette={palette}
          typingProgress01={Math.max(0.08, typingProgress)}
          highlightLines={[7, 8, 9]}
          fontSize={29}
          lineHeight={1.55}
          statusLabel="Go 1.22+"
        />
      </div>
    );
  }

  // 4. ERROR HANDLING WITHOUT TRY-CATCH
  if (scene.variant === "error-no-trycatch") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: "10px 10px" }}>
        <ZedLiveIdePanel
          title="PHP: try / catch"
          subtitle="Exception tersembunyi"
          language="php"
          chrome="php"
          code={M2_REELS_PHP_ERR}
          palette={palette}
          fontSize={27}
          lineHeight={1.58}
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
            fontSize: 22,
            fontWeight: 800,
          }}
        >
          <ShieldCheck size={28} />
          <span>ERROR = NILAI EKSPLISIT DI GO</span>
        </div>

        <ZedLiveIdePanel
          title="Go: if err != nil"
          subtitle="Jelas & mudah diaudit"
          language="go"
          chrome="zed"
          code={M2_REELS_GO_ERR}
          palette={palette}
          highlightLines={[2, 3, 4]}
          fontSize={27}
          lineHeight={1.58}
          statusLabel="Idiomatik ✓"
        />
      </div>
    );
  }

  // 5. CLOSING CTA
  return (
    <div
      style={{
        width: "100%",
        borderRadius: 28,
        background: `linear-gradient(155deg, ${withAlpha(palette.accent, 0.24)} 0%, rgba(16, 18, 10, 0.9) 100%)`,
        border: `2.5px solid ${palette.accent}`,
        padding: "26px 30px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 12,
        boxSizing: "border-box",
      }}
    >
      <PlayCircle size={48} color={palette.accent} />
      <div style={{ fontSize: 32, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.2 }}>
        Tonton Tutorial Lengkap (12 Menit)
      </div>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 22,
          fontWeight: 800,
          color: palette.accent,
        }}
      >
        YouTube: Novinaldi • Modul 02 Go
      </div>
    </div>
  );
};
