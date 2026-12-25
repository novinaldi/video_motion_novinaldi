import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import { M2PhasePalette, withAlpha } from "../constants/modul02Config";
import {
  GO_BAGI_CODE,
  GO_BOOL_CHECK_CODE,
  GO_CONTROL_FLOW_CODE,
  GO_DEFER_CODE,
  GO_ERR_CHECK_CODE,
  GO_VARS_CODE,
  M2_INIT_PS,
  M2_PRAKTIKUM_PART1_CODE,
  M2_PRAKTIKUM_PART2_CODE,
  M2_TERMINAL_OUTPUT,
  M2_TUGAS_EXTRA_CODE,
  M2SceneDef,
  PHP_TRY_CATCH_CODE,
  PHP_VARS_CODE,
} from "../constants/modul02LessonsData";
import { getStepFrameRange } from "../utils/modul02Audio";
import { ZedLiveIdePanel } from "./ZedLiveIdePanel";

interface Modul02DioramaProps {
  scene: M2SceneDef;
  palette: M2PhasePalette;
  activeStepIdx: number;
  baseDurationInFrames: number;
}

function useStepTypingProgress(
  scene: M2SceneDef,
  targetStepIdx: number,
  activeStepIdx: number,
  baseDurationInFrames: number,
): number {
  const frame = useCurrentFrame();
  if (targetStepIdx < 0 || targetStepIdx >= scene.steps.length) return 0;
  if (activeStepIdx < targetStepIdx) return 0;
  if (activeStepIdx > targetStepIdx) return 1;
  const { startFrame, endFrame } = getStepFrameRange(
    scene.id,
    targetStepIdx,
    scene.steps.length,
    baseDurationInFrames,
  );
  const inStart = startFrame + 8;
  const typingEnd = Math.max(inStart + 1, startFrame + Math.max(24, (endFrame - startFrame) * 0.76));
  return interpolate(frame, [inStart, typingEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

function useRangeProgress(
  scene: M2SceneDef,
  fromStepIdx: number,
  toStepIdx: number,
  activeStepIdx: number,
  baseDurationInFrames: number,
): number {
  const frame = useCurrentFrame();
  if (fromStepIdx < 0 || fromStepIdx >= scene.steps.length) return 0;
  const safeToIdx = Math.max(fromStepIdx, Math.min(scene.steps.length - 1, toStepIdx));
  if (activeStepIdx < fromStepIdx) return 0;
  if (activeStepIdx > safeToIdx) return 1;
  const startR = getStepFrameRange(scene.id, fromStepIdx, scene.steps.length, baseDurationInFrames);
  const endR = getStepFrameRange(scene.id, safeToIdx, scene.steps.length, baseDurationInFrames);
  const inStart = startR.startFrame + 6;
  const inEnd = Math.max(inStart + 1, endR.endFrame - 12);
  return interpolate(frame, [inStart, inEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

const GlassCard: React.FC<{
  children: React.ReactNode;
  palette: M2PhasePalette;
  active?: boolean;
  style?: React.CSSProperties;
}> = ({ children, palette, active = false, style }) => (
  <div
    style={{
      borderRadius: 20,
      background: active
        ? `linear-gradient(155deg, ${withAlpha(palette.accent, 0.22)} 0%, rgba(10, 24, 38, 0.88) 100%)`
        : "rgba(9, 22, 34, 0.80)",
      backdropFilter: "blur(14px)",
      WebkitBackdropFilter: "blur(14px)",
      border: `1.8px solid ${
        active ? palette.accent : withAlpha(palette.accent, 0.26)
      }`,
      boxShadow: active
        ? `0 16px 34px rgba(0,0,0,0.45), 0 0 22px ${withAlpha(palette.accent, 0.22)}`
        : "0 12px 26px rgba(0,0,0,0.38)",
      padding: "16px 20px",
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Modul02Diorama: React.FC<Modul02DioramaProps> = ({
  scene,
  palette,
  activeStepIdx,
  baseDurationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Compute typing progress hooks unconditionally to satisfy React Hook rules
  const s2GoVarsProgress = useStepTypingProgress(scene, 1, activeStepIdx, baseDurationInFrames);
  const s3BoolProgress = useStepTypingProgress(scene, 4, activeStepIdx, baseDurationInFrames);
  const s4Step1Progress = useStepTypingProgress(scene, 1, activeStepIdx, baseDurationInFrames);
  const s4Step2Progress = useStepTypingProgress(scene, 2, activeStepIdx, baseDurationInFrames);
  const s4Step3Progress = useStepTypingProgress(scene, 3, activeStepIdx, baseDurationInFrames);
  const s5BagiProgress = useStepTypingProgress(scene, 1, activeStepIdx, baseDurationInFrames);
  const s5DeferProgress = useStepTypingProgress(scene, 3, activeStepIdx, baseDurationInFrames);
  const s6PsProgress = useStepTypingProgress(scene, 1, activeStepIdx, baseDurationInFrames);
  const s6CodeProgress = useRangeProgress(scene, 2, 3, activeStepIdx, baseDurationInFrames);
  const s7CodeProgress = useRangeProgress(scene, 1, 3, activeStepIdx, baseDurationInFrames);
  const s7TerminalProgress = useStepTypingProgress(scene, 4, activeStepIdx, baseDurationInFrames);
  const s8ExtraProgress = useRangeProgress(scene, 2, 3, activeStepIdx, baseDurationInFrames);

  const cardSpring = (delayFrames: number) =>
    spring({
      frame: Math.max(0, frame - delayFrames),
      fps,
      config: { damping: 20, stiffness: 120 },
    });

  // ---------------------------------------------------------------------------
  // SCENE 1: HERO INTRO & ROADMAP 6 MATERI
  // ---------------------------------------------------------------------------
  if (scene.variant === "intro-hero") {
    const roadmap = [
      { no: "01", title: "Variabel & Zero Values", desc: ":=, var, const & nilai default", icon: <Layers size={20} /> },
      { no: "02", title: "4 Tipe Data Utama", desc: "int/uint, float64, string, bool", icon: <Cpu size={20} /> },
      { no: "03", title: "Control Flow Bersih", desc: "if short, switch, for range", icon: <Zap size={20} /> },
      { no: "04", title: "Function Multiple Return", desc: "func bagi(a, b) (float64, error)", icon: <Code2 size={20} /> },
      { no: "05", title: "Error & Keyword defer", desc: "if err != nil tanpa try-catch", icon: <ShieldCheck size={20} /> },
      { no: "06", title: "Praktikum Diskon CLI", desc: "latihan-02-dasar & Tugas Mandiri", icon: <Terminal size={20} /> },
    ];

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <GlassCard palette={palette} active={activeStepIdx <= 1} style={{ padding: "18px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13,
                  fontWeight: 700,
                  color: palette.accent,
                  letterSpacing: "0.08em",
                  marginBottom: 4,
                }}
              >
                LANJUTAN DARI MODUL 01
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#FFFFFF" }}>
                Go 1.27 Siap • Dari Mindset <span style={{ color: "#C084FC" }}>PHP/Laravel</span> ke{" "}
                <span style={{ color: palette.accent }}>Golang Idiomatik</span>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 16px",
                borderRadius: 999,
                background: withAlpha(palette.accent, 0.16),
                border: `1.5px solid ${palette.accent}`,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                fontWeight: 800,
                color: palette.accent,
                flexShrink: 0,
              }}
            >
              <span>60 FPS</span>
              <ArrowRight size={15} />
              <span>LIVE CODING</span>
            </div>
          </div>
        </GlassCard>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {roadmap.map((item, idx) => {
            const p = cardSpring(8 + idx * 5);
            const highlight = activeStepIdx === 2 || (activeStepIdx === 3 && idx === 5);
            return (
              <GlassCard
                key={item.no}
                palette={palette}
                active={highlight}
                style={{
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
                  padding: "18px 20px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 13,
                      fontWeight: 800,
                      color: palette.accent,
                      padding: "3px 10px",
                      borderRadius: 999,
                      background: withAlpha(palette.accent, 0.16),
                    }}
                  >
                    BAGIAN {item.no}
                  </span>
                  <span style={{ color: palette.accent }}>{item.icon}</span>
                </div>
                <div style={{ fontSize: 19, fontWeight: 800, color: "#FFFFFF", marginBottom: 5 }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 14.5, color: "#94A3B8", lineHeight: 1.4 }}>
                  {item.desc}
                </div>
              </GlassCard>
            );
          })}
        </div>

        <GlassCard palette={palette} active={activeStepIdx === 3} style={{ padding: "14px 22px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <CheckCircle2 size={24} color="#34D399" />
            <div style={{ fontSize: 17, color: "#E2E8F0", fontWeight: 600 }}>
              Siapkan <strong style={{ color: "#FFFFFF" }}>Zed / VS Code</strong> dan{" "}
              <strong style={{ color: "#38BDF8" }}>Windows PowerShell</strong> — kita ketik baris demi baris dengan fokus zoom otomatis!
            </div>
          </div>
        </GlassCard>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 2: VARIABEL, KONSTANTA & ZERO VALUES
  // ---------------------------------------------------------------------------
  if (scene.variant === "vars-zero-values") {
    const zeroValues = [
      { type: "int, float64", val: "0", note: "Angka selalu mulai dari nol" },
      { type: "string", val: '""', note: "Teks kosong (bukan null)" },
      { type: "bool", val: "false", note: "Kondisi default aman" },
      { type: "pointer / slice / map", val: "nil", note: "Padanan null di PHP" },
    ];

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: 18 }}>
          <ZedLiveIdePanel
            title="Contoh.php"
            subtitle="Laravel / PHP"
            language="php"
            chrome="php"
            code={PHP_VARS_CODE}
            palette={palette}
            fontSize={19}
            statusLabel="PHP 8.x"
          />
          <ZedLiveIdePanel
            title="main.go"
            subtitle="Short Declaration"
            language="go"
            chrome="zed"
            code={GO_VARS_CODE}
            palette={palette}
            typingProgress01={activeStepIdx >= 1 ? Math.max(0.08, s2GoVarsProgress) : 1}
            highlightLines={activeStepIdx === 1 ? [1, 2] : activeStepIdx === 2 ? [2, 3] : []}
            showInlayHints
            fontSize={19}
            statusLabel="Go 1.27"
          />
        </div>

        {/* Compiler Rule Alert */}
        <GlassCard
          palette={palette}
          active={activeStepIdx === 2}
          style={{
            padding: "13px 22px",
            borderColor: activeStepIdx === 2 ? "#FBBF24" : withAlpha("#FBBF24", 0.35),
            background: "rgba(38, 28, 10, 0.72)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <AlertTriangle size={22} color="#FBBF24" />
              <span style={{ fontSize: 17, fontWeight: 700, color: "#FEF3C7" }}>
                Aturan Ketat Compiler Go: Setiap variabel lokal <span style={{ color: "#FBBF24" }}>WAJIB digunakan</span>!
              </span>
            </div>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                color: "#FCA5A5",
                background: "rgba(127, 29, 29, 0.55)",
                padding: "4px 12px",
                borderRadius: 8,
              }}
            >
              declared and not used
            </span>
          </div>
        </GlassCard>

        {/* Zero Values Grid */}
        <div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13.5,
              fontWeight: 800,
              color: palette.accent,
              letterSpacing: "0.08em",
              marginBottom: 10,
            }}
          >
            ZERO VALUES OTOMATIS (SAAT VARIABEL BELUM DIISI)
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {zeroValues.map((zv) => (
              <GlassCard
                key={zv.type}
                palette={palette}
                active={activeStepIdx === 3}
                style={{ padding: "15px 16px" }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 13.5,
                    color: "#94A3B8",
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  {zv.type}
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 30,
                    fontWeight: 800,
                    color: palette.accent,
                    lineHeight: 1.1,
                    marginBottom: 6,
                  }}
                >
                  {zv.val}
                </div>
                <div style={{ fontSize: 13.5, color: "#CBD5E1" }}>{zv.note}</div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 3: 4 TIPE DATA UTAMA
  // ---------------------------------------------------------------------------
  if (scene.variant === "data-types") {
    const types = [
      {
        step: 1,
        name: "int, int64, uint",
        tag: "Bilangan Bulat",
        example: "umur := 28  |  id uint = 1",
        desc: "Gunakan int untuk hitungan umum. uint (positif) populer untuk ID di ORM seperti Goravel.",
        accent: "#38BDF8",
      },
      {
        step: 2,
        name: "float64",
        tag: "Bilangan Desimal",
        example: "harga := 100000.0",
        desc: "Tipe desimal standar Go untuk presisi harga, rata-rata, dan persentase diskon.",
        accent: "#818CF8",
      },
      {
        step: 3,
        name: "string",
        tag: "Teks UTF-8",
        example: "`SELECT * FROM users`",
        desc: "Immutable. Pakai backtick (`...`) untuk raw string multi-baris tanpa escape backslash.",
        accent: "#34D399",
      },
      {
        step: 4,
        name: "bool",
        tag: "Logika Murni",
        example: "true / false (strict!)",
        desc: "Tidak ada truthy/falsy seperti PHP — if wajib menerima ekspresi boolean eksplisit.",
        accent: "#FBBF24",
      },
    ];

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {types.map((t) => {
            const isActive = activeStepIdx === t.step;
            return (
              <GlassCard
                key={t.name}
                palette={palette}
                active={isActive}
                style={{
                  borderColor: isActive ? t.accent : withAlpha(t.accent, 0.3),
                  padding: "18px 22px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 22,
                      fontWeight: 800,
                      color: t.accent,
                    }}
                  >
                    {t.name}
                  </span>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#E2E8F0",
                      padding: "3px 10px",
                      borderRadius: 999,
                      background: withAlpha(t.accent, 0.2),
                    }}
                  >
                    {t.tag}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 15,
                    color: "#86EFAC",
                    background: "rgba(5, 14, 24, 0.72)",
                    padding: "7px 12px",
                    borderRadius: 10,
                    marginBottom: 8,
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {t.example}
                </div>
                <div style={{ fontSize: 15, color: "#CBD5E1", lineHeight: 1.4 }}>{t.desc}</div>
              </GlassCard>
            );
          })}
        </div>

        <ZedLiveIdePanel
          title="cek_bool.go"
          subtitle="Strict Boolean Check (No Truthy/Falsy)"
          language="go"
          code={GO_BOOL_CHECK_CODE}
          palette={palette}
          typingProgress01={activeStepIdx >= 4 ? Math.max(0.08, s3BoolProgress) : 1}
          highlightLines={activeStepIdx === 4 ? [5, 6] : []}
          fontSize={20}
          statusLabel="Anti-Bug PHP → Go"
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 4: CONTROL FLOW (if, switch, for)
  // ---------------------------------------------------------------------------
  if (scene.variant === "control-flow") {
    const cfLines = GO_CONTROL_FLOW_CODE.split("\n");
    const block1End = cfLines.slice(0, 8).join("\n").length;
    const block2End = cfLines.slice(0, 19).join("\n").length;
    const totalLen = GO_CONTROL_FLOW_CODE.length;

    let progress = 1;
    let hlLines: number[] = [];
    let scrollTo = 0;

    if (activeStepIdx === 0) {
      progress = 1;
      hlLines = [];
      scrollTo = 0;
    } else if (activeStepIdx === 1) {
      progress = Math.max(0.02, (block1End / totalLen) * Math.max(0.08, s4Step1Progress));
      hlLines = [2, 3, 4, 5, 6, 7];
      scrollTo = 0;
    } else if (activeStepIdx === 2) {
      const base = block1End / totalLen;
      progress = base + ((block2End - block1End) / totalLen) * Math.max(0.05, s4Step2Progress);
      hlLines = [11, 12, 13, 14, 15, 16, 17, 18];
      scrollTo = 5;
    } else {
      const base = block2End / totalLen;
      progress = base + ((totalLen - block2End) / totalLen) * Math.max(0.05, s4Step3Progress);
      hlLines = [22, 25, 29];
      scrollTo = 11;
    }

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%", justifyContent: "center" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {[
            { label: "if / else", note: "Short statement nilai := 85", active: activeStepIdx === 1 },
            { label: "switch", note: "Auto-break & multi-case", active: activeStepIdx === 2 },
            { label: "for (tunggal)", note: "Klasik, range 3 & gaya while", active: activeStepIdx === 3 },
          ].map((c) => (
            <GlassCard key={c.label} palette={palette} active={c.active} style={{ padding: "10px 16px" }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 16, fontWeight: 800, color: c.active ? palette.accent : "#FFFFFF" }}>
                {c.label}
              </div>
              <div style={{ fontSize: 13.5, color: "#94A3B8" }}>{c.note}</div>
            </GlassCard>
          ))}
        </div>

        <ZedLiveIdePanel
          title="control_flow.go"
          subtitle="Tanpa () kondisi • Wajib {}"
          language="go"
          showExplorer
          activeFile="main.go"
          code={GO_CONTROL_FLOW_CODE}
          palette={palette}
          typingProgress01={progress}
          highlightLines={hlLines}
          scrollToLine={scrollTo}
          showInlayHints
          fontSize={19}
          lineHeight={1.48}
          bodyMaxHeight={535}
          statusLabel="Go 1.22+ range int"
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 5: FUNCTION MULTIPLE RETURN, ERROR HANDLING & DEFER
  // ---------------------------------------------------------------------------
  if (scene.variant === "functions-error-defer") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <ZedLiveIdePanel
          title="fungsi_bagi.go"
          subtitle="Multiple Return Value: (float64, error)"
          language="go"
          code={GO_BAGI_CODE}
          palette={palette}
          typingProgress01={activeStepIdx >= 1 ? Math.max(0.08, s5BagiProgress) : 1}
          highlightLines={activeStepIdx === 1 ? [1, 3, 5] : []}
          fontSize={18}
          compact
          statusLabel="func bagi()"
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <ZedLiveIdePanel
            title="PHP: try / catch"
            subtitle="Exception melompat stack"
            language="php"
            chrome="php"
            code={PHP_TRY_CATCH_CODE}
            palette={palette}
            fontSize={16.5}
            compact
            statusLabel="Lama"
          />
          <ZedLiveIdePanel
            title="Go: if err != nil"
            subtitle="Error eksplisit & aman"
            language="go"
            chrome="zed"
            code={GO_ERR_CHECK_CODE}
            palette={palette}
            highlightLines={activeStepIdx === 2 ? [2, 3, 4] : []}
            fontSize={16.5}
            compact
            statusLabel="Idiomatik Go ✓"
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: 16, alignItems: "stretch" }}>
          <ZedLiveIdePanel
            title="defer_demo.go"
            subtitle="Ditunda hingga fungsi selesai"
            language="go"
            code={GO_DEFER_CODE}
            palette={palette}
            typingProgress01={activeStepIdx >= 3 ? Math.max(0.08, s5DeferProgress) : 1}
            highlightLines={activeStepIdx === 3 ? [3] : []}
            fontSize={17}
            compact
            statusLabel="LIFO Cleanup"
          />

          <GlassCard
            palette={palette}
            active={activeStepIdx === 3}
            style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 10, padding: "14px 18px" }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 800, color: palette.accent, letterSpacing: "0.08em" }}>
              URUTAN EKSEKUSI SEBENARNYA
            </div>
            {[
              { no: "1", text: "Buka koneksi", color: "#38BDF8" },
              { no: "2", text: "Proses query data", color: "#34D399" },
              { no: "3", text: "Tutup koneksi (defer)", color: "#FBBF24" },
            ].map((o) => (
              <div
                key={o.no}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "7px 12px",
                  borderRadius: 10,
                  background: "rgba(5, 14, 24, 0.72)",
                  border: `1px solid ${withAlpha(o.color, 0.45)}`,
                }}
              >
                <span
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: o.color,
                    color: "#06131C",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 13,
                    fontWeight: 900,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {o.no}
                </span>
                <span style={{ fontSize: 15, fontWeight: 700, color: "#F8FAFC" }}>{o.text}</span>
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 6: PRAKTIKUM 02 — BAGIAN 1 (INIT & hitungDiskon)
  // ---------------------------------------------------------------------------
  if (scene.variant === "praktikum-part1") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <ZedLiveIdePanel
          title="Windows PowerShell"
          subtitle="Langkah A — Buat folder & inisialisasi go.mod"
          language="powershell"
          chrome="powershell"
          code={M2_INIT_PS}
          palette={palette}
          typingProgress01={activeStepIdx >= 1 ? Math.max(0.08, s6PsProgress) : 1}
          fontSize={17.5}
          compact
          statusLabel="PowerShell"
        />

        <ZedLiveIdePanel
          title="main.go"
          subtitle="02-latihan-mandiri/latihan-02-dasar"
          language="go"
          showExplorer
          activeFile="main.go"
          code={M2_PRAKTIKUM_PART1_CODE}
          palette={palette}
          typingProgress01={activeStepIdx >= 2 ? Math.max(0.06, s6CodeProgress) : 1}
          highlightLines={
            activeStepIdx === 2
              ? [1, 3, 4, 5, 6]
              : activeStepIdx === 3
                ? [9, 10, 11, 13, 14, 17, 18]
                : []
          }
          showInlayHints
          fontSize={18.5}
          lineHeight={1.52}
          statusLabel="Langkah B • Live Coding"
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 7: PRAKTIKUM 02 — BAGIAN 2 (main() + TERMINAL OUTPUT)
  // ---------------------------------------------------------------------------
  if (scene.variant === "praktikum-part2") {
    const outLines = M2_TERMINAL_OUTPUT.split("\n");
    const visibleOutCount =
      activeStepIdx < 4
        ? 1
        : Math.max(1, Math.ceil(outLines.length * s7TerminalProgress));
    const shownOutput = outLines.slice(0, visibleOutCount).join("\n");

    let mainHighlight: number[] = [];
    let scrollTo = 0;
    if (activeStepIdx === 1) {
      mainHighlight = [22, 23, 24, 25, 26, 27, 28];
      scrollTo = 0;
    } else if (activeStepIdx === 2) {
      mainHighlight = [30, 31, 32, 33, 34, 35, 36];
      scrollTo = 6;
    } else if (activeStepIdx === 3) {
      mainHighlight = [38, 39, 40, 41, 42, 44, 45, 46, 47];
      scrollTo = 11;
    }

    return (
      <div style={{ display: "grid", gridTemplateColumns: "1.22fr 0.92fr", gap: 16, height: "100%", alignItems: "stretch", padding: "6px 0" }}>
        <ZedLiveIdePanel
          title="main.go — func main()"
          subtitle="Skenario 1, 2, 3 & range 5"
          language="go"
          code={M2_PRAKTIKUM_PART2_CODE}
          palette={palette}
          startLineNumber={19}
          typingProgress01={activeStepIdx >= 1 ? Math.max(0.06, s7CodeProgress) : 0.12}
          highlightLines={mainHighlight}
          scrollToLine={scrollTo}
          showInlayHints
          fontSize={14.5}
          lineHeight={1.42}
          bodyMaxHeight={640}
          statusLabel="3 Skenario Uji"
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 14, justifyContent: "flex-start", minHeight: 0 }}>
          <ZedLiveIdePanel
            title="PowerShell — go run ."
            subtitle="Output Riil Modul 02"
            language="output"
            chrome="powershell"
            code={shownOutput}
            palette={palette}
            fontSize={14.5}
            lineHeight={1.48}
            bodyMaxHeight={360}
            compact
            statusLabel={activeStepIdx >= 4 ? "EXIT 0 ✓" : "Menunggu"}
          />

          <GlassCard palette={palette} active={activeStepIdx >= 4} style={{ padding: "12px 16px" }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 800, color: "#34D399", marginBottom: 5 }}>
              CHECKPOINT MODUL 02
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 13.5, color: "#E2E8F0" }}>
              <div>• Normal 20%: <strong style={{ color: "#86EFAC" }}>Rp80000</strong></div>
              <div>• Literal <code style={{ color: "#7DD3FC" }}>0%%</code>: <strong style={{ color: "#86EFAC" }}>Rp50000</strong></div>
              <div>• Blank <code style={{ color: "#7DD3FC" }}>_, err =</code>: tangkap error 150%</div>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 8: TUGAS MANDIRI & PENUTUP (MODUL 03 TEASER)
  // ---------------------------------------------------------------------------
  const tasks = [
    { no: "1", title: "Cocokkan Output 100%", desc: "Jalankan go run . di lokal dan pastikan identik dengan PDF.", done: activeStepIdx >= 1 },
    { no: "2", title: "Skenario 4: Harga Negatif", desc: "Panggil hitungDiskon(-10000, 10) & tangani error negatif.", done: activeStepIdx >= 2 },
    { no: "3", title: "Eksperimen defer Baris 1", desc: "Taruh defer di awal main() & buktikan dicetak terakhir.", done: activeStepIdx >= 3 },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {tasks.map((task) => (
          <GlassCard key={task.no} palette={palette} active={task.done} style={{ padding: "16px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12.5,
                  fontWeight: 800,
                  color: palette.accent,
                }}
              >
                TUGAS {task.no} / 3
              </span>
              <CheckCircle2 size={20} color={task.done ? "#34D399" : "#475569"} />
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF", marginBottom: 5 }}>
              {task.title}
            </div>
            <div style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 1.4 }}>{task.desc}</div>
          </GlassCard>
        ))}
      </div>

      <ZedLiveIdePanel
        title="ekstra_tugas_mandiri.go"
        subtitle="Snippet Eksperimen Skenario 4 & defer"
        language="go"
        code={M2_TUGAS_EXTRA_CODE}
        palette={palette}
        typingProgress01={activeStepIdx >= 2 ? Math.max(0.08, s8ExtraProgress) : 1}
        highlightLines={activeStepIdx === 2 ? [2, 3, 4] : activeStepIdx === 3 ? [8] : []}
        fontSize={19}
        statusLabel="Tantangan Lokal"
      />

      <GlassCard
        palette={palette}
        active={activeStepIdx >= 4}
        style={{
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 800, color: palette.accent, letterSpacing: "0.08em", marginBottom: 3 }}>
            BERIKUTNYA • MODUL 03
          </div>
          <div style={{ fontSize: 22, fontWeight: 900, color: "#FFFFFF" }}>
            Dari OOP PHP ke Cara Go <span style={{ color: "#94A3B8", fontWeight: 600, fontSize: 17 }}>(Struct, Method & Interface)</span>
          </div>
        </div>
        <div
          style={{
            padding: "10px 20px",
            borderRadius: 999,
            background: palette.accent,
            color: "#1C1404",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 15,
            fontWeight: 900,
            flexShrink: 0,
          }}
        >
          Like & Subscribe Novinaldi →
        </div>
      </GlassCard>
    </div>
  );
};
