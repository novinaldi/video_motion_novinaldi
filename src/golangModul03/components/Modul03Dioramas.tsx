import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { M3PhasePalette, withAlpha } from "../constants/modul03Config";
import {
  M3_GO_EMBEDDING_CODE,
  M3_GO_NEW_EXPR_CODE,
  M3_GO_PAYMENT_INTERFACE,
  M3_GO_POINTER_CODE,
  M3_GO_USER_STRUCT,
  M3_INIT_PS,
  M3_PHP8_FULL_CONVERSION,
  M3_PHP_USER_CLASS,
  M3_PRAKTIKUM_PART1,
  M3_PRAKTIKUM_PART2,
  M3_TERMINAL_OUTPUT,
  M3_TUGAS_EXTRA_CODE,
  M3SceneDef,
} from "../constants/modul03LessonsData";
import { getM3StepFrameRange } from "../utils/modul03Audio";
import { ZedIdeModul03Panel } from "./ZedIdeModul03Panel";

interface Modul03DioramaProps {
  scene: M3SceneDef;
  palette: M3PhasePalette;
  activeStepIdx: number;
  baseDurationInFrames: number;
}

function useStepTyping(
  scene: M3SceneDef,
  targetIdx: number,
  activeStepIdx: number,
  baseDurationInFrames: number,
): number {
  const frame = useCurrentFrame();
  if (targetIdx < 0 || targetIdx >= scene.steps.length) return 0;
  if (activeStepIdx < targetIdx) return 0;
  if (activeStepIdx > targetIdx) return 1;
  const { startFrame, endFrame } = getM3StepFrameRange(
    scene.id,
    targetIdx,
    scene.steps.length,
    baseDurationInFrames,
  );
  const inStart = startFrame + 10;
  const inEnd = Math.max(inStart + 1, startFrame + Math.max(24, (endFrame - startFrame) * 0.72));
  return interpolate(frame, [inStart, inEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

function useRangeTyping(
  scene: M3SceneDef,
  fromIdx: number,
  toIdx: number,
  activeStepIdx: number,
  baseDurationInFrames: number,
): number {
  const frame = useCurrentFrame();
  if (fromIdx < 0 || fromIdx >= scene.steps.length) return 0;
  const safeToIdx = Math.max(fromIdx, Math.min(scene.steps.length - 1, toIdx));
  if (activeStepIdx < fromIdx) return 0;
  if (activeStepIdx > safeToIdx) return 1;
  const s = getM3StepFrameRange(scene.id, fromIdx, scene.steps.length, baseDurationInFrames);
  const e = getM3StepFrameRange(scene.id, safeToIdx, scene.steps.length, baseDurationInFrames);
  const inStart = s.startFrame + 8;
  const inEnd = Math.max(inStart + 1, e.endFrame - 18);
  return interpolate(frame, [inStart, inEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

const GlassBox: React.FC<{
  children: React.ReactNode;
  palette: M3PhasePalette;
  active?: boolean;
  style?: React.CSSProperties;
}> = ({ children, palette, active = false, style }) => (
  <div
    style={{
      borderRadius: 18,
      background: active
        ? `linear-gradient(155deg, ${withAlpha(palette.accent, 0.22)} 0%, rgba(10, 22, 36, 0.90) 100%)`
        : "rgba(9, 20, 34, 0.82)",
      backdropFilter: "blur(14px)",
      WebkitBackdropFilter: "blur(14px)",
      border: `1.6px solid ${active ? palette.accent : withAlpha(palette.accent, 0.28)}`,
      boxShadow: active
        ? `0 14px 32px rgba(0,0,0,0.46), 0 0 18px ${withAlpha(palette.accent, 0.2)}`
        : "0 10px 24px rgba(0,0,0,0.38)",
      padding: "14px 18px",
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Modul03Diorama: React.FC<Modul03DioramaProps> = ({
  scene,
  palette,
  activeStepIdx,
  baseDurationInFrames,
}) => {
  // Unconditional hook calls (Rules of Hooks safe)
  const s2GoProgress = useRangeTyping(scene, 2, 4, activeStepIdx, baseDurationInFrames);
  const s3PtrProgress = useStepTyping(scene, 4, activeStepIdx, baseDurationInFrames);
  const s3NewProgress = useStepTyping(scene, 5, activeStepIdx, baseDurationInFrames);
  const s4EmbedProgress = useRangeTyping(scene, 2, 3, activeStepIdx, baseDurationInFrames);
  const s5IfaceProgress = useRangeTyping(scene, 2, 4, activeStepIdx, baseDurationInFrames);
  const s6PsProgress = useStepTyping(scene, 1, activeStepIdx, baseDurationInFrames);
  const s6CodeProgress = useRangeTyping(scene, 2, 4, activeStepIdx, baseDurationInFrames);
  const s7CodeProgress = useRangeTyping(scene, 1, 3, activeStepIdx, baseDurationInFrames);
  const s7OutProgress = useStepTyping(scene, 4, activeStepIdx, baseDurationInFrames);
  const s9ExtraProgress = useRangeTyping(scene, 2, 3, activeStepIdx, baseDurationInFrames);

  // ---------------------------------------------------------------------------
  // SCENE 1: INTRO & PETA KONSEP OOP PHP vs GO
  // ---------------------------------------------------------------------------
  if (scene.variant === "intro-roadmap") {
    const rows = [
      ["class User { ... }", "type User struct { ... }", "Struct menyimpan data (field/properti)."],
      ["Method di dalam class", "Method dengan Receiver", "Fungsi ditempelkan ke sebuah struct."],
      ["__construct()", "Fungsi NewUser(...)", "Konvensi fungsi pembuat (constructor)."],
      ["public vs private", "Huruf Kapital vs Kecil", "Nama = Exported/Public • nama = Private."],
      ["extends BaseModel", "Struct Embedding", "Menyematkan struct lain (Composition)."],
      ["implements Interface", "Implicit interface", "Tanpa implements; cukup method cocok!"],
    ];

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <GlassBox palette={palette} active={activeStepIdx <= 2} style={{ padding: "16px 22px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div style={{ fontSize: 19, fontWeight: 700, color: "#E2E8F0" }}>
              Go <span style={{ color: "#FB7185" }}>tidak punya</span>{" "}
              <code style={{ color: "#FDE047" }}>class, extends, implements, public, private</code> —{" "}
              ganti dengan <span style={{ color: palette.accent, fontWeight: 900 }}>Composition over Inheritance</span>!
            </div>
          </div>
        </GlassBox>

        <GlassBox palette={palette} active={activeStepIdx === 3} style={{ padding: "14px 18px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.05fr 1.1fr 1.35fr",
              gap: 12,
              padding: "10px 14px",
              borderRadius: 10,
              background: withAlpha(palette.accent, 0.16),
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13.5,
              fontWeight: 800,
              color: palette.accent,
              marginBottom: 8,
            }}
          >
            <div>KONSEP PHP / LARAVEL</div>
            <div>PADANAN DI GO</div>
            <div>PENJELASAN SINGKAT</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {rows.map(([php, go, desc], idx) => (
              <div
                key={idx}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.05fr 1.1fr 1.35fr",
                  gap: 12,
                  alignItems: "center",
                  padding: "12px 14px",
                  borderRadius: 12,
                  background: "rgba(6, 15, 28, 0.72)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 16, color: "#F9A8D4", fontWeight: 700 }}>
                  {php}
                </span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 16, color: "#67E8F9", fontWeight: 800 }}>
                  {go}
                </span>
                <span style={{ fontSize: 15.5, color: "#CBD5E1" }}>{desc}</span>
              </div>
            ))}
          </div>
        </GlassBox>

        <GlassBox palette={palette} active={activeStepIdx >= 4} style={{ padding: "14px 22px", display: "flex", alignItems: "center", gap: 12 }}>
          <CheckCircle2 size={24} color="#34D399" />
          <span style={{ fontSize: 17.5, color: "#F8FAFC", fontWeight: 700 }}>
            Semua konsep langsung dipraktikkan di <span style={{ color: palette.accent }}>Praktikum 03: Sistem Order (latihan-oop-go)</span>!
          </span>
        </GlassBox>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 2: STRUCT, CONSTRUCTOR & METHOD
  // ---------------------------------------------------------------------------
  if (scene.variant === "struct-method") {
    let hlGo: number[] = [];
    if (activeStepIdx === 2) hlGo = [1, 2, 3, 4];
    else if (activeStepIdx === 3) hlGo = [6, 7, 8];
    else if (activeStepIdx === 4) hlGo = [10, 11, 12];

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.08fr", gap: 18 }}>
          <ZedIdeModul03Panel
            title="User.php"
            subtitle="OOP PHP Class (Lama)"
            language="php"
            chrome="php"
            code={M3_PHP_USER_CLASS}
            palette={palette}
            highlightLines={activeStepIdx === 1 ? [1, 2, 3, 5, 10] : []}
            fontSize={19}
            lineHeight={1.52}
            statusLabel="PHP 8.x"
          />
          <ZedIdeModul03Panel
            title="user.go"
            subtitle="Struct + NewUser + Method"
            language="go"
            chrome="zed"
            code={M3_GO_USER_STRUCT}
            palette={palette}
            typingProgress01={activeStepIdx >= 2 ? Math.max(0.08, s2GoProgress) : 0.14}
            highlightLines={hlGo}
            fontSize={19}
            lineHeight={1.52}
            statusLabel="Go 1.27"
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {[
            { label: "Name (Kapital)", val: "Exported / Public", desc: "Dapat diakses dari package lain (JSON/ORM)", color: "#34D399" },
            { label: "email (kecil)", val: "Unexported / Private", desc: "Hanya bisa diakses dalam 1 package yang sama", color: "#FB7185" },
            { label: "NewUser(...) *User", val: "Constructor Convention", desc: "Pengganti __construct() dengan return pointer &User{}", color: "#FBBF24" },
          ].map((item) => (
            <GlassBox key={item.label} palette={palette} style={{ borderColor: withAlpha(item.color, 0.45), padding: "14px 18px" }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 17, fontWeight: 800, color: item.color, marginBottom: 4 }}>
                {item.label}
              </div>
              <div style={{ fontSize: 15.5, fontWeight: 700, color: "#FFFFFF", marginBottom: 2 }}>{item.val}</div>
              <div style={{ fontSize: 14, color: "#94A3B8" }}>{item.desc}</div>
            </GlassBox>
          ))}
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 3: POINTER (& & *), RECEIVER & GO 1.26+ new(expr)
  // ---------------------------------------------------------------------------
  if (scene.variant === "pointer-new") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          {[
            { sym: "&x", title: "Address-of", desc: "Mengambil alamat memori dari variabel x.", color: "#FB7185" },
            { sym: "*p", title: "Dereference", desc: "Mengakses / mengubah nilai asli di pointer p.", color: "#34D399" },
            { sym: "(u User)", title: "Value Receiver", desc: "Hanya membaca salinan (data asli aman).", color: "#38BDF8" },
            { sym: "(u *User)", title: "Pointer Receiver", desc: "Mengubah data asli & hemat memori.", color: "#FBBF24" },
          ].map((c, idx) => (
            <GlassBox
              key={c.sym}
              palette={palette}
              active={(activeStepIdx === 2 && idx < 2) || (activeStepIdx === 3 && idx >= 2)}
              style={{ borderColor: withAlpha(c.color, 0.45), padding: "14px 16px" }}
            >
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 28, fontWeight: 900, color: c.color, marginBottom: 4 }}>
                {c.sym}
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#FFFFFF", marginBottom: 3 }}>{c.title}</div>
              <div style={{ fontSize: 13.5, color: "#CBD5E1", lineHeight: 1.38 }}>{c.desc}</div>
            </GlassBox>
          ))}
        </div>

        <ZedIdeModul03Panel
          title="pointer_receiver.go"
          subtitle="WAJIB pakai * jika method mengubah field struct"
          language="go"
          code={M3_GO_POINTER_CODE}
          palette={palette}
          typingProgress01={activeStepIdx >= 4 ? Math.max(0.08, s3PtrProgress) : 1}
          highlightLines={activeStepIdx === 4 ? [2, 3, 8, 9] : []}
          fontSize={21}
          lineHeight={1.55}
          statusLabel="Pass by Value vs Pointer"
        />

        <GlassBox
          palette={palette}
          active={activeStepIdx >= 5}
          style={{
            padding: "14px 20px",
            display: "grid",
            gridTemplateColumns: "0.95fr 1.25fr",
            gap: 18,
            alignItems: "center",
            borderColor: activeStepIdx >= 5 ? "#FBBF24" : withAlpha("#FBBF24", 0.35),
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Sparkles size={26} color="#FBBF24" />
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 800, color: "#FBBF24" }}>
                FITUR BARU GO 1.26+
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF" }}>
                <code>new(expr)</code> untuk Pointer Cepat
              </div>
              <div style={{ fontSize: 13.5, color: "#CBD5E1" }}>
                Praktis untuk field JSON / ORM yang opsional atau nullable.
              </div>
            </div>
          </div>
          <ZedIdeModul03Panel
            title="go_126_new.go"
            language="go"
            code={M3_GO_NEW_EXPR_CODE}
            palette={palette}
            typingProgress01={activeStepIdx >= 5 ? Math.max(0.1, s3NewProgress) : 1}
            fontSize={19}
            compact
            hideCaret
          />
        </GlassBox>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 4: COMPOSITION (STRUCT EMBEDDING)
  // ---------------------------------------------------------------------------
  if (scene.variant === "composition-embedding") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "0.86fr 1.28fr", gap: 18, alignItems: "stretch" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
          <GlassBox palette={palette} active={activeStepIdx === 1} style={{ padding: "18px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <Layers size={22} color={palette.accent} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 800, color: palette.accent }}>
                LARAVEL → GORAVEL
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ padding: "12px 14px", borderRadius: 12, background: "rgba(124, 58, 237, 0.22)", border: "1px solid rgba(167, 139, 250, 0.45)" }}>
                <div style={{ fontSize: 12.5, color: "#C4B5FD", fontWeight: 700, marginBottom: 4 }}>LARAVEL (Inheritance)</div>
                <code style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, color: "#F8FAFC" }}>class Product extends Model</code>
              </div>
              <div style={{ textAlign: "center", color: palette.accent, fontWeight: 900, fontSize: 20 }}>↓</div>
              <div style={{ padding: "12px 14px", borderRadius: 12, background: withAlpha(palette.accent, 0.16), border: `1px solid ${palette.accent}` }}>
                <div style={{ fontSize: 12.5, color: palette.accent, fontWeight: 700, marginBottom: 4 }}>GORAVEL (Embedding)</div>
                <code style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, color: "#FFFFFF" }}>type Product struct {"{ orm.Model }"}</code>
              </div>
            </div>
          </GlassBox>

          <GlassBox palette={palette} active={activeStepIdx >= 4} style={{ padding: "16px 20px" }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 800, color: "#34D399", marginBottom: 8 }}>
              DIAGRAM PROMOSI FIELD
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ padding: "10px 14px", borderRadius: 12, background: "rgba(56, 189, 248, 0.16)", border: "1.5px solid #38BDF8" }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14.5, fontWeight: 800, color: "#7DD3FC" }}>BaseModel</div>
                <div style={{ fontSize: 13.5, color: "#E2E8F0" }}>ID uint • CreatedAt string</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, color: "#86EFAC", fontWeight: 700 }}>
                <ArrowRight size={18} />
                <span>Langsung akses <code>p.ID</code> (bukan p.BaseModel.ID)!</span>
              </div>
            </div>
          </GlassBox>
        </div>

        <ZedIdeModul03Panel
          title="embedding_product.go"
          subtitle="Composition + Struct Tag `json:...`"
          language="go"
          code={M3_GO_EMBEDDING_CODE}
          palette={palette}
          typingProgress01={activeStepIdx >= 2 ? Math.max(0.08, s4EmbedProgress) : 1}
          highlightLines={
            activeStepIdx === 2
              ? [6, 7]
              : activeStepIdx === 3
                ? [8, 9]
                : activeStepIdx === 4
                  ? [18]
                  : []
          }
          fontSize={20}
          lineHeight={1.52}
          statusLabel="Composition"
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 5: IMPLICIT INTERFACE
  // ---------------------------------------------------------------------------
  if (scene.variant === "implicit-interface") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {[
            { label: "Kontrak Interface", code: "PaymentGateway", note: "Method: Bayar(int) string", color: "#FB7185" },
            { label: "Implementasi 1 & 2", code: "Midtrans / Xendit", note: "Tanpa menulis implements!", color: "#38BDF8" },
            { label: "Dependency Injection", code: "ProsesCheckout(pg, total)", note: "Mirip Service Container Laravel", color: "#34D399" },
          ].map((c, idx) => (
            <GlassBox key={c.label} palette={palette} active={activeStepIdx === idx + 2} style={{ borderColor: withAlpha(c.color, 0.45), padding: "12px 16px" }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: c.color, fontFamily: "'JetBrains Mono', monospace" }}>{c.label}</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, fontWeight: 800, color: "#FFFFFF" }}>{c.code}</div>
              <div style={{ fontSize: 13.5, color: "#94A3B8" }}>{c.note}</div>
            </GlassBox>
          ))}
        </div>

        <ZedIdeModul03Panel
          title="payment_interface.go"
          subtitle="Polimorfisme Otomatis Tanpa Keyword implements"
          language="go"
          showExplorer
          code={M3_GO_PAYMENT_INTERFACE}
          palette={palette}
          typingProgress01={activeStepIdx >= 2 ? Math.max(0.08, s5IfaceProgress) : 1}
          highlightLines={
            activeStepIdx === 2
              ? [2, 3, 4]
              : activeStepIdx === 3
                ? [7, 8, 9, 13, 14, 15]
                : activeStepIdx === 4
                  ? [19, 20, 21]
                  : []
          }
          fontSize={19}
          lineHeight={1.48}
          bodyMaxHeight={530}
          statusLabel="Implicit Interface"
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 6: PRAKTIKUM 03 PART 1
  // ---------------------------------------------------------------------------
  if (scene.variant === "praktikum-part1") {
    let hl: number[] = [];
    let scrollTo = 0;
    if (activeStepIdx === 2) {
      hl = [6, 7, 8, 11, 12, 13, 14, 15, 16];
      scrollTo = 0;
    } else if (activeStepIdx === 3) {
      hl = [19, 20, 21, 22, 23, 24, 25, 26];
      scrollTo = 9;
    } else if (activeStepIdx === 4) {
      hl = [29, 30, 31];
      scrollTo = 13;
    }

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <ZedIdeModul03Panel
          title="Windows PowerShell"
          subtitle="Langkah A — Buat folder & go mod init latihan-oop-go"
          language="powershell"
          chrome="powershell"
          code={M3_INIT_PS}
          palette={palette}
          typingProgress01={activeStepIdx >= 1 ? Math.max(0.08, s6PsProgress) : 1}
          fontSize={17.5}
          compact
          statusLabel="PowerShell"
        />

        <ZedIdeModul03Panel
          title="main.go — Bagian 1"
          subtitle="02-latihan-mandiri/latihan-03-struct-interface"
          language="go"
          showExplorer
          code={M3_PRAKTIKUM_PART1}
          palette={palette}
          typingProgress01={activeStepIdx >= 2 ? Math.max(0.06, s6CodeProgress) : 1}
          highlightLines={hl}
          scrollToLine={scrollTo}
          fontSize={18}
          lineHeight={1.45}
          bodyMaxHeight={530}
          statusLabel="Langkah B • Live Coding"
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 7: PRAKTIKUM 03 PART 2 (main.go + PowerShell output)
  // ---------------------------------------------------------------------------
  if (scene.variant === "praktikum-part2") {
    const outLines = M3_TERMINAL_OUTPUT.split("\n");
    const visOut = activeStepIdx < 4 ? 1 : Math.max(1, Math.ceil(outLines.length * s7OutProgress));
    const shownOut = outLines.slice(0, visOut).join("\n");

    let hl: number[] = [];
    let scrollTo = 0;
    if (activeStepIdx === 1) {
      hl = [33, 34, 35, 37, 38, 39, 40, 42, 43, 44, 45];
      scrollTo = 0;
    } else if (activeStepIdx === 2) {
      hl = [48, 49, 50, 51, 52, 53, 54];
      scrollTo = 10;
    } else if (activeStepIdx === 3) {
      hl = [56, 57, 58, 60, 61, 62];
      scrollTo = 14;
    }

    return (
      <div style={{ display: "grid", gridTemplateColumns: "1.24fr 0.96fr", gap: 16, height: "100%", alignItems: "stretch", padding: "4px 0" }}>
        <ZedIdeModul03Panel
          title="main.go — Bagian 2"
          subtitle="Notifier, SelesaikanOrder & main()"
          language="go"
          code={M3_PRAKTIKUM_PART2}
          palette={palette}
          startLineNumber={32}
          typingProgress01={activeStepIdx >= 1 ? Math.max(0.06, s7CodeProgress) : 0.12}
          highlightLines={hl}
          scrollToLine={scrollTo}
          fontSize={16}
          lineHeight={1.42}
          bodyMaxHeight={640}
          statusLabel="DI + main()"
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 14, justifyContent: "flex-start" }}>
          <ZedIdeModul03Panel
            title="PowerShell — go run ."
            subtitle="Output Terminal yang Diharapkan"
            language="output"
            chrome="powershell"
            code={shownOut}
            palette={palette}
            fontSize={15.5}
            lineHeight={1.55}
            bodyMaxHeight={320}
            compact
            statusLabel={activeStepIdx >= 4 ? "EXIT 0 ✓" : "Menunggu"}
          />

          <GlassBox palette={palette} active={activeStepIdx >= 4} style={{ padding: "14px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <ShieldCheck size={20} color="#34D399" />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 800, color: "#34D399" }}>
                VERIFIKASI OUTPUT 100%
              </span>
            </div>
            <div style={{ fontSize: 14.5, color: "#E2E8F0", display: "flex", flexDirection: "column", gap: 6 }}>
              <div>• Order <strong>#101 (Novinaldi)</strong> → <span style={{ color: "#34D399", fontWeight: 800 }}>PAID</span> via <code>[EMAIL]</code></div>
              <div>• Order <strong>#102 (Budi)</strong> → <span style={{ color: "#34D399", fontWeight: 800 }}>PAID</span> via <code>[WHATSAPP]</code></div>
              <div>• Keduanya memakai fungsi <code>SelesaikanOrder()</code> yang sama!</div>
            </div>
          </GlassBox>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 8: BEDAH ALUR & KONVERSI LENGKAP KE PHP 8+
  // ---------------------------------------------------------------------------
  if (scene.variant === "php-conversion") {
    const flow = [
      { no: "1", title: "NewOrder(...)", desc: "Buat Order di memori (PENDING)" },
      { no: "2", title: "SelesaikanOrder()", desc: "Terima *Order & Notifier" },
      { no: "3", title: "o.TandaiLunas()", desc: "Ubah data asli → PAID" },
      { no: "4", title: "n.Kirim(pesan)", desc: "Eksekusi Email / WhatsApp" },
    ];
    const diffs = [
      "extends BaseEntity → Struct Embedding (tulis BaseEntity di dalam Order).",
      "implements Notifier → Implicit Interface (tanpa keyword implements).",
      "$this->status → Pointer Receiver (o *Order) diakses lewat o.Status.",
      "Referensi otomatis PHP → Wajib pointer eksplisit *Order & &Order{}.",
    ];

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          {flow.map((f) => (
            <GlassBox key={f.no} palette={palette} active={activeStepIdx === 1} style={{ padding: "12px 14px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ width: 22, height: 22, borderRadius: "50%", background: palette.accent, color: "#06151E", fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {f.no}
                </span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14.5, fontWeight: 800, color: "#FFFFFF" }}>
                  {f.title}
                </span>
              </div>
              <div style={{ fontSize: 13, color: "#CBD5E1" }}>{f.desc}</div>
            </GlassBox>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.32fr 0.85fr", gap: 16, alignItems: "stretch" }}>
          <ZedIdeModul03Panel
            title="Latihan03.php"
            subtitle="Konversi Lengkap PHP 8+ (OOP)"
            language="php"
            chrome="php"
            code={M3_PHP8_FULL_CONVERSION}
            palette={palette}
            highlightLines={activeStepIdx === 2 ? [7, 17, 24, 31] : []}
            scrollToLine={activeStepIdx === 2 ? 12 : 0}
            fontSize={13.5}
            lineHeight={1.36}
            bodyMaxHeight={530}
            compact
            statusLabel="PHP 8+ OOP"
          />

          <GlassBox palette={palette} active={activeStepIdx >= 3} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "16px 18px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <Cpu size={20} color="#FBBF24" />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 800, color: "#FBBF24" }}>
                  4 PERBEDAAN KUNCI PHP VS GO
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {diffs.map((d, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "10px 12px",
                      borderRadius: 12,
                      background: "rgba(5, 14, 24, 0.72)",
                      border: `1px solid ${withAlpha(palette.accent, 0.35)}`,
                      fontSize: 14.5,
                      color: "#E2E8F0",
                      lineHeight: 1.4,
                    }}
                  >
                    <strong style={{ color: palette.accent }}>{i + 1}.</strong> {d}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ fontSize: 13, color: "#94A3B8", paddingTop: 10, fontFamily: "'JetBrains Mono', monospace" }}>
              Output PHP === Output Go 100%!
            </div>
          </GlassBox>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCENE 9: TUGAS MANDIRI & PENUTUP MODUL 03
  // ---------------------------------------------------------------------------
  const tasks = [
    { no: "1", title: "Cocokkan Output 100%", desc: "Jalankan go run . dan pastikan Order #101 & #102 sesuai PDF.", done: activeStepIdx >= 1 },
    { no: "2", title: "Eksperimen Hapus * Pointer", desc: "Ubah (o *Order) → (o Order) → Status tetap PENDING! Kembalikan *.", done: activeStepIdx >= 2 },
    { no: "3", title: "Tambah SMSNotifier", desc: "Implementasi ke-3 [SMS] untuk order3 tanpa ubah SelesaikanOrder.", done: activeStepIdx >= 3 },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {tasks.map((t) => (
          <GlassBox key={t.no} palette={palette} active={t.done} style={{ padding: "16px 18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 800, color: palette.accent }}>
                TUGAS {t.no} / 3
              </span>
              <CheckCircle2 size={20} color={t.done ? "#34D399" : "#475569"} />
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF", marginBottom: 5 }}>{t.title}</div>
            <div style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 1.4 }}>{t.desc}</div>
          </GlassBox>
        ))}
      </div>

      <GlassBox palette={palette} style={{ padding: "12px 18px", background: "rgba(38, 28, 10, 0.72)", borderColor: withAlpha("#FBBF24", 0.45), display: "flex", alignItems: "center", gap: 12 }}>
        <AlertTriangle size={22} color="#FBBF24" />
        <span style={{ fontSize: 16, fontWeight: 700, color: "#FEF3C7" }}>
          Catatan Eksperimen Pointer: Tanpa <code>*</code> di <code>TandaiLunas()</code>, yang berubah hanya salinan sementara!
        </span>
      </GlassBox>

      <ZedIdeModul03Panel
        title="ekstra_tugas_modul03.go"
        subtitle="Snippet Eksperimen Pointer & SMSNotifier"
        language="go"
        code={M3_TUGAS_EXTRA_CODE}
        palette={palette}
        typingProgress01={activeStepIdx >= 2 ? Math.max(0.08, s9ExtraProgress) : 1}
        highlightLines={activeStepIdx === 2 ? [2] : activeStepIdx === 3 ? [5, 6, 7, 9, 10] : []}
        fontSize={19}
        lineHeight={1.52}
        statusLabel="Tantangan Lokal"
      />

      <GlassBox palette={palette} active={activeStepIdx >= 4} style={{ padding: "18px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 800, color: palette.accent, letterSpacing: "0.08em", marginBottom: 3 }}>
            FONDASI OOP GO SELESAI ✓
          </div>
          <div style={{ fontSize: 21, fontWeight: 900, color: "#FFFFFF" }}>
            Siap Melangkah ke Goravel &amp; Backend Production!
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
          Like &amp; Subscribe Novinaldi →
        </div>
      </GlassBox>
    </div>
  );
};
