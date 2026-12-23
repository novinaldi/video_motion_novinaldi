import { M2PhaseId } from "./modul02Config";

export type M2VisualVariant =
  | "intro-hero"
  | "vars-zero-values"
  | "data-types"
  | "control-flow"
  | "functions-error-defer"
  | "praktikum-part1"
  | "praktikum-part2"
  | "tugas-closing";

export type M2TransitionKind = "cube" | "flip" | "slide" | "fade";

export type M2RackFocusMode = {
  /** 0 = wide studio view, 1 = deep rack-focus zoom into editor/terminal */
  strength: number;
  /** Optional scale multiplier (1.0 .. 1.32) */
  zoom: number;
  /** Pan target inside center stage in px */
  originX: string;
  originY: string;
};

export interface M2StepDef {
  title: string;
  summary: string;
  chip: string;
  rackFocus: M2RackFocusMode;
  typingActive?: boolean;
}

export interface M2SceneDef {
  id: number;
  phase: M2PhaseId;
  badge: string;
  title: string;
  subtitle: string;
  variant: M2VisualVariant;
  layoutMode: "hero" | "mentor";
  transitionKind: M2TransitionKind;
  threeShape: "go-cube" | "blocks" | "rings" | "flow" | "shield" | "terminal" | "rocket" | "trophy";
  highlightKeywords: string[];
  steps: M2StepDef[];
}

