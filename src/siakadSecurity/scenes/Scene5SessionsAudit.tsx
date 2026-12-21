import React from "react";
import { Activity, MonitorSmartphone, PowerOff } from "lucide-react";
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

export const Scene5SessionsAudit: React.FC<SceneProps> = ({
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
            screenKey="sessions"
            availableScreens={availableScreens}
            screenPath={SIAKAD_SECURITY_CONFIG.screens.sessions}
            windowTitle="Monitoring Sesi Aktif & Audit Trail Pengguna"
            accentHex={scene.accentHex}
            orientation={orientation}
            tiltDirection="left"
            fallbackContent={
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { dev: "Desktop • Google Chrome", status: "SESI AKTIF", color: "#10B981" },
                  { dev: "Mobile • Android Browser", status: "DI-REVOKE", color: "#EF4444" },
                ].map((row) => (
                  <div
                    key={row.dev}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                      borderRadius: 12,
                      background: "rgba(11, 4, 1, 0.78)",
                      border: `1px solid ${row.color}55`,
                      color: "#FFF7ED",
                      fontWeight: 700,
                    }}
                  >
                    <span>{row.dev}</span>
                    <span style={{ color: row.color, fontSize: 13 }}>{row.status}</span>
                  </div>
                ))}
              </div>
            }
          />
        </div>

        <div style={{ flex: 0.92, width: "100%" }}>
          <PaperCutCard3D accentHex={scene.accentHex} tiltDirection="right">
            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#FBBF24", fontWeight: 800, fontSize: 17 }}>
                <Activity size={20} />
                <span>Kontrol Penuh Setelah Login</span>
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
                    border: "1px solid rgba(251, 191, 36, 0.22)",
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#FFEDD5",
                  }}
                >
                  {i === 0 ? (
                    <MonitorSmartphone size={17} color="#FBBF24" />
                  ) : i === 1 ? (
                    <PowerOff size={17} color="#EF4444" />
                  ) : (
                    <Activity size={17} color="#10B981" />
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
