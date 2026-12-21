import React from "react";
import { ShieldCheck, Layers, Sparkles } from "lucide-react";
import { SiakadOrientation } from "../constants/siakadSecurityConfig";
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

export const Scene1Opening: React.FC<SceneProps> = ({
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
        tiltDirection="right"
        style={{ width: "100%", maxWidth: isPortrait ? 900 : 720 }}
      >
        <div style={{ padding: isPortrait ? "24px 26px" : "26px 30px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                background: "rgba(251, 191, 36, 0.16)",
                border: "1px solid rgba(251, 191, 36, 0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FBBF24",
              }}
            >
              <ShieldCheck size={24} />
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#FFF7ED" }}>
                Pilar Arsitektur SIAKAD
              </div>
              <div style={{ fontSize: 14, color: "#D6C3B3" }}>
                Dibangun oleh Novinaldi • Laravel 13 Enterprise
              </div>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isPortrait ? "1fr" : "1fr",
              gap: 12,
            }}
          >
            {scene.bullets.map((item, idx) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "13px 16px",
                  borderRadius: 14,
                  background: "rgba(11, 4, 1, 0.72)",
                  border: "1px solid rgba(251, 191, 36, 0.24)",
                }}
              >
                {idx === 0 ? (
                  <Layers size={20} color="#FBBF24" />
                ) : idx === 1 ? (
                  <Sparkles size={20} color="#EA580C" />
                ) : (
                  <ShieldCheck size={20} color="#10B981" />
                )}
                <span style={{ fontSize: 18, fontWeight: 700, color: "#FFEDD5" }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </PaperCutCard3D>
    </SecuritySceneShell>
  );
};
