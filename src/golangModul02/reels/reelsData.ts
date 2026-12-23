import { M2PhaseId } from "../constants/modul02Config";

export type M2ReelsVariant =
  | "hook-intro"
  | "php-vs-go-vars"
  | "single-for-loop"
  | "error-no-trycatch"
  | "closing-cta";

export interface M2ReelsSceneDef {
  id: number;
  phase: M2PhaseId;
  badge: string;
  title: string;
  highlightKeywords: string[];
  variant: M2ReelsVariant;
  layoutMode: "hero" | "focus";
  threeShape: "go-cube" | "blocks" | "flow" | "shield" | "trophy";
  transitionKind: "cube" | "flip" | "slide" | "fade";
  typingActive?: boolean;
  rackZoom: number;
  rackStrength: number;
}

export const M2_REELS_SCENES: M2ReelsSceneDef[] = [
  {
    id: 1,
    phase: "intro",
    badge: "GO MODUL 02 • PHP → GO",
    title: "Fundamental Bahasa Go\nuntuk Developer PHP",
    highlightKeywords: ["Novinaldi", "Modul", "02", "fondasi", "Go"],
    variant: "hook-intro",
    layoutMode: "hero",
    threeShape: "go-cube",
    transitionKind: "cube",
    rackZoom: 1.0,
    rackStrength: 0,
  },
  {
    id: 2,
    phase: "variables",
    badge: "01 • VARIABEL & SINTAKS",
    title: "Tanpa Simbol $\n& Tanpa Titik Koma (;)",
    highlightKeywords: ["PHP", "Go", "dolar", "titik", "koma", "variabel"],
    variant: "php-vs-go-vars",
    layoutMode: "focus",
    threeShape: "blocks",
    transitionKind: "flip",
    typingActive: true,
    rackZoom: 1.05,
    rackStrength: 0.7,
  },
  {
    id: 3,
    phase: "control",
    badge: "02 • CONTROL FLOW",
    title: "Tidak Ada while / foreach\nCukup 1 Keyword: for",
    highlightKeywords: ["while", "foreach", "satu", "keyword", "for"],
    variant: "single-for-loop",
    layoutMode: "focus",
    threeShape: "flow",
    transitionKind: "slide",
    typingActive: true,
    rackZoom: 1.06,
    rackStrength: 0.75,
  },
  {
    id: 4,
    phase: "errors",
    badge: "03 • ERROR HANDLING",
    title: "Tanpa try-catch!\nPakai if err != nil",
    highlightKeywords: ["PHP", "try-catch-finally", "exception", "error", "if", "err", "nil"],
    variant: "error-no-trycatch",
    layoutMode: "focus",
    threeShape: "shield",
    transitionKind: "flip",
    rackZoom: 1.03,
    rackStrength: 0.5,
  },
  {
    id: 5,
    phase: "closing",
    badge: "LANJUT KE MODUL 03",
    title: "Dari OOP PHP\nke Cara Go!",
    highlightKeywords: ["Novinaldi", "Modul", "03", "OOP", "PHP", "Go"],
    variant: "closing-cta",
    layoutMode: "hero",
    threeShape: "trophy",
    transitionKind: "fade",
    rackZoom: 1.0,
    rackStrength: 0,
  },
];

export const M2_REELS_PHP_VARS = `<?php
$nama = "Novinaldi";
$umur = 28;
$aktif = true;`;

export const M2_REELS_GO_VARS = `nama := "Novinaldi"
var umur int = 28
aktif := true`;

export const M2_REELS_FOR_LOOP = `// 1. Klasik
for i := 0; i < 3; i++ {
    fmt.Println(i)
}

// 2. Modern Go 1.22+
for i := range 3 {
    fmt.Println(i)
}

// 3. Gaya while
counter := 0
for counter < 3 {
    counter++
}`;

export const M2_REELS_PHP_ERR = `try {
    $hasil = bagi(10, 0);
} catch (\\Exception $e) {
    echo $e->getMessage();
}`;

export const M2_REELS_GO_ERR = `hasil, err := bagi(10, 0)
if err != nil {
    fmt.Println("Error:", err)
    return
}
fmt.Println("Hasil:", hasil)`;
