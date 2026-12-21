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
import { ArrowRight, CheckCircle2, Database, RefreshCw } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { MODUL12_SCENES } from "../constants/modul12Data";
import { MODUL12_CONFIG } from "../constants/modul12Config";
import { Modul12SceneShell } from "../components/Modul12SceneShell";
import { Phone3DMockup } from "../components/Phone3DMockup";
import {
  MockHomeScreen,
  MockProfilScreen,
} from "../components/NovinaldiAppScreens";

interface SceneProps {
  durationInfo: SceneDurationInfo;
  hasDemoVideo?: boolean;
}

export const Scene4DemoUpdateProfile: React.FC<SceneProps> = ({
  durationInfo,
  hasDemoVideo = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = MODUL12_SCENES[3];

  // Animasi ketikan nama & nomor HP baru
  const oldName = "Novinaldi";
  const newName = "Novinaldi, M.Kom";
  const oldHp = "081200001111";
  const newHp = "081374009911";

  const nameChars = Math.floor(
    interpolate(frame, [70, 210], [oldName.length, newName.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const hpChars = Math.floor(
    interpolate(frame, [225, 340], [0, newHp.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const currentName =
    frame < 70 ? oldName : newName.slice(0, Math.max(oldName.length, nameChars));
  const currentHp =
    frame < 225 ? oldHp : newHp.slice(0, hpChars) || oldHp.slice(0, 4);

  const isTapSave = frame >= 360 && frame <= 378;
  const isSaving = frame >= 378 && frame < 455;
  const showSuccessAlert = frame >= 455 && frame < 590;
  const showHomeTab = frame >= 590;

  const syncedDisplayName = frame >= 455 ? newName : oldName;
  const syncedDisplayHp = frame >= 455 ? newHp : oldHp;

  const sideCard1 = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const sideCard2 = spring({
    frame: Math.max(0, frame - 455),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const sideCard3 = spring({
    frame: Math.max(0, frame - 595),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <Modul12SceneShell scene={scene} durationInfo={durationInfo} layoutMode="dock">
      <Sequence from={75} durationInFrames={55}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.typing)}
          volume={MODUL12_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={362} durationInFrames={18}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.click)}
          volume={MODUL12_CONFIG.actionSfxVolume * 1.2}
        />
      </Sequence>
      <Sequence from={455} durationInFrames={35}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.ding)}
          volume={MODUL12_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={590} durationInFrames={18}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.pop)}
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
        {/* Kiri: Live Running NovinaldiApp di Phone 3D */}
        <Phone3DMockup
          width={450}
          height={860}
          rotateY={7}
          rotateX={3}
          accentColor="#10B981"
        >
          {hasDemoVideo ? (
            <OffthreadVideo
              src={staticFile(MODUL12_CONFIG.optionalDemoVideoPath)}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : showHomeTab ? (
            <MockHomeScreen
              userName={newName}
              userEmail="novinaldi@kampus.ac.id"
              highlightBadge
            />
          ) : (
            <MockProfilScreen
              displayName={syncedDisplayName}
              displayEmail="novinaldi@kampus.ac.id"
              displayNoHp={syncedDisplayHp}
              inputName={currentName}
              inputEmail="novinaldi@kampus.ac.id"
              inputNoHp={currentHp}
              activeSegment="profil"
              focusedField={
                frame >= 70 && frame < 215
                  ? "name"
                  : frame >= 225 && frame < 350
                  ? "noHp"
                  : null
              }
              savingForm={isSaving}
              tapTarget={isTapSave ? "saveProfil" : null}
              scrollY={frame >= 60 ? 118 : 0}
              alertPopup={
                showSuccessAlert
                  ? {
                      title: "Berhasil",
                      message: "Data profil berhasil diperbarui.",
                      accent: "#059669",
                    }
                  : null
              }
            />
          )}
        </Phone3DMockup>

        {/* Kanan: Live Sync Cards (API -> MySQL -> AsyncStorage -> Home) */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              borderRadius: 22,
              background: "rgba(15, 23, 42, 0.88)",
              border: "1.5px solid rgba(56, 189, 248, 0.35)",
              padding: "18px 20px",
              opacity: sideCard1,
              transform: `translateY(${interpolate(sideCard1, [0, 1], [18, 0])}px)`,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "#38BDF8",
                letterSpacing: "0.08em",
                marginBottom: 6,
              }}
            >
              ENDPOINT AKTIF
            </div>
            <div
              style={{
                fontFamily: "monospace",
                fontSize: 19,
                fontWeight: 800,
                color: "#FFFFFF",
                marginBottom: 8,
              }}
            >
              PUT /api/profile
            </div>
            <div
              style={{
                fontFamily: "monospace",
                fontSize: 14,
                color: "#CBD5E1",
                background: "rgba(2, 6, 23, 0.65)",
                padding: "10px 12px",
                borderRadius: 12,
                lineHeight: 1.5,
              }}
            >
              {"{"}
              <br />
              &nbsp;&nbsp;"name": "{currentName}",
              <br />
              &nbsp;&nbsp;"no_hp": "{currentHp}"
              <br />
              {"}"}
            </div>
          </div>

          <div
            style={{
              borderRadius: 22,
              background:
                frame >= 455
                  ? "rgba(6, 78, 59, 0.42)"
                  : "rgba(15, 23, 42, 0.78)",
              border:
                frame >= 455
                  ? "2px solid #34D399"
                  : "1.5px solid rgba(148, 163, 184, 0.22)",
              padding: "18px 20px",
              opacity: Math.max(0.45, sideCard2),
              transform: `scale(${frame >= 455 ? interpolate(sideCard2, [0, 1], [0.95, 1]) : 1})`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                marginBottom: 8,
              }}
            >
              <Database size={21} color="#34D399" />
              <span style={{ fontSize: 19, fontWeight: 800, color: "#FFFFFF" }}>
                MySQL &amp; AsyncStorage
              </span>
            </div>
            <div style={{ fontSize: 15, color: "#CBD5E1", lineHeight: 1.45 }}>
              {frame >= 455
                ? "✓ Baris users diperbarui & updateStoredUser() menyegarkan cache lokal."
                : "Menunggu konfirmasi simpan dari pengguna..."}
            </div>
          </div>

          <div
            style={{
              borderRadius: 22,
              background: showHomeTab
                ? "rgba(16, 185, 129, 0.22)"
                : "rgba(15, 23, 42, 0.75)",
              border: showHomeTab
                ? "2px solid #34D399"
                : "1.5px solid rgba(148, 163, 184, 0.22)",
              padding: "18px 20px",
              opacity: showHomeTab ? sideCard3 : 0.45,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <RefreshCw size={20} color="#34D399" />
                <span style={{ fontSize: 19, fontWeight: 800, color: "#FFFFFF" }}>
                  Auto-Sync Home
                </span>
              </div>
              {showHomeTab && <CheckCircle2 size={22} color="#34D399" />}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 15,
                fontWeight: 700,
                color: showHomeTab ? "#A7F3D0" : "#94A3B8",
              }}
            >
              <span>useFocusEffect()</span>
              <ArrowRight size={16} />
              <span>Halo, {newName}!</span>
            </div>
          </div>
        </div>
      </div>
    </Modul12SceneShell>
  );
};
