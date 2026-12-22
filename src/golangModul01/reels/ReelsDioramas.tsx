import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CheckCircle2, Code2, Cpu, Layers, Sparkles, Terminal } from "lucide-react";
import { GoPhasePalette, withAlpha } from "../constants/golangConfig";
import { GO_SETTINGS_JSON_SNIPPET } from "../constants/golangLessonsData";
import { GlassPaperCard3D } from "../components/GlassPaperCard3D";
import { GoCodeGlassPanel } from "../components/GoCodeGlassPanel";
import { GoPresenter3D } from "../components/GoPresenter3D";
import { GoReelsSceneDef } from "./reelsData";

interface ReelsDioramasProps {
  scene: GoReelsSceneDef;
  palette: GoPhasePalette;
  audioSrc: string;
  progress01: number;
}

export const ReelsDioramas: React.FC<ReelsDioramasProps> = ({
  scene,
  palette,
  audioSrc,
  progress01,
}) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame * 0.035) * 1.2;

  switch (scene.id) {
    // -------------------------------------------------------------------------
    // SCENE 01 — HERO OPENING (Novinaldi Greeting + 3 Target Pills)
    // -------------------------------------------------------------------------
    case 1: {
      const chips = [
        { title: "1. Instalasi Mandiri Go 1.27", icon: <Cpu size={22} color={palette.accent} /> },
        { title: "2. Setup Zed IDE & LSP", icon: <Code2 size={22} color={palette.accent} /> },
        { title: "3. Mindset PHP → Go", icon: <Layers size={22} color={palette.accent} /> },
      ];
      return (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <GoPresenter3D
            pose="greeting"
            palette={palette}
            audioSrc={audioSrc}
            hasAudio
            variant="hero"
          />

          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {chips.map((c, idx) => (
              <GlassPaperCard3D
                key={c.title}
                palette={palette}
                delayFrames={6 + idx * 5}
                padding="16px 24px"
                tiltY={idx % 2 === 0 ? 1.2 : -1.2}
                accentTopBar={idx === Math.min(2, Math.floor(progress01 * 3))}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: palette.accentSoft,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {c.icon}
                  </div>
                  <span style={{ fontSize: 25, fontWeight: 800, color: "#0F172A" }}>
                    {c.title}
                  </span>
                </div>
              </GlassPaperCard3D>
            ))}
          </div>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // SCENE 02 — MODAL PHP/LARAVEL → GO/GORAVEL (Vertical Stack)
    // -------------------------------------------------------------------------
    case 2: {
      const items = [
        { from: "HTTP Request & Routing", to: "net/http bawaan Go" },
        { from: "Middleware & ORM", to: "Strict Static Typing" },
        { from: "MVC & Konsep OOP", to: "Goroutine Super Ringan" },
        { from: "Arsitektur Laravel", to: "Langsung Cocok ke Goravel!" },
      ];
      const activeRow = Math.min(items.length - 1, Math.floor(progress01 * items.length));

      return (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {items.map((item, idx) => {
            const isFocus = idx === activeRow;
            return (
              <GlassPaperCard3D
                key={item.from}
                palette={palette}
                delayFrames={idx * 4}
                padding="22px 26px"
                tiltY={idx % 2 === 0 ? 1.5 : -1.5}
                translateZ={isFocus ? 16 : 0}
                accentTopBar={isFocus}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 13.5,
                        fontWeight: 800,
                        color: "#E11D48",
                        marginBottom: 4,
                      }}
                    >
                      BEKAL PHP / LARAVEL
                    </div>
                    <div style={{ fontSize: 25, fontWeight: 800, color: "#0F172A" }}>
                      {item.from}
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "10px 18px",
                      borderRadius: 16,
                      background: isFocus ? palette.accent : palette.accentSoft,
                      color: isFocus ? "#FFFFFF" : palette.accent,
                      fontSize: 19,
                      fontWeight: 800,
                      textAlign: "right",
                      flexShrink: 0,
                    }}
                  >
                    {item.to}
                  </div>
                </div>
              </GlassPaperCard3D>
            );
          })}
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // SCENE 03 — ZED IDE + SETTINGS.JSON + LSP
    // -------------------------------------------------------------------------
    case 3: {
      const lines = GO_SETTINGS_JSON_SNIPPET.split("\n").length;
      const reveal = Math.round(
        interpolate(progress01, [0.05, 0.72], [6, lines], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      );

      return (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
            {[
              { name: "gopls", sub: "Autocomplete LSP" },
              { name: "dlv", sub: "Delve Debugger" },
              { name: "golangci-lint", sub: "Linting + Env/SQL" },
            ].map((b, idx) => (
              <GlassPaperCard3D
                key={b.name}
                palette={palette}
                delayFrames={idx * 4}
                padding="16px 16px"
                tiltY={idx === 0 ? 1.5 : idx === 2 ? -1.5 : 0}
                accentTopBar
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 20,
                    fontWeight: 800,
                    color: palette.accent,
                  }}
                >
                  {b.name}
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "#334155", marginTop: 4 }}>
                  {b.sub}
                </div>
              </GlassPaperCard3D>
            ))}
          </div>

          <GoCodeGlassPanel
            title="Zed IDE (Ctrl + ,)"
            fileTab="settings.json"
            code={GO_SETTINGS_JSON_SNIPPET}
            language="json"
            palette={palette}
            visibleLines={reveal}
            badgeText="LSP Built-In + Inlay Hints"
            badgeTone="accent"
            fontSize={21}
            lineHeight={34}
            tiltY={-1.4 + drift * 0.4}
            showCaret
          />
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // SCENE 04 — GO BUILD -> .\LATIHAN-HELLO.EXE + TERMINAL OUTPUT
    // -------------------------------------------------------------------------
    case 4: {
      const cmdCode = `# Compile ke aplikasi binary mandiri
go build

# Jalankan di PowerShell
.\\latihan-hello.exe`;

      const outCode = `=== Profil Developer Golang ===
Nama       : Novinaldi
Latar Blkg : PHP & Laravel
Target     : Membangun web dengan Goravel

Halo Novinaldi! Selamat datang di Go.`;

      return (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          <GoCodeGlassPanel
            title="PowerShell Windows"
            fileTab="build-go.ps1"
            code={cmdCode}
            language="powershell"
            palette={palette}
            visibleLines={progress01 > 0.35 ? 5 : 2}
            badgeText="Native Binary .exe"
            badgeTone="emerald"
            fontSize={23}
            lineHeight={38}
            tiltY={1.4}
            showCaret
          />

          <GoCodeGlassPanel
            title="Output Terminal"
            fileTab="stdout"
            code={outCode}
            language="output"
            palette={palette}
            visibleLines={progress01 > 0.45 ? 6 : 2}
            badgeText="latihan-hello.exe ✓"
            badgeTone="emerald"
            fontSize={21}
            lineHeight={35}
            tiltY={-1.4}
          />

          <GlassPaperCard3D palette={palette} delayFrames={10} padding="16px 24px">
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Terminal size={24} color={palette.accent} />
              <span style={{ fontSize: 21, fontWeight: 800, color: "#0F172A" }}>
                Ubah kode → jalankan{" "}
                <span style={{ fontFamily: "'JetBrains Mono', monospace", color: palette.accent }}>
                  go build
                </span>{" "}
                ulang!
              </span>
            </div>
          </GlassPaperCard3D>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // SCENE 05 — HERO CLOSING & CTA (Novinaldi Success)
    // -------------------------------------------------------------------------
    default: {
      return (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          <GoPresenter3D
            pose="success"
            palette={palette}
            audioSrc={audioSrc}
            hasAudio
            variant="hero"
          />

          <GlassPaperCard3D
            palette={palette}
            delayFrames={6}
            padding="24px 28px"
            tiltY={-1.2}
            accentTopBar
            style={{ width: "100%" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
              <Sparkles size={28} color={palette.accent} />
              <span style={{ fontSize: 28, fontWeight: 900, color: "#0F172A" }}>
                Tonton Video Lengkap Modul 01
              </span>
            </div>
            <div style={{ fontSize: 20, color: "#334155", lineHeight: 1.45, marginBottom: 16 }}>
              Bahas tuntas instalasi Go 1.27, PATH/GOPATH/GOBIN, setup Zed IDE &amp; VS Code, hingga praktikum{" "}
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: palette.accent }}>
                main.go
              </span>
              .
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {["go version ✓", "gopls ✓", "main.go ✓", ".exe Ready ✓"].map((tag) => (
                <span
                  key={tag}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "8px 14px",
                    borderRadius: 999,
                    background: palette.accentSoft,
                    border: `1.5px solid ${withAlpha(palette.accent, 0.38)}`,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 15,
                    fontWeight: 700,
                    color: palette.accent,
                  }}
                >
                  <CheckCircle2 size={16} color={palette.accent} />
                  {tag}
                </span>
              ))}
            </div>
          </GlassPaperCard3D>
        </div>
      );
    }
  }
};
