import React from "react";
import { AbsoluteFill, Audio, Img, staticFile } from "remotion";
import {
  SIAKAD_SECURITY_CONFIG,
  SiakadOrientation,
} from "../constants/siakadSecurityConfig";
import { SiakadSceneDefinition } from "../constants/siakadSecurityData";
import { ThreePaperCutStage } from "./ThreePaperCutStage";
import { NovinaldiCartoonPresenter } from "./NovinaldiCartoonPresenter";
import { SiakadWordCaption } from "./SiakadWordCaption";
import { SIAKAD_SUBTITLES } from "../utils/siakadSecurityAudio";

interface SecuritySceneShellProps {
  scene: SiakadSceneDefinition;
  orientation: SiakadOrientation;
  durationInFrames: number;
  audioSrc: string | null;
  hasAudio: boolean;
  isHeroLayout?: boolean;
  children: React.ReactNode;
}

export const SecuritySceneShell: React.FC<SecuritySceneShellProps> = ({
  scene,
  orientation,
  durationInFrames,
  audioSrc,
  hasAudio,
  isHeroLayout = false,
  children,
}) => {
  const isPortrait = orientation === "portrait";

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: "Plus Jakarta Sans, sans-serif" }}>
      {hasAudio && audioSrc ? <Audio src={audioSrc} volume={1} /> : null}

      {/* Background Real-Time Three.js + 3D Papercut Terraces */}
      <ThreePaperCutStage
        variant={scene.threeVariant}
        accentHex={scene.accentHex}
        orientation={orientation}
      />

      {/* Safe-Zone Content Overlay */}
      <AbsoluteFill
        style={{
          padding: isPortrait ? "56px 46px 46px" : "40px 64px 38px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: isPortrait ? 20 : 18,
          zIndex: 5,
        }}
      >
        {/* TOP HEADER: Campus Logo + Scene Badge + Title */}
        <div
          style={{
            display: "flex",
            flexDirection: isPortrait ? "column" : "row",
            alignItems: isPortrait ? "flex-start" : "center",
            justifyContent: "space-between",
            gap: isPortrait ? 12 : 24,
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "7px 16px",
                borderRadius: 999,
                background: "rgba(24, 10, 4, 0.88)",
                border: `1.5px solid ${scene.accentHex}66`,
                marginBottom: 12,
                boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
              }}
            >
              <Img
                src={staticFile(SIAKAD_SECURITY_CONFIG.brand.logoPath)}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: "#fff",
                  padding: 1,
                }}
              />
              <span
                style={{
                  fontSize: isPortrait ? 16 : 15,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: scene.accentHex,
                  textTransform: "uppercase",
                }}
              >
                {scene.badge}
              </span>
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: isPortrait ? 42 : 44,
                fontWeight: 900,
                lineHeight: 1.15,
                color: "#FFF7ED",
                textShadow: "0 6px 24px rgba(0,0,0,0.65)",
              }}
            >
              {scene.title}
            </h1>

            <p
              style={{
                margin: "8px 0 0",
                fontSize: isPortrait ? 22 : 21,
                fontWeight: 500,
                color: "#D6C3B3",
                lineHeight: 1.35,
              }}
            >
              {scene.subtitle}
            </p>
          </div>

          {!isPortrait && (
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 16,
                background: "rgba(24, 10, 4, 0.88)",
                border: "1px solid rgba(251, 191, 36, 0.3)",
                color: "#FBBF24",
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.04em",
                flexShrink: 0,
              }}
            >
              {SIAKAD_SECURITY_CONFIG.brand.appName} • SCENE 0{scene.id}/07
            </div>
          )}
        </div>

        {/* CENTER STAGE: Diorama 3D Papercut Content */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: isPortrait ? "column" : "row",
            alignItems: "center",
            justifyContent: "center",
            gap: isPortrait ? 20 : 34,
            minHeight: 0,
          }}
        >
          {isHeroLayout && !isPortrait ? (
            <>
              <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
                <NovinaldiCartoonPresenter
                  pose={scene.pose}
                  audioSrc={audioSrc}
                  hasAudio={hasAudio}
                  variant="hero"
                  orientation={orientation}
                  accentHex={scene.accentHex}
                />
              </div>
              <div style={{ flex: 1.25, width: "100%" }}>{children}</div>
            </>
          ) : (
            <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
              {isHeroLayout && isPortrait && (
                <NovinaldiCartoonPresenter
                  pose={scene.pose}
                  audioSrc={audioSrc}
                  hasAudio={hasAudio}
                  variant="hero"
                  orientation={orientation}
                  accentHex={scene.accentHex}
                />
              )}
              {children}
            </div>
          )}
        </div>

        {/* BOTTOM BAR: Presenter Dock + Word-by-Word Caption */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "flex-end",
            gap: isPortrait ? 16 : 24,
          }}
        >
          {!isHeroLayout && (
            <NovinaldiCartoonPresenter
              pose={scene.pose}
              audioSrc={audioSrc}
              hasAudio={hasAudio}
              variant="dock"
              orientation={orientation}
              accentHex={scene.accentHex}
            />
          )}

          <div style={{ flex: 1, minWidth: 0 }}>
            <SiakadWordCaption
              narration={scene.narration}
              highlightKeywords={scene.highlightKeywords}
              durationInFrames={durationInFrames}
              accentHex={scene.accentHex}
              compact={isPortrait}
              wordTimings={SIAKAD_SUBTITLES[String(scene.id)]?.words}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
