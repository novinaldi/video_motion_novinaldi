import React from "react";
import {
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Container, Layers, Sparkles } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { NEOFEEDER_SCENES } from "../constants/neofeederData";
import { NEOFEEDER_CONFIG } from "../constants/neofeederConfig";
import { PaperCut3DStage } from "../components/PaperCut3DStage";
import { PaperCutCharacter3D } from "../components/PaperCutCharacter3D";
import { Cuboid3D, PaperCard3D } from "../components/VolumetricObjects3D";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene1Intro3D: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = NEOFEEDER_SCENES[0];

  const audioSrc =
    durationInfo.hasAudio && durationInfo.audioFileName
      ? staticFile(durationInfo.audioFileName)
      : null;

  const bubbleSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 12, stiffness: 135 },
  });
  const cubeLeftSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, stiffness: 115 },
  });
  const cubeRightSpring = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 14, stiffness: 115 },
  });
  const footerSpring = spring({
    frame: Math.max(0, frame - 34),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const floatA = Math.sin(frame * 0.05) * 10;
  const floatB = Math.cos(frame * 0.045) * 10;
  const rotCubeL = 22 + Math.sin(frame * 0.03) * 8;
  const rotCubeR = -24 + Math.cos(frame * 0.03) * 8;

  return (
    <PaperCut3DStage
      scene={scene}
      durationInfo={durationInfo}
      characterImage={NEOFEEDER_CONFIG.characters.scene1}
      layoutMode="hero"
    >
      <Sequence from={12} durationInFrames={22}>
        <Audio
          src={staticFile(NEOFEEDER_CONFIG.sfx.pop)}
          volume={NEOFEEDER_CONFIG.actionSfxVolume}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
          perspective: "1400px",
        }}
      >
        {/* Top Row: Floating 3D Speech Bubble + 3D Cubes */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            padding: "8px 16px 0",
            position: "relative",
            zIndex: 15,
          }}
        >
          {/* Left Volumetric 3D Cube: Neo Feeder v4.0.0 */}
          <div
            style={{
              transform: `translateY(${floatA}px) scale(${cubeLeftSpring})`,
              opacity: cubeLeftSpring,
              marginTop: 28,
            }}
          >
            <Cuboid3D
              width={175}
              height={132}
              depth={90}
              rotateX={-14}
              rotateY={rotCubeL}
              frontBg="linear-gradient(145deg, #1E7898 0%, #145369 100%)"
              leftBg="#288FB3"
              rightBg="#0E3E4F"
              topBg="#43A7C9"
              borderRadius={16}
              frontContent={
                <div style={{ textAlign: "center", padding: 10 }}>
                  <Layers size={30} color="#FDE68A" style={{ margin: "0 auto 4px" }} />
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 15,
                      fontWeight: 900,
                      color: "#FFFDF8",
                      letterSpacing: "0.04em",
                    }}
                  >
                    NEO FEEDER
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      display: "inline-block",
                      padding: "2px 10px",
                      borderRadius: 999,
                      background: "#F59E0B",
                      fontSize: 14,
                      fontWeight: 900,
                      color: "#0F172A",
                    }}
                  >
                    v4.0.0
                  </div>
                </div>
              }
            />
          </div>

          {/* Center-Right Paper Speech Bubble: "Halo, saya Novinaldi!" */}
          <div
            style={{
              transform: `scale(${bubbleSpring}) translateY(${interpolate(
                bubbleSpring,
                [0, 1],
                [24, 0]
              )}px)`,
              opacity: bubbleSpring,
            }}
          >
            <PaperCard3D
              width={430}
              padding="18px 24px"
              tiltDeg={1.6}
              edgeColor="#D98218"
              borderColor="#D98218"
              tapeColor="rgba(30, 120, 152, 0.72)"
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    background: "#FDF0D5",
                    border: "2px solid #D98218",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Sparkles size={24} color="#D98218" />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 30,
                      fontWeight: 900,
                      color: "#0F172A",
                      lineHeight: 1.15,
                    }}
                  >
                    Halo, saya Novinaldi!
                  </div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 17,
                      fontWeight: 700,
                      color: "#145369",
                      marginTop: 2,
                    }}
                  >
                    Cerita Nyata Update Patch Terbaru
                  </div>
                </div>
              </div>
            </PaperCard3D>
          </div>

          {/* Right Volumetric 3D Cube: Linux Docker */}
          <div
            style={{
              transform: `translateY(${floatB}px) scale(${cubeRightSpring})`,
              opacity: cubeRightSpring,
              marginTop: 28,
            }}
          >
            <Cuboid3D
              width={165}
              height={132}
              depth={90}
              rotateX={-14}
              rotateY={rotCubeR}
              frontBg="linear-gradient(145deg, #F59E0B 0%, #D97706 100%)"
              leftBg="#FBBF24"
              rightBg="#B45309"
              topBg="#FDE68A"
              borderRadius={16}
              frontContent={
                <div style={{ textAlign: "center", padding: 10 }}>
                  <Container
                    size={30}
                    color="#0F172A"
                    style={{ margin: "0 auto 4px" }}
                  />
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 15,
                      fontWeight: 900,
                      color: "#0F172A",
                    }}
                  >
                    LINUX
                  </div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 16,
                      fontWeight: 900,
                      color: "#FFFDF8",
                      background: "#145369",
                      padding: "2px 10px",
                      borderRadius: 999,
                      marginTop: 4,
                    }}
                  >
                    DOCKER
                  </div>
                </div>
              }
            />
          </div>
        </div>

        {/* Center Hero 3D Novinaldi Figurine */}
        <div
          style={{
            marginTop: 4,
            transform: "scale(1.14)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PaperCutCharacter3D
            imagePath={NEOFEEDER_CONFIG.characters.scene1}
            audioSrc={audioSrc}
            hasAudio={durationInfo.hasAudio}
            variant="hero"
            accentHex={scene.accentHex}
          />
        </div>

        {/* Bottom Craft Story Ribbon */}
        <div
          style={{
            transform: `translateY(${interpolate(
              footerSpring,
              [0, 1],
              [22, 0]
            )}px)`,
            opacity: footerSpring,
            marginBottom: 4,
          }}
        >
          <PaperCard3D
            width={820}
            padding="14px 28px"
            bg="#145369"
            edgeColor="#0B3342"
            borderColor="#43A7C9"
            showTape={false}
          >
            <div
              style={{
                textAlign: "center",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: "#FFFDF8",
                letterSpacing: "0.01em",
              }}
            >
              Ada beberapa jebakan penting sebelum mulai eksekusi!
            </div>
          </PaperCard3D>
        </div>
      </div>
    </PaperCut3DStage>
  );
};
