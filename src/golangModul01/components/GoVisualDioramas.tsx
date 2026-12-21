import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  CheckCircle2,
  Cpu,
  Download,
  FileCode2,
  FolderGit2,
  Layers,
  ShieldAlert,
  Sparkles,
  Terminal,
} from "lucide-react";
import { GoPhasePalette, withAlpha } from "../constants/golangConfig";
import {
  GO_ENV_PS_SNIPPET,
  GO_MAIN_CODE_SNIPPET,
  GO_SETTINGS_JSON_SNIPPET,
  GO_TERMINAL_EXPECTED_OUTPUT,
  GoSceneDef,
} from "../constants/golangLessonsData";
import { GlassPaperCard3D } from "./GlassPaperCard3D";
import { GoCodeGlassPanel } from "./GoCodeGlassPanel";

interface GoVisualDioramaProps {
  scene: GoSceneDef;
  palette: GoPhasePalette;
  activeStepIdx: number;
  progress01: number;
}

const PillChip: React.FC<{
  text: string;
  palette: GoPhasePalette;
  active?: boolean;
}> = ({ text, palette, active = false }) => (
  <span
    style={{
      padding: "7px 16px",
      borderRadius: 999,
      background: active ? palette.accent : "rgba(255, 255, 255, 0.86)",
      border: `1.8px solid ${
        active ? palette.accent : withAlpha(palette.accent, 0.34)
      }`,
      color: active ? "#FFFFFF" : "#0F172A",
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 14,
      fontWeight: 700,
      boxShadow: active
        ? `0 6px 16px ${withAlpha(palette.accent, 0.28)}`
        : "0 4px 10px rgba(15,23,42,0.08)",
    }}
  >
    {text}
  </span>
);

