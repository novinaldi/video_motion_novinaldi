import { GoPhaseId, GoPoseId } from "./golangConfig";

export type GoVisualVariant =
  | "hero-intro"
  | "php-vs-go-matrix"
  | "compiled-pipeline"
  | "install-windows"
  | "env-layers"
  | "ide-setup"
  | "cli-and-init"
  | "praktikum-main-go"
  | "tugas-closing";

export type GoTransitionKind = "cube" | "flip" | "slide" | "fade";

export interface GoStepInfo {
  title: string;
  caption: string;
  chip?: string;
}

export interface GoSceneDef {
  id: number;
  phase: GoPhaseId;
  badge: string;
  title: string;
  subtitle: string;
  visualVariant: GoVisualVariant;
  pose: GoPoseId;
  layoutMode: "hero" | "dock";
  transitionKind: GoTransitionKind;
  highlightKeywords: string[];
  steps: GoStepInfo[];
}

export const GO_SCENES: GoSceneDef[] = [
  {
    id: 1,
    phase: "foundation",
    badge: "MODUL 01 • PERSIAPAN & FONDASI",
    title: "Instalasi Mandiri Go 1.27 & Mindset PHP ke Go",
    subtitle: "Mulai dari fondasi toolchain, setup editor, hingga program pertama berjalan",
    visualVariant: "hero-intro",
    pose: "greeting",
    layoutMode: "hero",
    transitionKind: "cube",
    highlightKeywords: [
      "Novinaldi",
      "Go",
      "Windows",
      "Zed",
      "PowerShell",
      "Laravel",
      "executable",
    ],
    steps: [
      {
        title: "Halo, Selamat Belajar Golang!",
        caption: "Bersama Novinaldi membangun fondasi bahasa Go yang kuat",
        chip: "Go 1.27.x",
      },
      {
        title: "Instalasi Mandiri Tanpa Instan",
        caption: "Memahami cara kerja toolchain, lokasi binary, dan proses build",
        chip: "Self-Setup",
      },
      {
        title: "Tiga Target Utama Modul 01",
        caption: "Go 1.27 terpasang, editor siap, dan main.go terkompilasi ke .exe",
        chip: "3 Targets",
      },
      {
        title: "Siapkan Perangkat & Editor",
        caption: "Windows, Internet, Browser, PowerShell, dan Zed IDE / VS Code",
        chip: "Ready!",
      },
    ],
  },
  {
    id: 2,
    phase: "foundation",
    badge: "BAB 02 • TRANSISI BACKEND",
    title: "Mengapa Developer Laravel Cocok Belajar Go?",
    subtitle: "Membawa bekal HTTP, Routing, MVC, dan OOP menuju ekosistem Goravel",
    visualVariant: "php-vs-go-matrix",
    pose: "explaining",
    layoutMode: "dock",
    transitionKind: "flip",
    highlightKeywords: [
      "Laravel",
      "PHP",
      "Go",
      "Goroutine",
      "Goravel",
      "Composer",
      "go.mod",
      "gofmt",
      "net/http",
    ],
    steps: [
      {
        title: "Modal Besar Developer Laravel",
        caption: "HTTP Request-Response, Routing, Middleware, ORM, MVC tetap terpakai",
        chip: "Mindset",
      },
      {
        title: "4 Keunggulan Utama Go",
        caption: "Binary tunggal, statically typed, Goroutine ringan, dan Goravel",
        chip: "4 Pillars",
      },
      {
        title: "Eksekusi & Manajemen Paket",
        caption: "Native binary vs interpreted, serta Go Modules vs Composer",
        chip: "go.mod",
      },
      {
        title: "Tipe Data & Formatting Kode",
        caption: "Strict static typing dan gofmt resmi dibanding PSR-12 / Pint",
        chip: "gofmt",
      },
      {
        title: "Web Server Bawaan Siap Produksi",
        caption: "Paket standar net/http tanpa wajib PHP-FPM, Apache, atau Nginx",
        chip: "net/http",
      },
    ],
  },
  {
    id: 3,
    phase: "foundation",
    badge: "BAB 03 • ARSITEKTUR EKSEKUSI",
    title: "Compiled, Runtime & Tiga Konsep Kunci Go",
    subtitle: "Alur kompilasi ke native binary serta dasar Static Typing, Goroutine, dan Modules",
    visualVariant: "compiled-pipeline",
    pose: "explaining",
    layoutMode: "dock",
    transitionKind: "cube",
    highlightKeywords: [
      "compiled",
      "runtime",
      "Goroutine",
      "Garbage",
      "OPcache",
      "Octane",
      "statis",
      "go.mod",
      "go.sum",
    ],
    steps: [
      {
        title: "Alur Source → Compiler → Native Binary",
        caption: "Binary Go tetap memiliki runtime pengelola Goroutine & Garbage Collector",
        chip: "Pipeline",
      },
      {
        title: "Perbandingan Adil dengan PHP Modern",
        caption: "PHP mengenal opcode OPcache dan worker Laravel Octane berumur panjang",
        chip: "Objective",
      },
      {
        title: "Tipe Statis (:=) & Concurrency",
        caption: "Tipe disimpulkan lalu dikunci compiler; Goroutine butuh sinkronisasi data",
        chip: ":= Static",
      },
      {
        title: "Identitas Proyek di Go Modules",
        caption: "go.mod mencatat modul & dependensi; go.sum menyimpan checksum keamanan",
        chip: "Modules",
      },
    ],
  },
  {
    id: 4,
    phase: "install",
    badge: "BAB 04 • INSTALASI MANDIRI WINDOWS",
    title: "Unduh MSI Resmi, Pasang & Verifikasi Go",
    subtitle: "Langkah demi langkah dari https://go.dev/dl/ hingga verifikasi di PowerShell",
    visualVariant: "install-windows",
    pose: "coding",
    layoutMode: "dock",
    transitionKind: "slide",
    highlightKeywords: [
      "go.dev/dl",
      "Windows",
      "msi",
      "amd64",
      "PowerShell",
      "PATH",
      "version",
      "GOPATH",
      "GOROOT",
    ],
    steps: [
      {
        title: "Langkah 1: Cek Arsitektur & Buka go.dev/dl",
        caption: "Periksa Settings → System → About → System type di Windows",
        chip: "go.dev/dl",
      },
      {
        title: "Unduh Rilis Stabil Go 1.27 (.msi)",
        caption: "Pilih installer windows-amd64.msi versi stabil, hindari beta/RC",
        chip: "Go 1.27.5",
      },
      {
        title: "Langkah 2: Jalankan Wizard Installer MSI",
        caption: "Lokasi default C:\\Program Files\\Go\\ otomatis mendaftar ke PATH",
        chip: "Install MSI",
      },
      {
        title: "Langkah 3: Verifikasi di PowerShell Baru",
        caption: "Tutup & buka ulang PowerShell lalu jalankan go version & go env",
        chip: "Verified",
      },
    ],
  },
  {
    id: 5,
    phase: "install",
    badge: "BAB 05 • ENVIRONMENT MODERN",
    title: "Memahami PATH, GOROOT, GOPATH & GOBIN",
    subtitle: "Memisahkan toolchain resmi, lokasi proyek bebas, dan folder binary tool",
    visualVariant: "env-layers",
    pose: "explaining",
    layoutMode: "dock",
    transitionKind: "flip",
    highlightKeywords: [
      "PATH",
      "GOROOT",
      "GOPATH",
      "GOBIN",
      "gopls",
      "dlv",
      "Goravel",
      "PowerShell",
    ],
    steps: [
      {
        title: "Empat Variabel Penting Environment Go",
        caption: "Pahami peran terpisah PATH, GOROOT, GOPATH, dan GOBIN",
        chip: "4 Vars",
      },
      {
        title: "PATH Windows & Toolchain GOROOT",
        caption: "PATH mencari executable; GOROOT menunjuk C:\\Program Files\\Go",
        chip: "GOROOT",
      },
      {
        title: "Proyek Bebas Lokasi di Go Modules",
        caption: "Tak wajib di GOPATH/src — bebas di E:\\Novinaldi\\Belajar Golang",
        chip: "Flexible",
      },
      {
        title: "Pastikan %USERPROFILE%\\go\\bin di User Path",
        caption: "Agar binary tool (gopls, dlv, installer Goravel) bisa dipanggil CLI",
        chip: "GOBIN Path",
      },
    ],
  },
  {
    id: 6,
    phase: "editor",
    badge: "BAB 06 • SETUP EDITOR IDE",
    title: "Konfigurasi Zed IDE & Alternatif VS Code",
    subtitle: "Mengaktifkan autocomplete gopls, debugger dlv, format on save, dan inlay hints",
    visualVariant: "ide-setup",
    pose: "coding",
    layoutMode: "dock",
    transitionKind: "cube",
    highlightKeywords: [
      "Zed",
      "gopls",
      "dlv",
      "golangci-lint",
      "settings.json",
      "format_on_save",
      "inlay_hints",
      "golang.go",
    ],
    steps: [
      {
        title: "Rekomendasi Utama: Zed IDE",
        caption: "Ringan, cepat, dan terintegrasi Language Server Protocol (LSP) Go",
        chip: "Zed IDE",
      },
      {
        title: "Install gopls & Delve Debugger (dlv)",
        caption: "Jalankan go install untuk gopls@latest & dlv@latest lalu cek versi",
        chip: "LSP + Debug",
      },
      {
        title: "Pasang Ekstensi Pendukung di Zed",
        caption: "Ctrl+Shift+X → pasang golangci-lint, Env, dan SQL untuk Goravel",
        chip: "Extensions",
      },
      {
        title: "Atur settings.json (format_on_save & hints)",
        caption: "Buka Ctrl+Koma untuk format otomatis & petunjuk tipe inlay_hints",
        chip: "settings.json",
      },
      {
        title: "Alternatif Nyaman: Visual Studio Code",
        caption: "Install ekstensi golang.go lalu jalankan Go: Install/Update Tools",
        chip: "VS Code",
      },
    ],
  },
  {
    id: 7,
    phase: "practice",
    badge: "BAB 07 • CLI GO & INISIALISASI",
    title: "Enam Perintah CLI Dasar & Inisialisasi Modul",
    subtitle: "Mengenal padanan Composer/Artisan di Go sebelum menulis baris kode pertama",
    visualVariant: "cli-and-init",
    pose: "coding",
    layoutMode: "dock",
    transitionKind: "slide",
    highlightKeywords: [
      "mod",
      "init",
      "run",
      "build",
      "tidy",
      "fmt",
      "vet",
      "latihan-hello",
      "go.mod",
    ],
    steps: [
      {
        title: "Peta Perintah Harian Go CLI",
        caption: "Enam perintah inti yang sepadan dengan alur kerja Composer & Artisan",
        chip: "Go CLI",
      },
      {
        title: "mod init, run, dan build",
        caption: "Inisialisasi go.mod, eksekusi cepat saat belajar, dan build .exe",
        chip: "Run & Build",
      },
      {
        title: "mod tidy, fmt, dan vet",
        caption: "Merapikan dependensi, auto-format resmi, dan deteksi dini bug",
        chip: "Clean Code",
      },
      {
        title: "Praktikum 01 Langkah A: go mod init",
        caption: "Masuk ke folder latihan-01-hello lalu jalankan go mod init latihan-hello",
        chip: "Langkah A",
      },
    ],
  },
  {
    id: 8,
    phase: "practice",
    badge: "BAB 08 • PRAKTIKUM 01 MAIN.GO",
    title: "Menulis, Menjalankan & Build Aplikasi Go Pertama",
    subtitle: "Dari package main, deklarasi :=, fmt.Println/Printf hingga .\\latihan-hello.exe",
    visualVariant: "praktikum-main-go",
    pose: "coding",
    layoutMode: "dock",
    transitionKind: "flip",
    highlightKeywords: [
      "main.go",
      "package",
      "fmt",
      "Println",
      "Printf",
      "Novinaldi",
      "Goravel",
      "latihan-hello.exe",
    ],
    steps: [
      {
        title: "Langkah B: Kerangka Wajib main.go",
        caption: "Setiap program executable wajib punya package main, import fmt, func main()",
        chip: "main.go",
      },
      {
        title: "Variabel Singkat (:=) & Komentar (//)",
        caption: "Koreksi simbol dari PDF: pakai := bukan :. dan // bukan /.",
        chip: "Syntax Fix",
      },
      {
        title: "Cetak Profil dengan Println & Printf",
        caption: "Println menambah newline; Printf memakai placeholder %s & \\n",
        chip: "fmt Output",
      },
      {
        title: "Langkah C: Jalankan via go run .",
        caption: "Kompilasi sementara & langsung tampilkan output terminal",
        chip: "go run .",
      },
      {
        title: "Kompilasi ke .\latihan-hello.exe",
        caption: "go build menghasilkan binary mandiri siap dijalankan berulang",
        chip: ".exe Ready",
      },
    ],
  },
  {
    id: 9,
    phase: "closing",
    badge: "BAB 09 • TUGAS MANDIRI & PENUTUP",
    title: "Checklist Praktikum & Uji Strict Compiler Go",
    subtitle: "Eksperimen tipe angka (%d), error unused variable, dan kesiapan menuju modul lanjut",
    visualVariant: "tugas-closing",
    pose: "success",
    layoutMode: "hero",
    transitionKind: "fade",
    highlightKeywords: [
      "version",
      "gopls",
      "tahunPengalaman",
      "Printf",
      "strict",
      "declared",
      "fmt",
      "vet",
      "Novinaldi",
    ],
    steps: [
      {
        title: "Checklist 1: Verifikasi Toolchain & LSP",
        caption: "Pastikan go version dan gopls version berjalan mulus di terminal",
        chip: "Check 1/4",
      },
      {
        title: "Checklist 2 & 3: Output & Eksperimen %d",
        caption: "Tambahkan tahunPengalaman := 3 dan cetak dengan format %d",
        chip: "Eksperimen",
      },
      {
        title: "Checklist 4: Uji Strict Compiler Go",
        caption: "Variabel tak terpakai langsung ditolak (declared and not used)",
        chip: "Strict Mode",
      },
      {
        title: "Fondasi Kuat Menuju Goravel!",
        caption: "Bersama Novinaldi — lanjutkan praktik mandiri dengan profil Anda",
        chip: "Selesai!",
      },
    ],
  },
];

