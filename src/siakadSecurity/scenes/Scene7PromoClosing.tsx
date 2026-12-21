import React from "react";
import { CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import {
  SIAKAD_SECURITY_CONFIG,
  SiakadOrientation,
} from "../constants/siakadSecurityConfig";
import { SiakadSceneDefinition } from "../constants/siakadSecurityData";
import { SecuritySceneShell } from "../components/SecuritySceneShell";
import { PaperCutCard3D } from "../components/PaperCutCard3D";

interface SceneProps {
  scene: SiakadSceneDefinition;
  orientation: SiakadOrientation;
  durationInFrames: number;
  audioSrc: string | null;
  hasAudio: boolean;
  availableScreens: Record<string, boolean>;
}

export const Scene7PromoClosing: React.FC<SceneProps> = ({
  scene,
  orientation,
  durationInFrames,
  audioSrc,
  hasAudio,
}) => {
  const isPortrait = orientation === "portrait";

  return (
    <SecuritySceneShell
      scene={scene}
      orientation={orientation}
      durationInFrames={durationInFrames}
      audioSrc={audioSrc}
      hasAudio={hasAudio}
      isHeroLayout={true}
    >
      <PaperCutCard3D
        accentHex={scene.accentHex}
        tiltDirection="left"
        style={{ width: "100%", maxWidth: isPortrait ? 900 : 740 }}
      >
        <div style={{ padding: isPortrait ? "26px 26px" : "28px 32px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <ShieldCheck size={28} color="#FBBF24" />
            <div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#FFF7ED" }}>
                Siap Diterapkan di Kampus Bapak/Ibu
              </div>
              <div style={{ fontSize: 15, color: "#D6C3B3" }}>
                {SIAKAD_SECURITY_CONFIG.brand.creatorName} •{" "}
                {SIAKAD_SECURITY_CONFIG.brand.creatorRole}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 11, marginBottom: 18 }}>
            {scene.bullets.slice(0, 2).map((b) => (
              <div
                key={b}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "11px 14px",
                  borderRadius: 12,
                  background: "rgba(11, 4, 1, 0.72)",
                  border: "1px solid rgba(251, 191, 36, 0.25)",
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#FFEDD5",
                }}
              >
                <CheckCircle2 size={18} color="#10B981" />
                <span>{b}</span>
              </div>
            ))}
          </div>

          {/* Kartu Kontak CTA WhatsApp Promosi */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              padding: "16px 20px",
              borderRadius: 16,
              background: "linear-gradient(90deg, #EA580C 0%, #F59E0B 100%)",
              color: "#0B0401",
              boxShadow: "0 12px 28px rgba(234, 88, 12, 0.35)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <MessageCircle size={28} strokeWidth={2.4} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                  Hubungi Untuk Demo & Kerja Sama
                </div>
                <div style={{ fontSize: isPortrait ? 24 : 26, fontWeight: 900 }}>
                  {SIAKAD_SECURITY_CONFIG.brand.whatsapp}
                </div>
              </div>
            </div>
          </div>
        </div>
      </PaperCutCard3D>
    </SecuritySceneShell>
  );
};
