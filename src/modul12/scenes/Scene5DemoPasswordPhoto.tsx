import React from "react";
import {
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Camera, CheckCircle2, ImagePlus, KeyRound, ShieldCheck } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { MODUL12_SCENES } from "../constants/modul12Data";
import { MODUL12_CONFIG } from "../constants/modul12Config";
import { Modul12SceneShell } from "../components/Modul12SceneShell";
import { Phone3DMockup } from "../components/Phone3DMockup";
import { MockProfilScreen } from "../components/NovinaldiAppScreens";

interface SceneProps {
  durationInfo: SceneDurationInfo;
  hasDemoVideo?: boolean;
}

export const Scene5DemoPasswordPhoto: React.FC<SceneProps> = ({
  durationInfo,
  hasDemoVideo = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = MODUL12_SCENES[4];

  // Phase 1 (0..430): Switch ke Ganti Sandi, isi 3 field, tap Perbarui Kata Sandi
  // Phase 2 (430..end): Scroll atas, tap Kamera/Galeri, loading overlay, avatar .webp tampil!
  const isPhase2 = frame >= 430;
  const activeSegment: "profil" | "password" =
    frame >= 38 && !isPhase2 ? "password" : "profil";

  const currentDots = Math.floor(
    interpolate(frame, [75, 145], [0, 8], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const newDots = Math.floor(
    interpolate(frame, [155, 225], [0, 10], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const confirmDots = Math.floor(
    interpolate(frame, [235, 305], [0, 10], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const isTapTabPass = frame >= 28 && frame <= 42;
  const isTapSavePass = frame >= 318 && frame <= 334;
  const isSavingPass = frame >= 334 && frame < 380;
  const isPassSuccess = frame >= 380 && frame < 430;

  const isTapKamera = frame >= 472 && frame <= 490;
  const isUploadingPhoto = frame >= 525 && frame < 635;
  const showUploadedPhoto = frame >= 635;
  const showPhotoAlert = frame >= 645 && frame < 775;

  const tapTarget = isTapTabPass
    ? "tabPassword"
    : isTapSavePass
    ? "savePassword"
    : isTapKamera
    ? "kamera"
    : null;

  const cardPass = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const cardPhoto = spring({
    frame: Math.max(0, frame - 445),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <Modul12SceneShell scene={scene} durationInfo={durationInfo} layoutMode="dock">
      {/* Audio UI SFX */}
      <Sequence from={30} durationInFrames={16}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.click)}
          volume={MODUL12_CONFIG.actionSfxVolume * 1.15}
        />
      </Sequence>
      <Sequence from={80} durationInFrames={50}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.typing)}
          volume={MODUL12_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={320} durationInFrames={16}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.click)}
          volume={MODUL12_CONFIG.actionSfxVolume * 1.15}
        />
      </Sequence>
      <Sequence from={380} durationInFrames={32}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.ding)}
          volume={MODUL12_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={475} durationInFrames={20}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.shutter)}
          volume={MODUL12_CONFIG.actionSfxVolume * 1.35}
        />
      </Sequence>
      <Sequence from={640} durationInFrames={35}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.ding)}
          volume={MODUL12_CONFIG.actionSfxVolume}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        {/* Kiri: Penjelasan Teknis Sinkron dengan Demo */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* Card 1: Ganti Sandi */}
          <div
            style={{
              borderRadius: 24,
              background:
                frame >= 380
                  ? "rgba(30, 58, 138, 0.38)"
                  : "rgba(15, 23, 42, 0.88)",
              border:
                activeSegment === "password" || frame >= 380
                  ? "2px solid #60A5FA"
                  : "1.5px solid rgba(148, 163, 184, 0.25)",
              padding: "20px 22px",
              opacity: cardPass,
              transform: `translateY(${interpolate(cardPass, [0, 1], [18, 0])}px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <KeyRound size={22} color="#60A5FA" />
                <span style={{ fontSize: 20, fontWeight: 800, color: "#FFFFFF" }}>
                  Keamanan Sandi
                </span>
              </div>
              {frame >= 380 && <CheckCircle2 size={22} color="#34D399" />}
            </div>

            <div
              style={{
                fontFamily: "monospace",
                fontSize: 15,
                color: "#93C5FD",
                marginBottom: 8,
              }}
            >
              PUT /api/profile/password
            </div>

            <div style={{ fontSize: 15.5, color: "#CBD5E1", lineHeight: 1.48 }}>
              <ShieldCheck
                size={16}
                color="#34D399"
                style={{ display: "inline", verticalAlign: "text-bottom", marginRight: 6 }}
              />
              Laravel mengecek <code style={{ color: "#FBBF24" }}>Hash::check()</code>{" "}
              sandi lama sebelum menyimpan sandi baru yang terenkripsi.
            </div>
          </div>

          {/* Card 2: Upload Kamera / Galeri & WebP */}
          <div
            style={{
              borderRadius: 24,
              background: showUploadedPhoto
                ? "rgba(6, 78, 59, 0.42)"
                : "rgba(15, 23, 42, 0.88)",
              border: showUploadedPhoto
                ? "2px solid #34D399"
                : isPhase2
                ? "2px solid #38BDF8"
                : "1.5px solid rgba(148, 163, 184, 0.25)",
              padding: "20px 22px",
              opacity: isPhase2 ? cardPhoto : 0.5,
              transform: `scale(${isPhase2 ? interpolate(cardPhoto, [0, 1], [0.96, 1]) : 1})`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <Camera size={22} color="#34D399" />
                <span style={{ fontSize: 20, fontWeight: 800, color: "#FFFFFF" }}>
                  Upload Kamera &amp; Galeri
                </span>
              </div>
              {showUploadedPhoto && (
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 900,
                    color: "#064E3B",
                    background: "#34D399",
                    padding: "4px 10px",
                    borderRadius: 99,
                  }}
                >
                  .WEBP ✓
                </span>
              )}
            </div>

            <div
              style={{
                fontFamily: "monospace",
                fontSize: 15,
                color: "#6EE7B7",
                marginBottom: 10,
              }}
            >
              POST /api/profile/photo
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 7, fontSize: 15, color: "#E2E8F0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <ImagePlus size={16} color="#38BDF8" />
                <span>Crop 1:1 &amp; cek batas maks 5 MB</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <CheckCircle2 size={16} color="#34D399" />
                <span>
                  {showUploadedPhoto
                    ? "Avatar tampil via expo-image (13 KB)"
                    : "Konversi otomatis 512×512 WebP"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Kanan: Live Phone 3D Mockup */}
        <Phone3DMockup
          width={450}
          height={860}
          rotateY={-7}
          rotateX={3}
          accentColor="#60A5FA"
        >
          {hasDemoVideo ? (
            <OffthreadVideo
              src={staticFile(MODUL12_CONFIG.optionalDemoVideoPath)}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <MockProfilScreen
              displayName="Novinaldi, M.Kom"
              displayEmail="novinaldi@kampus.ac.id"
              displayNoHp="081374009911"
              inputName="Novinaldi, M.Kom"
              inputEmail="novinaldi@kampus.ac.id"
              inputNoHp="081374009911"
              activeSegment={activeSegment}
              focusedField={
                frame >= 75 && frame < 150
                  ? "currentPass"
                  : frame >= 155 && frame < 230
                  ? "newPass"
                  : frame >= 235 && frame < 312
                  ? "confirmPass"
                  : null
              }
              currentPassDots={currentDots}
              newPassDots={newDots}
              confirmPassDots={confirmDots}
              showPhoto={showUploadedPhoto}
              uploadingPhoto={isUploadingPhoto}
              savingForm={isSavingPass}
              tapTarget={tapTarget}
              scrollY={activeSegment === "password" ? 115 : 0}
              alertPopup={
                isPassSuccess
                  ? {
                      title: "Berhasil",
                      message: "Kata sandi berhasil diperbarui.",
                      accent: "#2563EB",
                    }
                  : showPhotoAlert
                  ? {
                      title: "Berhasil",
                      message:
                        "Foto profil berhasil diunggah dan dikonversi ke WebP.",
                      accent: "#059669",
                    }
                  : null
              }
            />
          )}
        </Phone3DMockup>
      </div>
    </Modul12SceneShell>
  );
};
