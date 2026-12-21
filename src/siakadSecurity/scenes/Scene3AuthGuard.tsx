import React from "react";
import { KeyRound, ShieldCheck, Users, Wifi } from "lucide-react";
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

export const Scene3AuthGuard: React.FC<SceneProps> = ({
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
            screenKey="login"
            availableScreens={availableScreens}
            screenPath={SIAKAD_SECURITY_CONFIG.screens.login}
            windowTitle="Portal Login — Multi-Guard & Visual CAPTCHA"
            accentHex={scene.accentHex}
            orientation={orientation}
            tiltDirection="left"
            fallbackContent={
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", gap: 10 }}>
                  {["Staff / Admin", "Dosen", "Mahasiswa"].map((role, idx) => (
                    <div
                      key={role}
                      style={{
                        flex: 1,
                        textAlign: "center",
                        padding: "10px 12px",
                        borderRadius: 12,
                        background: idx === 0 ? "rgba(234, 88, 12, 0.28)" : "rgba(11, 4, 1, 0.7)",
                        border: "1px solid rgba(251, 146, 60, 0.35)",
                        color: "#FFF7ED",
                        fontWeight: 800,
                        fontSize: 14,
                      }}
                    >
                      {role}
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    padding: 16,
                    borderRadius: 14,
                    background: "rgba(11, 4, 1, 0.78)",
                    border: "1px solid rgba(251, 191, 36, 0.25)",
                    color: "#FED7AA",
                    fontSize: 15,
                    fontWeight: 600,
                  }}
                >
                  Visual CAPTCHA 5 Huruf (PHP GD) • Rate Limiter 300/menit Wi-Fi Kampus • Auto Lockout 3x Gagal
                </div>
              </div>
            }
          />
        </div>

        <div style={{ flex: 0.95, width: "100%" }}>
          <PaperCutCard3D accentHex={scene.accentHex} tiltDirection="right">
            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#FB923C", fontWeight: 800, fontSize: 17 }}>
                <KeyRound size={20} />
                <span>3 Lapisan Gerbang Login</span>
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
                    border: "1px solid rgba(234, 88, 12, 0.28)",
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#FFEDD5",
                  }}
                >
                  {i === 0 ? (
                    <Users size={17} color="#FBBF24" />
                  ) : i === 1 ? (
                    <ShieldCheck size={17} color="#10B981" />
                  ) : (
                    <Wifi size={17} color="#FB923C" />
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
