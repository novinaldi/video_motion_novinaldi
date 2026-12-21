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
import { CheckCircle2, HeartHandshake } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { NEOFEEDER_SCENES } from "../constants/neofeederData";
import { NEOFEEDER_CONFIG } from "../constants/neofeederConfig";
import { PaperCut3DStage } from "../components/PaperCut3DStage";
import { PaperCutCharacter3D } from "../components/PaperCutCharacter3D";
import { PaperCard3D } from "../components/VolumetricObjects3D";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene6Outro3D: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = NEOFEEDER_SCENES[5];

  const audioSrc =
    durationInfo.hasAudio && durationInfo.audioFileName
      ? staticFile(durationInfo.audioFileName)
      : null;

  const c1 = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const c2 = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const c3 = spring({
    frame: Math.max(0, frame - 46),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const footer = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: { damping: 14, stiffness: 115 },
  });

  const checklist = [
    {
      num: "01",
      title: "Backup 3-Lapis Wajib Aman",
      sub: "File aplikasi, Docker image, & database PostgreSQL",
      color: "#145369",
      anim: c1,
    },
    {
      num: "02",
      title: "Pastikan Binary Linux Mode LIVE",
      sub: "Ambil build resmi terbaru dari folder PATCH DOCKER",
      color: "#108A5C",
      anim: c2,
    },
    {
      num: "03",
      title: "Verifikasi Koneksi Pusat Dulu",
      sub: "Pastikan status 200 online sebelum sync SIAKAD",
      color: "#D98218",
      anim: c3,
    },
  ];

  return (
    <PaperCut3DStage
      scene={scene}
      durationInfo={durationInfo}
      characterImage={NEOFEEDER_CONFIG.characters.scene6}
      layoutMode="hero"
    >
      <Sequence from={46} durationInFrames={22}>
        <Audio
          src={staticFile(NEOFEEDER_CONFIG.sfx.pop)}
          volume={NEOFEEDER_CONFIG.actionSfxVolume}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Main Split Row: 3 Checklist Cards (Left) + Hero 3D Character (Right) */}
        <div
          style={{
            width: "100%",
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          {/* Left Column: 3 Golden Checklist Paper Cards */}
          <div
            style={{
              width: 530,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            {checklist.map((item, idx) => (
              <div
                key={idx}
                style={{
                  transform: `translateX(${interpolate(
                    item.anim,
                    [0, 1],
                    [-40, 0]
                  )}px) scale(${item.anim})`,
                  opacity: item.anim,
                }}
              >
                <PaperCard3D
                  padding="18px 20px"
                  bg="#FFFDF8"
                  edgeColor="#D2BEA0"
                  borderColor={item.color}
                  showTape={idx === 0}
                  tapeColor="rgba(20, 83, 105, 0.7)"
                  tiltDeg={idx % 2 === 0 ? -0.7 : 0.7}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 16,
                        background: item.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 20,
                        fontWeight: 900,
                        color: "#FFFFFF",
                      }}
                    >
                      {item.num}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          fontSize: 21,
                          fontWeight: 900,
                          color: "#0F172A",
                          lineHeight: 1.2,
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          fontSize: 15,
                          fontWeight: 600,
                          color: "#475569",
                          marginTop: 4,
                        }}
                      >
                        {item.sub}
                      </div>
                    </div>
                    <CheckCircle2 size={28} color="#108A5C" />
                  </div>
                </PaperCard3D>
              </div>
            ))}
          </div>

          {/* Right Column: Hero 3D Novinaldi Thumbs Up & Coffee */}
          <div
            style={{
              width: 440,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: -16,
            }}
          >
            <PaperCutCharacter3D
              imagePath={NEOFEEDER_CONFIG.characters.scene6}
              audioSrc={audioSrc}
              hasAudio={durationInfo.hasAudio}
              variant="hero"
              accentHex={scene.accentHex}
            />
          </div>
        </div>

        {/* Bottom Warm Sign-off Banner */}
        <div
          style={{
            transform: `translateY(${interpolate(
              footer,
              [0, 1],
              [22, 0]
            )}px)`,
            opacity: footer,
          }}
        >
          <PaperCard3D
            width={880}
            padding="14px 26px"
            bg="#145369"
            edgeColor="#0A2F3D"
            borderColor="#43A7C9"
            showTape={false}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
              }}
            >
              <HeartHandshake size={26} color="#FDE68A" />
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#FFFDF8",
                }}
              >
                Semangat untuk Para Operator Kampus & Developer SIAKAD!
              </span>
            </div>
          </PaperCard3D>
        </div>
      </div>
    </PaperCut3DStage>
  );
};
