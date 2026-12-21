import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Database, GraduationCap, Shield } from "lucide-react";
import {
  SIAKAD_SECURITY_CONFIG,
  SiakadOrientation,
} from "../constants/siakadSecurityConfig";
import { SiakadSceneDefinition } from "../constants/siakadSecurityData";
import { SecuritySceneShell } from "../components/SecuritySceneShell";
import { RedactedScreenShowcase } from "../components/RedactedScreenShowcase";
import { PaperCutCard3D } from "../components/PaperCutCard3D";
import { getSiakadWordFrame } from "../utils/siakadSecurityAudio";

interface SceneProps {
  scene: SiakadSceneDefinition;
  orientation: SiakadOrientation;
  durationInFrames: number;
  audioSrc: string | null;
  hasAudio: boolean;
  availableScreens: Record<string, boolean>;
}

export const Scene4DashboardFeeder: React.FC<SceneProps> = ({
  scene,
  orientation,
  durationInFrames,
  audioSrc,
  hasAudio,
  availableScreens,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPortrait = orientation === "portrait";
  const neofeederTriggerFrame = getSiakadWordFrame(
    scene.id,
    ["neofeeder", "pddikti"],
    0.46,
    durationInFrames,
    fps,
    -12
  );
  const showFeeder =
    Boolean(availableScreens.feeder) && frame >= neofeederTriggerFrame;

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
            screenKey={showFeeder ? "feeder" : "dashboard"}
            availableScreens={availableScreens}
            screenPath={
              showFeeder
                ? SIAKAD_SECURITY_CONFIG.screens.feeder
                : SIAKAD_SECURITY_CONFIG.screens.dashboard
            }
            windowTitle={
              showFeeder
                ? "Integrasi NeoFeeder PDDIKTI (Tersensor)"
                : "Dashboard SIAKAD Superadmin"
            }
            accentHex={scene.accentHex}
            orientation={orientation}
            tiltDirection="left"
            fallbackContent={
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  "KRS & Jadwal Kuliah",
                  "Penilaian & Transkrip",
                  "Keuangan & Pembayaran",
                  "Sync NeoFeeder PDDIKTI",
                ].map((mod) => (
                  <div
                    key={mod}
                    style={{
                      padding: "16px 14px",
                      borderRadius: 14,
                      background: "rgba(11, 4, 1, 0.78)",
                      border: "1px solid rgba(16, 185, 129, 0.35)",
                      color: "#ECFDF5",
                      fontWeight: 700,
                      fontSize: 16,
                    }}
                  >
                    {mod}
                  </div>
                ))}
              </div>
            }
          />
        </div>

        <div style={{ flex: 0.92, width: "100%" }}>
          <PaperCutCard3D accentHex={scene.accentHex} tiltDirection="right">
            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#34D399", fontWeight: 800, fontSize: 17 }}>
                <Database size={20} />
                <span>Terintegrasi & Terproteksi</span>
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
                    <GraduationCap size={17} color="#FBBF24" />
                  ) : i === 1 ? (
                    <Database size={17} color="#34D399" />
                  ) : (
                    <Shield size={17} color="#F59E0B" />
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