export const GoVisualDiorama: React.FC<GoVisualDioramaProps> = ({
  scene,
  palette,
  activeStepIdx,
  progress01,
}) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame * 0.03) * 1.1;

  switch (scene.visualVariant) {
    // -------------------------------------------------------------------------
    // SCENE 01 — HERO OPENING
    // -------------------------------------------------------------------------
    case "hero-intro": {
      const targets = [
        {
          num: "01",
          title: "Go 1.27 Terinstal Mandiri",
          desc: "Unduh installer .msi resmi dari go.dev/dl dan verifikasi PATH di PowerShell.",
          icon: <Download size={24} color={palette.accent} />,
        },
        {
          num: "02",
          title: "Editor IDE Siap Produksi",
          desc: "Setup Zed IDE (gopls, dlv, format_on_save, inlay hints) atau VS Code golang.go.",
          icon: <FileCode2 size={24} color={palette.accent} />,
        },
        {
          num: "03",
          title: "Program Pertama → .exe",
          desc: "Pahami alur source code main.go, go run ., hingga build aplikasi binary mandiri.",
          icon: <Terminal size={24} color={palette.accent} />,
        },
      ];

      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {["Windows 10/11", "PowerShell", "Zed IDE / VS Code", "Mindset PHP → Go", "Goravel Ready"].map(
              (chip, idx) => (
                <PillChip
                  key={chip}
                  text={chip}
                  palette={palette}
                  active={idx === activeStepIdx}
                />
              ),
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {targets.map((t, idx) => {
              const isFocus =
                (activeStepIdx === 2 && idx === 0) ||
                (activeStepIdx >= 2 && idx === Math.min(2, activeStepIdx - 1)) ||
                (activeStepIdx < 2 && idx === 0);
              return (
                <GlassPaperCard3D
                  key={t.num}
                  palette={palette}
                  delayFrames={6 + idx * 6}
                  tiltY={-1.4 + drift * 0.35}
                  translateZ={isFocus ? 18 : 0}
                  padding="20px 24px"
                  accentTopBar={isFocus}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 16,
                        background: palette.accentSoft,
                        border: `2px solid ${withAlpha(palette.accent, 0.38)}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {t.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          marginBottom: 4,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: 13,
                            fontWeight: 800,
                            color: palette.accent,
                          }}
                        >
                          TARGET {t.num}
                        </span>
                        <span
                          style={{
                            fontSize: 23,
                            fontWeight: 800,
                            color: "#0F172A",
                          }}
                        >
                          {t.title}
                        </span>
                      </div>
                      <div style={{ fontSize: 17, color: "#334155", lineHeight: 1.4 }}>
                        {t.desc}
                      </div>
                    </div>
                  </div>
                </GlassPaperCard3D>
              );
            })}
          </div>

          <GlassPaperCard3D
            palette={palette}
            delayFrames={24}
            padding="14px 22px"
            sheen={false}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: 16,
                fontWeight: 700,
                color: "#1E293B",
              }}
            >
              <span>💡 Aturan Praktikum: Kode Go & JSON ditulis di Editor — perintah dijalankan di PowerShell</span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  color: palette.accent,
                }}
              >
                go.dev/dl
              </span>
            </div>
          </GlassPaperCard3D>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // SCENE 02 — PHP/LARAVEL VS GO/GORAVEL MATRIX
    // -------------------------------------------------------------------------
    case "php-vs-go-matrix": {
      const pillars = [
        { title: "Binary Tunggal", sub: "1 file .exe / Linux tanpa Nginx wajib" },
        { title: "Statically Typed", sub: "Error tipe ketahuan saat kompilasi" },
        { title: "Goroutine Ringan", sub: "Ribuan koneksi, konsumsi RAM hemat" },
        { title: "Ekosistem Goravel", sub: "Arsitektur serasa pulang ke Laravel" },
      ];

      const rows = [
        {
          aspect: "Eksekusi",
          php: "Interpreted (dijalankan ulang per request)",
          go: "Compiled ke native binary (hidup di memori)",
          stepMatch: 2,
        },
        {
          aspect: "Manajemen Paket",
          php: "Composer (composer.json & vendor/)",
          go: "Go Modules (go.mod & go.sum)",
          stepMatch: 2,
        },
        {
          aspect: "Tipe Data",
          php: "Dinamis (optional type-hinting)",
          go: "Statis ketat (strict static typing)",
          stepMatch: 3,
        },
        {
          aspect: "Formatting Kode",
          php: "PSR-12 / Laravel Pint (eksternal)",
          go: "gofmt bawaan resmi (standar global)",
          stepMatch: 3,
        },
        {
          aspect: "Web Server",
          php: "Butuh Nginx/Apache + PHP-FPM / Octane",
          go: "HTTP Server bawaan (net/http) produksi",
          stepMatch: 4,
        },
      ];

      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* 4 Keunggulan Utama Go */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {pillars.map((p, idx) => (
              <GlassPaperCard3D
                key={p.title}
                palette={palette}
                delayFrames={idx * 4}
                padding="14px 16px"
                tiltX={1}
                tiltY={idx < 2 ? 1.2 : -1.2}
                accentTopBar={activeStepIdx === 1}
              >
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: palette.accent,
                    marginBottom: 4,
                  }}
                >
                  {p.title}
                </div>
                <div style={{ fontSize: 14.5, color: "#334155", lineHeight: 1.35 }}>
                  {p.sub}
                </div>
              </GlassPaperCard3D>
            ))}
          </div>

          {/* 3D Frosted Glass Comparison Matrix */}
          <GlassPaperCard3D
            palette={palette}
            delayFrames={10}
            padding="22px 26px"
            tiltY={1.1 + drift * 0.3}
            style={{ flex: 1 }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "220px 1fr 1fr",
                gap: 14,
                paddingBottom: 12,
                borderBottom: `2px solid ${withAlpha(palette.accent, 0.25)}`,
                marginBottom: 10,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              <span style={{ color: "#64748B" }}>ASPEK</span>
              <span style={{ color: "#E11D48" }}>PHP / LARAVEL</span>
              <span style={{ color: palette.accent }}>GO / GORAVEL</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {rows.map((r) => {
                const isActive = activeStepIdx === r.stepMatch;
                return (
                  <div
                    key={r.aspect}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "220px 1fr 1fr",
                      gap: 14,
                      alignItems: "center",
                      padding: "13px 16px",
                      borderRadius: 14,
                      background: isActive
                        ? palette.accentSoft
                        : "rgba(255, 255, 255, 0.56)",
                      border: `1.5px solid ${
                        isActive
                          ? withAlpha(palette.accent, 0.55)
                          : "rgba(15, 23, 42, 0.06)"
                      }`,
                      boxShadow: isActive
                        ? `0 6px 18px ${withAlpha(palette.accent, 0.14)}`
                        : "none",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 18,
                        fontWeight: 800,
                        color: "#0F172A",
                      }}
                    >
                      {r.aspect}
                    </span>
                    <span style={{ fontSize: 17, color: "#475569", fontWeight: 500 }}>
                      {r.php}
                    </span>
                    <span
                      style={{
                        fontSize: 17.5,
                        color: "#0F172A",
                        fontWeight: 700,
                      }}
                    >
                      {r.go}
                    </span>
                  </div>
                );
              })}
            </div>
          </GlassPaperCard3D>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // SCENE 03 — COMPILED PIPELINE & 3 CONCEPTS
    // -------------------------------------------------------------------------
    case "compiled-pipeline": {
      const goNodes = [
        { label: "1. Kode Sumber", code: "main.go" },
        { label: "2. Go Compiler", code: "Cek tipe & rule" },
        { label: "3. Native Binary", code: "app.exe / bin" },
        { label: "4. Proses + Runtime", code: "Goroutine & GC" },
      ];
      const concepts = [
        {
          badge: "KONSEP 01",
          title: "Tipe Disimpulkan, Tetap Statis",
          desc: "Deklarasi singkat (:=) mengunci tipe data saat kompilasi — bukan variabel dinamis.",
          matchStep: 2,
        },
        {
          badge: "KONSEP 02",
          title: "Concurrency ≠ Parallelism",
          desc: "Goroutine mengatur progres banyak tugas; data bersama tetap wajib disinkronkan.",
          matchStep: 2,
        },
        {
          badge: "KONSEP 03",
          title: "Go Modules (go.mod & go.sum)",
          desc: "go.mod mencatat modul & dependensi; go.sum menyimpan checksum jika ada paket eksternal.",
          matchStep: 3,
        },
      ];

      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <GlassPaperCard3D
            palette={palette}
            delayFrames={4}
            padding="24px 26px"
            tiltY={1.0 + drift * 0.3}
            accentTopBar={activeStepIdx <= 1}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#0F172A",
                }}
              >
                Alur Eksekusi: Compiled Bukan Tanpa Runtime
              </span>
              <PillChip text="Compiled ≠ Bebas Error Runtime" palette={palette} active={activeStepIdx === 0} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
              {goNodes.map((n, idx) => (
                <div
                  key={n.label}
                  style={{
                    padding: "16px 18px",
                    borderRadius: 18,
                    background:
                      activeStepIdx === 0
                        ? palette.accentSoft
                        : "rgba(255,255,255,0.72)",
                    border: `2px solid ${withAlpha(palette.accent, 0.36)}`,
                    boxShadow: `0 6px 0 ${palette.kraftShadow}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 13,
                      fontWeight: 800,
                      color: palette.accent,
                      marginBottom: 6,
                    }}
                  >
                    TAHAP 0{idx + 1}
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 800, color: "#0F172A" }}>
                    {n.label.slice(3)}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 14,
                      color: "#334155",
                    }}
                  >
                    {n.code}
                  </div>
                </div>
              ))}
            </div>

            {/* Objective PHP Comparison Strip */}
            <div
              style={{
                marginTop: 18,
                padding: "14px 18px",
                borderRadius: 14,
                background:
                  activeStepIdx === 1
                    ? "rgba(254, 243, 199, 0.78)"
                    : "rgba(15, 23, 42, 0.04)",
                border: `1.5px solid ${
                  activeStepIdx === 1
                    ? "rgba(217, 119, 6, 0.45)"
                    : "rgba(15, 23, 42, 0.08)"
                }`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: 17,
                color: "#1E293B",
              }}
            >
              <span>
                <strong>Perbandingan Adil PHP:</strong> PHP mengompilasi ke{" "}
                <em>opcode</em> (OPcache) &amp; <strong>Laravel Octane</strong> memakai worker berumur panjang.
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 14,
                  fontWeight: 700,
                  color: palette.accent,
                }}
              >
                1 Binary Tunggal
              </span>
            </div>
          </GlassPaperCard3D>

          {/* 3 Concept Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
            {concepts.map((c, idx) => {
              const isFocus = activeStepIdx === c.matchStep;
              return (
                <GlassPaperCard3D
                  key={c.badge}
                  palette={palette}
                  delayFrames={10 + idx * 5}
                  padding="22px"
                  tiltY={idx === 0 ? 1.5 : idx === 2 ? -1.5 : 0}
                  accentTopBar={isFocus}
                >
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 13,
                      fontWeight: 800,
                      color: palette.accent,
                      marginBottom: 8,
                    }}
                  >
                    {c.badge}
                  </div>
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: "#0F172A",
                      lineHeight: 1.25,
                      marginBottom: 10,
                    }}
                  >
                    {c.title}
                  </div>
                  <div style={{ fontSize: 16.5, color: "#334155", lineHeight: 1.48 }}>
                    {c.desc}
                  </div>
                </GlassPaperCard3D>
              );
            })}
          </div>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // SCENE 04 — INSTALL WINDOWS MSI & VERIFY
    // -------------------------------------------------------------------------
    case "install-windows": {
      const verifyCmd = `go version
go env GOPATH GOROOT

# Output terminal yang diharapkan:
go version go1.27.5 windows/amd64`;

      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: 22,
            alignItems: "stretch",
          }}
        >
          {/* Left: 3D Browser Glass Mockup + MSI Wizard */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <GlassPaperCard3D
              palette={palette}
              delayFrames={4}
              padding="20px 24px"
              tiltY={1.6}
              accentTopBar={activeStepIdx <= 1}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBottom: 12,
                  marginBottom: 14,
                  borderBottom: "1.5px solid rgba(15, 23, 42, 0.08)",
                }}
              >
                <div style={{ display: "flex", gap: 7 }}>
                  <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#F87171" }} />
                  <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#FBBF24" }} />
                  <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#34D399" }} />
                </div>
                <div
                  style={{
                    padding: "5px 16px",
                    borderRadius: 999,
                    background: palette.accentSoft,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 14,
                    fontWeight: 700,
                    color: palette.accent,
                  }}
                >
                  https://go.dev/dl/
                </div>
              </div>

              <div style={{ fontSize: 19, fontWeight: 800, color: "#0F172A", marginBottom: 10 }}>
                1. Cek System Type → Unduh Installer Stabil (.msi)
              </div>
              <div
                style={{
                  padding: "14px 18px",
                  borderRadius: 16,
                  background:
                    activeStepIdx === 1 ? palette.accentSoft : "rgba(255,255,255,0.65)",
                  border: `2px solid ${withAlpha(palette.accent, 0.45)}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 17,
                      fontWeight: 800,
                      color: palette.accent,
                    }}
                  >
                    go1.27.5.windows-amd64.msi
                  </div>
                  <div style={{ fontSize: 14.5, color: "#475569", marginTop: 3 }}>
                    Windows x64 (Intel/AMD) • Rilis Stabil (bukan Beta/RC)
                  </div>
                </div>
                <Download size={26} color={palette.accent} />
              </div>
            </GlassPaperCard3D>

            <GlassPaperCard3D
              palette={palette}
              delayFrames={10}
              padding="20px 24px"
              tiltY={1.4}
              accentTopBar={activeStepIdx === 2}
            >
              <div style={{ fontSize: 19, fontWeight: 800, color: "#0F172A", marginBottom: 10 }}>
                2. Jalankan Wizard MSI (Lokasi Default)
              </div>
              <div
                style={{
                  padding: "12px 16px",
                  borderRadius: 12,
                  background: "rgba(15, 23, 42, 0.05)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#0F172A",
                  marginBottom: 8,
                }}
              >
                C:\Program Files\Go\
              </div>
              <div style={{ fontSize: 16, color: "#334155" }}>
                Next → Setujui Lisensi → Install → Finish (otomatis mendaftarkan Go ke Windows PATH).
              </div>
            </GlassPaperCard3D>
          </div>

          {/* Right: PowerShell Verification Terminal */}
          <GoCodeGlassPanel
            title="PowerShell (Jendela Baru)"
            fileTab="verify-go.ps1"
            code={verifyCmd}
            language="powershell"
            palette={palette}
            visibleLines={activeStepIdx >= 3 ? 5 : 2}
            highlightLine={activeStepIdx >= 3 ? 4 : 0}
            badgeText={activeStepIdx >= 3 ? "PATH Terbaca ✓" : "Wajib Restart Terminal"}
            badgeTone={activeStepIdx >= 3 ? "emerald" : "amber"}
            fontSize={20}
            lineHeight={36}
            tiltY={-1.8}
            showCaret
          />
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // SCENE 05 — ENV LAYERS (PATH, GOROOT, GOPATH, GOBIN)
    // -------------------------------------------------------------------------
    case "env-layers": {
      const envLayers = [
        {
          name: "PATH (Windows)",
          role: "Daftar direktori pencarian executable saat perintah diketik di terminal.",
          path: "C:\\Program Files\\Go\\bin",
          stepMatch: 1,
        },
        {
          name: "GOROOT",
          role: "Lokasi instalasi toolchain utama Go (otomatis diatur oleh installer).",
          path: "C:\\Program Files\\Go",
          stepMatch: 1,
        },
        {
          name: "GOPATH",
          role: "Workspace & cache modul. Dengan Go Modules, proyek bebas ditaruh di mana saja.",
          path: "E:\\Novinaldi\\Belajar Golang",
          stepMatch: 2,
        },
        {
          name: "GOBIN / %USERPROFILE%\\go\\bin",
          role: "Lokasi binary tool hasil go install (gopls, dlv, Goravel CLI) — wajib ada di User Path.",
          path: "%USERPROFILE%\\go\\bin",
          stepMatch: 3,
        },
      ];

      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: 22,
            alignItems: "stretch",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            {envLayers.map((item, idx) => {
              const isActive = activeStepIdx === item.stepMatch;
              return (
                <GlassPaperCard3D
                  key={item.name}
                  palette={palette}
                  delayFrames={idx * 4}
                  padding="16px 20px"
                  tiltY={1.2}
                  accentTopBar={isActive}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 4,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Layers size={18} color={palette.accent} />
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 17,
                          fontWeight: 800,
                          color: palette.accent,
                        }}
                      >
                        {item.name}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#475569",
                      }}
                    >
                      {item.path}
                    </span>
                  </div>
                  <div style={{ fontSize: 15.5, color: "#334155", lineHeight: 1.38 }}>
                    {item.role}
                  </div>
                </GlassPaperCard3D>
              );
            })}
          </div>

          <GoCodeGlassPanel
            title="Cek Lokasi Binary Tool"
            fileTab="check-gobin.ps1"
            code={GO_ENV_PS_SNIPPET}
            language="powershell"
            palette={palette}
            badgeText="User Variables → Path"
            badgeTone="accent"
            fontSize={19}
            lineHeight={34}
            tiltY={-1.8}
            showCaret
          />
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // SCENE 06 — IDE SETUP (ZED + SETTINGS.JSON + VSCODE)
    // -------------------------------------------------------------------------
    case "ide-setup": {
      const zedCommands = `go install golang.org/x/tools/gopls@latest
go install github.com/go-delve/delve/cmd/dlv@latest
gopls version`;

      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.94fr 1.06fr",
            gap: 22,
            alignItems: "stretch",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <GoCodeGlassPanel
              title="Install Tools Zed (LSP & Debugger)"
              fileTab="zed-tools.ps1"
              code={zedCommands}
              language="powershell"
              palette={palette}
              badgeText="gopls + dlv"
              badgeTone="emerald"
              fontSize={16}
              lineHeight={29}
              tiltY={1.3}
            />

            <GlassPaperCard3D
              palette={palette}
              delayFrames={8}
              padding="18px 20px"
              tiltY={1.2}
              accentTopBar={activeStepIdx === 2}
            >
              <div style={{ fontSize: 17, fontWeight: 800, color: "#0F172A", marginBottom: 10 }}>
                Ekstensi Pendukung Zed (Ctrl + Shift + X)
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <PillChip text="golangci-lint" palette={palette} active={activeStepIdx === 2} />
                <PillChip text="Env" palette={palette} active={activeStepIdx === 2} />
                <PillChip text="SQL (Goravel)" palette={palette} active={activeStepIdx === 2} />
              </div>
            </GlassPaperCard3D>

            <GlassPaperCard3D
              palette={palette}
              delayFrames={12}
              padding="18px 20px"
              tiltY={1.2}
              accentTopBar={activeStepIdx === 4}
            >
              <div style={{ fontSize: 17, fontWeight: 800, color: "#0F172A", marginBottom: 6 }}>
                Alternatif: Visual Studio Code
              </div>
              <div style={{ fontSize: 15.5, color: "#334155", lineHeight: 1.42 }}>
                Install ekstensi resmi <strong>golang.go</strong> (Go Team at Google) →{" "}
                <strong>Ctrl+Shift+P</strong> → <em>Go: Install/Update Tools</em> (gopls, dlv, staticcheck).
              </div>
            </GlassPaperCard3D>
          </div>

          <GoCodeGlassPanel
            title="Zed Settings (Ctrl + ,)"
            fileTab="settings.json"
            code={GO_SETTINGS_JSON_SNIPPET}
            language="json"
            palette={palette}
            visibleLines={activeStepIdx >= 3 ? 19 : 8}
            badgeText="Format on Save + Inlay Hints"
            badgeTone="accent"
            fontSize={16.5}
            lineHeight={26}
            tiltY={-1.6}
            showCaret
          />
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // SCENE 07 — 6 CLI COMMANDS & GO MOD INIT
    // -------------------------------------------------------------------------
    case "cli-and-init": {
      const cliCards = [
        { cmd: "go mod init <nama>", desc: "Buat go.mod baru (mirip composer init)", grp: 1 },
        { cmd: "go run .", desc: "Kompilasi sementara & langsung jalankan", grp: 1 },
        { cmd: "go build", desc: "Kompilasi projek jadi executable (.exe)", grp: 1 },
        { cmd: "go mod tidy", desc: "Rapikan dependensi: tambah & hapus otomatis", grp: 2 },
        { cmd: "go fmt ./...", desc: "Rapikan format kode standar resmi Go", grp: 2 },
        { cmd: "go vet ./...", desc: "Deteksi potensi bug sebelum program jalan", grp: 2 },
      ];

      const initCmd = `cd "E:\\Novinaldi\\Belajar Golang\\02-latihan-mandiri\\latihan-01-hello"
go mod init latihan-hello`;

      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
            {cliCards.map((c, idx) => {
              const isActive = activeStepIdx === c.grp;
              return (
                <GlassPaperCard3D
                  key={c.cmd}
                  palette={palette}
                  delayFrames={idx * 3}
                  padding="16px 18px"
                  tiltY={idx % 3 === 0 ? 1.4 : idx % 3 === 2 ? -1.4 : 0}
                  accentTopBar={isActive}
                >
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 17.5,
                      fontWeight: 800,
                      color: palette.accent,
                      marginBottom: 6,
                    }}
                  >
                    {c.cmd}
                  </div>
                  <div style={{ fontSize: 15.5, color: "#334155", lineHeight: 1.38 }}>
                    {c.desc}
                  </div>
                </GlassPaperCard3D>
              );
            })}
          </div>

          <GoCodeGlassPanel
            title="Praktikum Terbimbing 01 — Langkah A"
            fileTab="init-module.ps1"
            code={initCmd}
            language="powershell"
            palette={palette}
            visibleLines={activeStepIdx >= 3 ? 2 : 1}
            badgeText="Inisialisasi go.mod"
            badgeTone="emerald"
            fontSize={19}
            lineHeight={34}
            tiltY={-1.0}
            showCaret
          />
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // SCENE 08 — PRAKTIKUM MAIN.GO + GO RUN / GO BUILD + OUTPUT
    // -------------------------------------------------------------------------
    case "praktikum-main-go": {
      const totalLines = GO_MAIN_CODE_SNIPPET.split("\n").length;
      const revealLines =
        activeStepIdx === 0
          ? 5
          : activeStepIdx === 1
            ? 10
            : Math.min(
                totalLines,
                Math.round(interpolate(progress01, [0.35, 0.72], [11, totalLines], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })),
              );

      const runBuildCmd = `# 1. Jalankan langsung
go run .

# 2. Build binary mandiri (.exe)
go build
.\\latihan-hello.exe`;

      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.14fr 0.86fr",
            gap: 20,
            alignItems: "stretch",
          }}
        >
          {/* Left: Live Main.go Editor */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <GoCodeGlassPanel
              title="02-latihan-mandiri/latihan-01-hello"
              fileTab="main.go"
              code={GO_MAIN_CODE_SNIPPET}
              language="go"
              palette={palette}
              visibleLines={revealLines}
              badgeText={activeStepIdx === 1 ? "Koreksi PDF: := & //" : "Go Source"}
              badgeTone={activeStepIdx === 1 ? "amber" : "accent"}
              fontSize={15.5}
              lineHeight={24.5}
              tiltY={1.4}
              showCaret={activeStepIdx <= 2}
              style={{ flex: 1 }}
            />
          </div>

          {/* Right: Terminal Commands + Executable Output */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <GoCodeGlassPanel
              title="Langkah C — Eksekusi & Build"
              fileTab="PowerShell"
              code={runBuildCmd}
              language="powershell"
              palette={palette}
              visibleLines={activeStepIdx >= 4 ? 6 : activeStepIdx >= 3 ? 3 : 2}
              badgeText={activeStepIdx >= 4 ? "latihan-hello.exe ✓" : "go run ."}
              badgeTone="emerald"
              fontSize={15.5}
              lineHeight={25}
              tiltY={-1.6}
            />

            <GoCodeGlassPanel
              title="Output Terminal yang Diharapkan"
              fileTab="stdout"
              code={GO_TERMINAL_EXPECTED_OUTPUT}
              language="output"
              palette={palette}
              visibleLines={activeStepIdx >= 3 ? 6 : 1}
              badgeText="Binary Output"
              badgeTone="emerald"
              fontSize={15}
              lineHeight={25}
              tiltY={-1.6}
            />
          </div>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // SCENE 09 — TUGAS MANDIRI & STRICT COMPILER + CLOSING
    // -------------------------------------------------------------------------
    case "tugas-closing": {
      const checklist = [
        {
          title: "1. Verifikasi CLI & LSP",
          desc: "Pastikan go version dan gopls version berjalan bersih.",
          done: activeStepIdx >= 0,
        },
        {
          title: "2. Cocokkan Output",
          desc: "Jalankan Praktikum 01 dan cek tampilan profil terminal.",
          done: activeStepIdx >= 1,
        },
        {
          title: "3. Eksperimen Angka (%d)",
          desc: "Tambah tahunPengalaman := 3 & cetak via fmt.Printf.",
          done: activeStepIdx >= 1,
        },
        {
          title: "4. Uji Strict Compiler",
          desc: "Variabel tak terpakai memicu error & rapikan via fmt/vet.",
          done: activeStepIdx >= 2,
        },
      ];

      const experimentCode = `tahunPengalaman := 3
fmt.Printf("Pengalaman PHP: %d tahun\\n", tahunPengalaman)`;

      const strictErrCode = `catatan := "belum dipakai"
// Error saat go run . :
// main.go:18:5: catatan declared and not used`;

      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {checklist.map((item, idx) => (
              <GlassPaperCard3D
                key={item.title}
                palette={palette}
                delayFrames={idx * 4}
                padding="18px 20px"
                tiltY={idx % 2 === 0 ? 1.0 : -1.0}
                accentTopBar={item.done}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <CheckCircle2
                    size={26}
                    color={item.done ? palette.accent : "#94A3B8"}
                    style={{ flexShrink: 0, marginTop: 2 }}
                  />
                  <div>
                    <div style={{ fontSize: 19, fontWeight: 800, color: "#0F172A" }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 15.5, color: "#334155", marginTop: 4 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              </GlassPaperCard3D>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            <GoCodeGlassPanel
              title="Eksperimen Modifikasi (%d)"
              fileTab="main.go"
              code={experimentCode}
              language="go"
              palette={palette}
              badgeText="Integer + Printf"
              badgeTone="emerald"
              fontSize={16}
              lineHeight={28}
              tiltY={1.2}
            />

            <GoCodeGlassPanel
              title="Strict Compiler Guard"
              fileTab="go run ."
              code={strictErrCode}
              language="output"
              palette={palette}
              badgeText="Unused Variable Rejected"
              badgeTone="rose"
              fontSize={16}
              lineHeight={28}
              tiltY={-1.2}
            />
          </div>

          <GlassPaperCard3D
            palette={palette}
            delayFrames={14}
            padding="16px 24px"
            accentTopBar={activeStepIdx === 3}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Sparkles size={24} color={palette.accent} />
                <span style={{ fontSize: 19, fontWeight: 800, color: "#0F172A" }}>
                  Lingkungan Kerja Go Siap! Bersih dengan{" "}
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", color: palette.accent }}>
                    go fmt ./...
                  </span>{" "}
                  &amp;{" "}
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", color: palette.accent }}>
                    go vet ./...
                  </span>
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Cpu size={18} color={palette.accent} />
                <FolderGit2 size={18} color={palette.accent} />
                <ShieldAlert size={18} color={palette.accent} />
              </div>
            </div>
          </GlassPaperCard3D>
        </div>
      );
    }
  }
};
