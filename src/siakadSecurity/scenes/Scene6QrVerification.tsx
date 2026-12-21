import React from "react";
import { BadgeCheck, FileCheck2, QrCode } from "lucide-react";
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

export const Scene6QrVerification: React.FC<SceneProps> = ({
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
        <div style={{ flex: 1.3, width: "100%" }}>
          <RedactedScreenShowcase
            screenKey="qr"
            availableScreens={availableScreens}
            screenPath={SIAKAD_SECURITY_CONFIG.screens.qr}
            windowTitle="Verifikasi Publik QR Code KTM & KHS"
            accentHex={scene.accentHex}
            orientation={orientation}
            tiltDirection="left"
            fallbackContent={
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: 16,
                    background: "#FFFDF7",
                    color: "#0B0401",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <QrCode size={62} />
                </div>
                <div>
                  <div style={{ fontSize: 19, fontWeight: 800, color: "#34D399" }}>
                    DOKUMEN AKADEMIK VALID & ASLI
                  </div>
                  <div style={{ fontSize: 14, color: "#D6C3B3", marginTop: 6 }}>
                    Token terenkripsi AES-256 via Crypt::decryptString() — terlindung dari pemalsuan QR Code.
                  </div>
                </div>
              </div>
            }
          />
        </div>

        <div style={{ flex: 0.95, width: "100%" }}>
          <PaperCutCard3D accentHex={scene.accentHex} tiltDirection="right">
            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#34D399", fontWeight: 800, fontSize: 17 }}>
                <BadgeCheck size={20} />
                <span>Anti-Pemalsuan Dokumen</span>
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
                    border: "1px solid rgba(16, 185, 129, 0.25)",
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#ECFDF5",
                  }}
                >
                  {i === 0 ? (
                    <QrCode size={17} color="#FBBF24" />
                  ) : i === 1 ? (
                    <FileCheck2 size={17} color="#34D399" />
                  ) : (
                    <BadgeCheck size={17} color="#F59E0B" />
                  )}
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