export const GO_SETTINGS_JSON_SNIPPET = `{
  "format_on_save": "on",
  "inlay_hints": {
    "enabled": true
  },
  "lsp": {
    "gopls": {
      "initialization_options": {
        "hints": {
          "assignVariableTypes": true,
          "parameterNames": true,
          "rangeVariableTypes": true
        }
      }
    }
  }
}`;

export const GO_MAIN_CODE_SNIPPET = `package main

import "fmt"

func main() {
    // Deklarasi variabel singkat (:=)
    nama := "Novinaldi"
    pengalaman := "PHP & Laravel"
    target := "Membangun aplikasi web dengan Goravel"

    fmt.Println("=== Profil Developer Golang ===")
    fmt.Println("Nama       :", nama)
    fmt.Println("Latar Blkg :", pengalaman)
    fmt.Println("Target     :", target)

    fmt.Printf("\\nHalo %s! Selamat datang di dunia Golang.\\n", nama)
}`;

export const GO_TERMINAL_EXPECTED_OUTPUT = `=== Profil Developer Golang ===
Nama       : Novinaldi
Latar Blkg : PHP & Laravel
Target     : Membangun aplikasi web dengan Goravel

Halo Novinaldi! Selamat datang di dunia Golang.`;

export const GO_ENV_PS_SNIPPET = `$goBin = (go env GOBIN).Trim()
if ([string]::IsNullOrWhiteSpace($goBin)) {
    $goPath = (go env GOPATH).Trim()
    $goBin = Join-Path $goPath 'bin'
}
Write-Output $goBin`;
