import React from "react";
import { BotOff, Cpu, ShieldAlert } from "lucide-react";
import {
  SIAKAD_SECURITY_CONFIG,
  SiakadOrientation,
} from "../constants/siakadSecurityConfig";
import { SiakadSceneDefinition } from "../constants/siakadSecurityData";
import { SecuritySceneShell } from "../components/SecuritySceneShell";
import { RedactedScreenShowcase } from "../components/RedactedScreenShowcase";
import { PaperCutCard3D } from "../components/PaperCutCard3D";

interface SceneProps {
  scene: SiakadSceneDefinition;
  orientation: SiakadOrientation;
  durationInFrames: number;
  audioSrc: string | null;
  hasAudio: boolean;
  availableScreens: Record<string, boolean>;
}

export const Scene2Checkpoint: React.FC<SceneProps> = ({
  scene,
  orientation,
  durationInFrames,
  audioSrc,
  hasAudio,
  availableScreens,
}) => {
  const isPortrait = orientation === "portrait";

  return (
    <SecuritySceneShell
      scene={scene}
      orientation={orientation}
      durationInFrames={durationInFrames}
      audioSrc={audioSrc}
      hasAudio={hasAudio}
    >
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          alignItems: "center",
          gap: isPortrait ? 18 : 26,
        }}
      >
        <div style={{ flex: 1.35, width: "100%" }}>
          <RedactedScreenShowcase
            screenKey="checkpoint"
            availableScreens={availableScreens}
            screenPath={SIAKAD_SECURITY_CONFIG.screens.checkpoint}
            windowTitle="Security Checkpoint — Anti-Bot Proof-of-Work"
            accentHex={scene.accentHex}
            orientation={orientation}
            tiltDirection="left"
            fallbackContent={
              <div style={{ textAlign: "center", padding: "24px 16px" }}>
                <div
                  style={{
                    display: "inline-flex",
                    padding: "6px 14px",
                    borderRadius: 999,
                    background: "rgba(245, 158, 11, 0.16)",
                    border: "1px solid rgba(251, 191, 36, 0.35)",
                    color: "#FBBF24",
                    fontSize: 13,
                    fontWeight: 800,
                    marginBottom: 14,
                  }}
                >
                  SECURITY CHECKPOINT • STIE SAK
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: "#FFF7ED", marginBottom: 8 }}>
                  Memverifikasi browser Anda...
                </div>
                <div style={{ fontSize: 15, color: "#D6C3B3", marginBottom: 16 }}>
                  SHA-256 Proof-of-Work + Signed Cookie HMAC-SHA256
                </div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 18px",
                    borderRadius: 12,
                    background: "rgba(16, 185, 129, 0.16)",
                    border: "1px solid rgba(16, 185, 129, 0.45)",
                    color: "#34D399",
                    fontWeight: 800,
                    fontSize: 15,
                  }}
                >
                  Bot & Scraper Ditolak HTTP 429 Sebelum Menyentuh DB
                </div>
              </div>
            }
          />
        </div>

        <div style={{ flex: 0.9, width: "100%" }}>
          <PaperCutCard3D accentHex={scene.accentHex} tiltDirection="right">
            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#FBBF24", fontWeight: 800, fontSize: 17 }}>
                <BotOff size={20} />
                <span>Mekanisme Penahanan Bot</span>
              </div>
              {scene.bullets.map((b, i) => (
                <div
                  key={b}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 12px",
                    borderRadius: 12,
                    background: "rgba(11, 4, 1, 0.72)",
                    border: "1px solid rgba(251, 191, 36, 0.2)",
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#FFEDD5",
                  }}
                >
                  {i === 0 ? <Cpu size={17} color="#F59E0B" /> : <ShieldAlert size={17} color="#10B981" />}
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </PaperCutCard3D>
        </div>
      </div>
    </SecuritySceneShell>
  );
};