export const M2_SCENES: M2SceneDef[] = [
  {
    id: 1,
    phase: "intro",
    badge: "MODUL 02 • FUNDAMENTAL BAHASA GO",
    title: "Variabel, Tipe Data, Control Flow & Error",
    subtitle: "Blok bangunan inti Go dengan perbandingan langsung terhadap sintaks PHP & Laravel",
    variant: "intro-hero",
    layoutMode: "hero",
    transitionKind: "cube",
    threeShape: "go-cube",
    highlightKeywords: ["Novinaldi", "Go", "PHP", "Laravel", "variabel", "control", "error", "defer", "Praktikum"],
    steps: [
      {
        title: "Review Modul 01",
        summary: "Go 1.27, Zed/VS Code, dan executable pertama sudah berjalan.",
        chip: "Lanjutan",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Pendekatan PHP → Go",
        summary: "Setiap sintaks dibandingkan langsung dengan kebiasaan PHP & Laravel.",
        chip: "Mindset",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "6 Materi & Praktikum Nyata",
        summary: "Variabel, Tipe Data, if/switch/for, Function, Error/defer & Diskon CLI.",
        chip: "Roadmap",
        rackFocus: { strength: 0.15, zoom: 1.02, originX: "60%", originY: "50%" },
      },
      {
        title: "Siapkan Editor & PowerShell",
        summary: "Ikuti live coding perlahan, jeda kapan saja untuk mencoba langsung.",
        chip: "Ready!",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
    ],
  },
  {
    id: 2,
    phase: "variables",
    badge: "BAGIAN 01 • DEKLARASI & NILAI DEFAULT",
    title: "Variabel, Konstanta & Zero Values",
    subtitle: "Tanpa simbol $, tanpa titik koma (;), serta wajib dipakai agar compiler senang",
    variant: "vars-zero-values",
    layoutMode: "mentor",
    transitionKind: "flip",
    threeShape: "blocks",
    highlightKeywords: ["dolar", "titik", "koma", "short", "var", "const", "wajib", "Zero", "Values", "nil", "null"],
    steps: [
      {
        title: "Aturan Sintaks Dasar Go",
        summary: "Tipe statis tetap, tanpa simbol $ dan tanpa titik koma (;).",
        chip: "No $ / ;",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "PHP vs Go Declaration",
        summary: "Bandingkan $nama = ... dengan short declaration := dan var eksplisit.",
        chip: "Live Typing",
        rackFocus: { strength: 0.8, zoom: 1.09, originX: "92%", originY: "18%" },
        typingActive: true,
      },
      {
        title: "Variabel Wajib Digunakan",
        summary: "Unused local variable langsung ditolak oleh compiler Go.",
        chip: "Strict Rule",
        rackFocus: { strength: 0.65, zoom: 1.05, originX: "50%", originY: "48%" },
      },
      {
        title: "Zero Values Otomatis",
        summary: "int/float64 → 0, string → \"\", bool → false, pointer/slice/map → nil.",
        chip: "Zero Value",
        rackFocus: { strength: 0.3, zoom: 1.04, originX: "50%", originY: "96%" },
      },
    ],
  },
  {
    id: 3,
    phase: "variables",
    badge: "BAGIAN 02 • SISTEM TIPE STATIS",
    title: "Empat Tipe Data Utama di Go",
    subtitle: "Mengenal int/uint, float64, string raw backtick, dan bool tanpa truthy/falsy",
    variant: "data-types",
    layoutMode: "mentor",
    transitionKind: "cube",
    threeShape: "rings",
    highlightKeywords: ["int", "uint", "Goravel", "float64", "string", "backtick", "bool", "truthy", "falsy"],
    steps: [
      {
        title: "Peta 4 Tipe Data Inti",
        summary: "Fondasi tipe data yang paling sering dipakai di aplikasi Go.",
        chip: "Overview",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "int, int64 & uint",
        summary: "Bilangan bulat umum pakai int; uint populer untuk ID ORM/Goravel.",
        chip: "Integer",
        rackFocus: { strength: 0.35, zoom: 1.06, originX: "34%", originY: "34%" },
      },
      {
        title: "float64 (Desimal Default)",
        summary: "Standar pecahan presisi tinggi untuk harga, rata-rata, dan persen.",
        chip: "Decimal",
        rackFocus: { strength: 0.35, zoom: 1.06, originX: "68%", originY: "34%" },
      },
      {
        title: "string & Raw Backtick",
        summary: "Teks UTF-8 immutable. Pakai backtick (`...`) untuk multi-baris tanpa escape.",
        chip: "UTF-8",
        rackFocus: { strength: 0.35, zoom: 1.06, originX: "34%", originY: "62%" },
      },
      {
        title: "bool Ketat (Tanpa Truthy/Falsy)",
        summary: "Kondisi if wajib bertipe bool murni — tidak bisa if angka seperti PHP!",
        chip: "Live Check",
        rackFocus: { strength: 0.8, zoom: 1.08, originX: "50%", originY: "96%" },
        typingActive: true,
      },
    ],
  },
  {
    id: 4,
    phase: "control",
    badge: "BAGIAN 03 • PERCABANGAN & PERULANGAN",
    title: "Control Flow: if, switch & Loop for",
    subtitle: "Tanpa tanda kurung kondisi, switch auto-break, dan hanya satu keyword loop: for",
    variant: "control-flow",
    layoutMode: "mentor",
    transitionKind: "slide",
    threeShape: "flow",
    highlightKeywords: ["if", "short", "switch", "break", "for", "while", "foreach", "range", "counter"],
    steps: [
      {
        title: "Aturan Bersih Control Flow",
        summary: "Tanpa tanda kurung () di sekitar kondisi, kurung kurawal {} wajib.",
        chip: "Clean Syntax",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "if dengan Short Statement",
        summary: "Variabel nilai := 85 hanya hidup di dalam blok if / else if / else.",
        chip: "if := 85",
        rackFocus: { strength: 0.86, zoom: 1.08, originX: "50%", originY: "36%" },
        typingActive: true,
      },
      {
        title: "switch Otomatis break",
        summary: "Multi-case \"admin\", \"superadmin\" bersih tanpa break berulang.",
        chip: "Auto-Break",
        rackFocus: { strength: 0.86, zoom: 1.08, originX: "50%", originY: "58%" },
        typingActive: true,
      },
      {
        title: "3 Gaya Loop for (Go 1.22+)",
        summary: "Klasik, modern range 3, dan pengganti while memakai for.",
        chip: "for range",
        rackFocus: { strength: 0.86, zoom: 1.08, originX: "50%", originY: "82%" },
        typingActive: true,
      },
    ],
  },
  {
    id: 5,
    phase: "errors",
    badge: "BAGIAN 04 & 05 • ERROR HANDLING IDIOMATIK",
    title: "Multiple Return, Error Tanpa try-catch & defer",
    subtitle: "Error diperlakukan sebagai nilai eksplisit (if err != nil) agar alur gagal selalu jelas",
    variant: "functions-error-defer",
    layoutMode: "mentor",
    transitionKind: "flip",
    threeShape: "shield",
    highlightKeywords: ["multiple", "return", "bagi", "error", "try-catch", "nil", "Goravel", "defer", "bacaData"],
    steps: [
      {
        title: "Paradigma Baru Error Handling",
        summary: "Fondasi penting sebelum menulis service dan API di Go & Goravel.",
        chip: "Mindset",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Function Multiple Return",
        summary: "func bagi(a, b float64) (float64, error) — kembalikan hasil dan error.",
        chip: "Live Typing",
        rackFocus: { strength: 0.82, zoom: 1.08, originX: "42%", originY: "8%" },
        typingActive: true,
      },
      {
        title: "PHP try-catch vs Go if err != nil",
        summary: "Tidak ada exception tersembunyi yang melompat jauh ke atas stack.",
        chip: "if err != nil",
        rackFocus: { strength: 0.65, zoom: 1.05, originX: "50%", originY: "46%" },
      },
      {
        title: "Bonus Keyword: defer (Urutan 1 → 2 → 3)",
        summary: "Eksekusi ditunda hingga fungsi selesai — aman untuk tutup koneksi DB.",
        chip: "defer LIFO",
        rackFocus: { strength: 0.72, zoom: 1.06, originX: "50%", originY: "96%" },
        typingActive: true,
      },
    ],
  },
  {
    id: 6,
    phase: "practice",
    badge: "PRAKTIKUM 02 • BAGIAN 1 / 2",
    title: "Inisialisasi Modul & Fungsi hitungDiskon",
    subtitle: "Membuat latihan-02-dasar dan mengetik validasi harga serta persen diskon secara eksplisit",
    variant: "praktikum-part1",
    layoutMode: "mentor",
    transitionKind: "cube",
    threeShape: "terminal",
    highlightKeywords: ["latihan-02-dasar", "mod", "init", "main.go", "errors", "fmt", "hitungDiskon", "potongan", "nil"],
    steps: [
      {
        title: "Target Kalkulator Diskon",
        summary: "Gabungan multiple return value, if err != nil, dan for range 5.",
        chip: "Praktikum 02",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Langkah A: go mod init latihan-dasar",
        summary: "Siapkan folder di PowerShell lalu buat file modul go.mod baru.",
        chip: "PowerShell",
        rackFocus: { strength: 0.8, zoom: 1.07, originX: "45%", originY: "8%" },
        typingActive: true,
      },
      {
        title: "Langkah B: Import errors & fmt",
        summary: "Siapkan kerangka package main dan grouped import standar Go.",
        chip: "main.go",
        rackFocus: { strength: 0.82, zoom: 1.07, originX: "45%", originY: "44%" },
        typingActive: true,
      },
      {
        title: "Ketik Fungsi hitungDiskon()",
        summary: "Validasi harga < 0 dan persen < 0 || persen > 100 sebelum hitung potongan.",
        chip: "Live Coding",
        rackFocus: { strength: 0.86, zoom: 1.08, originX: "45%", originY: "82%" },
        typingActive: true,
      },
    ],
  },
  {
    id: 7,
    phase: "practice",
    badge: "PRAKTIKUM 02 • BAGIAN 2 / 2",
    title: "Fungsi main(), 3 Skenario & Output Terminal",
    subtitle: "Menguji diskon 20%, 0%%, blank identifier _, err =, loop range 5, dan eksekusi go run .",
    variant: "praktikum-part2",
    layoutMode: "mentor",
    transitionKind: "slide",
    threeShape: "rocket",
    highlightKeywords: ["Skenario", "hasil1", "Printf", "persen", "underscore", "range", "Antrean", "Rp80000", "Rp50000"],
    steps: [
      {
        title: "Persiapan Pengujian di main()",
        summary: "Mencetak header --- Uji Hitung Diskon --- dan 3 skenario validasi.",
        chip: "func main()",
        rackFocus: { strength: 0.45, zoom: 1.03, originX: "15%", originY: "15%" },
      },
      {
        title: "Skenario 1: Diskon 20%",
        summary: "hitungDiskon(100000, 20) → cetak format Rp%.0f bulat (Rp80000).",
        chip: "20% Off",
        rackFocus: { strength: 0.85, zoom: 1.09, originX: "8%", originY: "22%" },
        typingActive: true,
      },
      {
        title: "Skenario 2: Diskon 0% (Escape 0%%)",
        summary: "Simbol %% wajib ditulis ganda agar tercetak literal % di fmt.Printf.",
        chip: "0%% Literal",
        rackFocus: { strength: 0.85, zoom: 1.09, originX: "8%", originY: "52%" },
        typingActive: true,
      },
      {
        title: "Skenario 3: _, err = & range 5",
        summary: "Blank identifier mengabaikan hasil saat fokus memeriksa error + loop antrean.",
        chip: "_, err =",
        rackFocus: { strength: 0.85, zoom: 1.09, originX: "8%", originY: "84%" },
        typingActive: true,
      },
      {
        title: "Langkah C: Jalankan go run .",
        summary: "Fokus beralih ke PowerShell — seluruh output cocok 100% dengan PDF!",
        chip: "Output ✓",
        rackFocus: { strength: 0.82, zoom: 1.08, originX: "98%", originY: "18%" },
      },
    ],
  },
  {
    id: 8,
    phase: "closing",
    badge: "TUGAS MANDIRI & PENUTUP MODUL 02",
    title: "Eksperimen Harga Negatif & defer di main()",
    subtitle: "Selesaikan 3 tantangan praktik mandiri sebelum lanjut ke Modul 03: OOP PHP ke Cara Go",
    variant: "tugas-closing",
    layoutMode: "hero",
    transitionKind: "fade",
    threeShape: "trophy",
    highlightKeywords: ["Tugas", "Mandiri", "Skenario", "negatif", "defer", "Program", "selesai", "Novinaldi", "Modul 03"],
    steps: [
      {
        title: "3 Tantangan Mandiri",
        summary: "Pastikan seluruh konsep Modul 02 benar-benar Anda kuasai di lokal.",
        chip: "Tugas 1/3",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Cocokkan Output 100%",
        summary: "Verifikasi hasil go run . sama persis dengan output Praktikum 02.",
        chip: "Check ✓",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Skenario 4: Harga Negatif",
        summary: "Uji hitungDiskon(-10000, 10) → error harga tidak boleh negatif.",
        chip: "Tugas 2/3",
        rackFocus: { strength: 0.45, zoom: 1.04, originX: "50%", originY: "56%" },
        typingActive: true,
      },
      {
        title: "Eksperimen defer di Baris 1",
        summary: "Tambahkan defer fmt.Println di awal main() & lihat ia dicetak paling akhir!",
        chip: "Tugas 3/3",
        rackFocus: { strength: 0.45, zoom: 1.04, originX: "50%", originY: "62%" },
        typingActive: true,
      },
      {
        title: "Sampai Jumpa di Modul 03!",
        summary: "Berikutnya: Dari OOP PHP ke Cara Go (Struct, Method & Interface).",
        chip: "Selesai!",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
    ],
  },
];

// =============================================================================
// VERIFIED CODE SNIPPETS (100% matched to Modul 02 PDF screenshots, zero OCR bugs)
// =============================================================================

export const PHP_VARS_CODE = `<?php
$nama = "Novinaldi";
$umur = 28;
$aktif = true;
const APP_NAME = "BelajarApp";`;

export const GO_VARS_CODE = `nama := "Novinaldi" // otomatis string
var umur int = 28   // tipe eksplisit
aktif := true       // otomatis bool
const AppName = "BelajarApp"`;

export const GO_BOOL_CHECK_CODE = `// SALAH (tidak bisa truthy/falsy seperti PHP!)
// if umur { ... }  -> Error compile!

// BENAR (kondisi wajib bertipe bool)
if umur > 17 && aktif {
    fmt.Println("Akses diizinkan")
}`;

export const GO_CONTROL_FLOW_CODE = `// 1. IF dengan short statement
if nilai := 85; nilai >= 80 {
    fmt.Println("Lulus dengan predikat A")
} else if nilai >= 70 {
    fmt.Println("Lulus")
} else {
    fmt.Println("Perlu remedial")
}

// 2. SWITCH (otomatis break di setiap case)
role := "admin"
switch role {
case "admin", "superadmin":
    fmt.Println("Akses penuh")
case "editor":
    fmt.Println("Akses konten")
default:
    fmt.Println("Akses terbatas")
}

// 3. FOR (tidak ada while / foreach)
for i := 0; i < 3; i++ {
    fmt.Println("Klasik:", i)
}
for i := range 3 {
    fmt.Println("Modern range:", i)
}
counter := 0
for counter < 3 {
    counter++
}`;

export const GO_BAGI_CODE = `func bagi(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("pembagi tidak boleh nol")
    }
    return a / b, nil // nil berarti tidak ada error
}`;

export const PHP_TRY_CATCH_CODE = `try {
    $hasil = bagi(10, 0);
    echo $hasil;
} catch (\\Exception $e) {
    echo "Error: " . $e->getMessage();
}`;

export const GO_ERR_CHECK_CODE = `hasil, err := bagi(10, 0)
if err != nil {
    fmt.Println("Error:", err)
    return
}
fmt.Println("Hasil:", hasil)`;

export const GO_DEFER_CODE = `func bacaData() {
    fmt.Println("1. Buka koneksi")
    defer fmt.Println("3. Tutup koneksi (otomatis di akhir)")
    fmt.Println("2. Proses query data")
}`;

export const M2_INIT_PS = `cd "E:\\Novinaldi\\Belajar Golang\\02-latihan-mandiri\\latihan-02-dasar"
go mod init latihan-dasar`;

export const M2_PRAKTIKUM_PART1_CODE = `package main

import (
    "errors"
    "fmt"
)

// hitungDiskon mengembalikan (hargaAkhir, error)
func hitungDiskon(harga float64, persen float64) (float64, error) {
    if harga < 0 {
        return 0, errors.New("harga tidak boleh negatif")
    }
    if persen < 0 || persen > 100 {
        return 0, errors.New("persen diskon harus antara 0 sampai 100")
    }

    potongan := harga * (persen / 100)
    return harga - potongan, nil
}`;

export const M2_PRAKTIKUM_PART2_CODE = `func main() {
    fmt.Println("--- Uji Hitung Diskon ---")

    // Skenario 1: Diskon normal 20% dari Rp100.000
    hasil1, err := hitungDiskon(100000, 20)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Printf("Harga akhir (normal) : Rp%.0f\\n", hasil1)
    }

    // Skenario 2: Diskon 0% dari Rp50.000
    hasil2, err := hitungDiskon(50000, 0)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Printf("Harga akhir (0%%)     : Rp%.0f\\n", hasil2)
    }

    // Skenario 3: Input tidak valid (persen 150%)
    _, err = hitungDiskon(50000, 150)
    if err != nil {
        fmt.Println("Error terdeteksi     :", err)
    }

    fmt.Println("\\n--- Daftar Antrean ---")
    for i := range 5 {
        fmt.Printf("Antrean #%d\\n", i+1)
    }
}`;

export const M2_TERMINAL_OUTPUT = `PS E:\\...\\latihan-02-dasar> go run .
--- Uji Hitung Diskon ---
Harga akhir (normal) : Rp80000
Harga akhir (0%)     : Rp50000
Error terdeteksi     : persen diskon harus antara 0 sampai 100

--- Daftar Antrean ---
Antrean #1
Antrean #2
Antrean #3
Antrean #4
Antrean #5`;

export const M2_TUGAS_EXTRA_CODE = `// Skenario 4: Eksperimen harga negatif
_, err = hitungDiskon(-10000, 10)
if err != nil {
    fmt.Println("Error harga negatif:", err)
}

// Eksperimen defer di baris pertama func main()
defer fmt.Println("\\nProgram selesai dijalankan.")`;
