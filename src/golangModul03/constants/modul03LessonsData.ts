import { M3PhaseId } from "./modul03Config";

export type M3VisualVariant =
  | "intro-roadmap"
  | "struct-method"
  | "pointer-new"
  | "composition-embedding"
  | "implicit-interface"
  | "praktikum-part1"
  | "praktikum-part2"
  | "php-conversion"
  | "tugas-closing";

export type M3TransitionKind = "cube" | "flip" | "slide" | "fade";

export type M3RackFocusMode = {
  /** 0 = studio wide, 1 = deep rack-focus blur on backdrop & presenter */
  strength: number;
  /** Target zoom multiplier during focus hold (1.0 .. 1.14) */
  zoom: number;
  originX: string;
  originY: string;
  /** If true, camera smoothly ZOOMS IN while typing and ZOOMS OUT once typing finishes */
  zoomInOut?: boolean;
};

export interface M3StepDef {
  title: string;
  summary: string;
  chip: string;
  rackFocus: M3RackFocusMode;
  typingActive?: boolean;
}

export interface M3SceneDef {
  id: number;
  phase: M3PhaseId;
  badge: string;
  title: string;
  subtitle: string;
  variant: M3VisualVariant;
  layoutMode: "hero" | "mentor";
  transitionKind: M3TransitionKind;
  threeShape: "cube" | "blocks" | "rings" | "layers" | "shield" | "terminal" | "rocket" | "compare" | "trophy";
  highlightKeywords: string[];
  steps: M3StepDef[];
}

export const M3_SCENES: M3SceneDef[] = [
  {
    id: 1,
    phase: "intro",
    badge: "MODUL 03 • PARADIGMA OOP VS GO",
    title: "Dari OOP PHP ke Cara Go",
    subtitle: "Struct, Method, Pointer, Struct Embedding & Implicit Interface (Composition over Inheritance)",
    variant: "intro-roadmap",
    layoutMode: "hero",
    transitionKind: "cube",
    threeShape: "cube",
    highlightKeywords: ["Novinaldi", "OOP", "PHP", "Laravel", "struct", "receiver", "NewUser", "embedding", "interface"],
    steps: [
      {
        title: "Prasyarat Modul 01 & 02",
        summary: "Go 1.27, editor Zed/VS Code, control flow & error handling sudah siap.",
        chip: "Review",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Composition over Inheritance",
        summary: "Menerjemahkan Class, Inheritance & Interface PHP ke cara idiomatik Go.",
        chip: "Mindset",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Tanpa class / extends / implements",
        summary: "Go menghapus 5 keyword OOP klasik, namun tetap elegan & fleksibel.",
        chip: "Clean Go",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Peta 6 Konsep PHP → Go",
        summary: "Struct, Receiver, NewUser, Kapital/Kecil, Embedding & Implicit Interface.",
        chip: "Peta Konsep",
        rackFocus: { strength: 0.25, zoom: 1.03, originX: "55%", originY: "52%" },
      },
      {
        title: "Siapkan Zed IDE & PowerShell",
        summary: "Kita bedah satu per satu dan langsung bangun Sistem Order nyata!",
        chip: "Mulai!",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
    ],
  },
  {
    id: 2,
    phase: "struct",
    badge: "BAGIAN 02 • STRUCT, CONSTRUCTOR & METHOD",
    title: "Struct, NewUser() & Receiver Method",
    subtitle: "Tanpa class, tanpa __construct(), dan visibilitas cukup lewat huruf Kapital vs kecil",
    variant: "struct-method",
    layoutMode: "mentor",
    transitionKind: "flip",
    threeShape: "blocks",
    highlightKeywords: ["class", "struct", "Name", "email", "kapital", "NewUser", "pointer", "receiver", "Greet"],
    steps: [
      {
        title: "Perkenalan Struct vs Class",
        summary: "Mengubah cara berpikir dari class PHP ke struct ringan di Go.",
        chip: "PHP → Go",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "PHP Class User (Lama)",
        summary: "public $name, private $email, __construct(), dan $this->name.",
        chip: "PHP 8.x",
        rackFocus: { strength: 0.45, zoom: 1.05, originX: "12%", originY: "42%", zoomInOut: true },
      },
      {
        title: "Ketik type User struct",
        summary: "Name (kapital) = Exported/Public • email (kecil) = Unexported/Private.",
        chip: "Live Typing",
        rackFocus: { strength: 0.85, zoom: 1.06, originX: "86%", originY: "24%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Konvensi NewUser() *User",
        summary: "Pengganti __construct() yang mengembalikan alamat pointer &User{...}.",
        chip: "Constructor",
        rackFocus: { strength: 0.85, zoom: 1.06, originX: "86%", originY: "52%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Method Receiver (u User) Greet()",
        summary: "Fungsi ditempelkan ke User — pakai u.Name, bukan $this->name.",
        chip: "Method ✓",
        rackFocus: { strength: 0.82, zoom: 1.06, originX: "86%", originY: "78%", zoomInOut: true },
        typingActive: true,
      },
    ],
  },
  {
    id: 3,
    phase: "pointer",
    badge: "BAGIAN 03 • POINTER & GO 1.26+ NEW()",
    title: "Memahami Pointer (& & *) Tanpa Pusing",
    subtitle: "Pass by value vs pointer receiver (*User) dan fitur ringkas Go 1.26+: new(28)",
    variant: "pointer-new",
    layoutMode: "mentor",
    transitionKind: "cube",
    threeShape: "rings",
    highlightKeywords: ["referensi", "salinan", "Pointer", "ampersand", "bintang", "Value", "UbahNama", "new", "28"],
    steps: [
      {
        title: "Kenapa Pointer Penting?",
        summary: "Di Go semua argumen disalin secara default kecuali memakai Pointer.",
        chip: "Memori",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Pass by Value vs Reference",
        summary: "PHP otomatis mengirim referensi objek; Go mewajibkan eksplisit * dan &.",
        chip: "PHP vs Go",
        rackFocus: { strength: 0.3, zoom: 1.03, originX: "50%", originY: "20%" },
      },
      {
        title: "Dua Simbol: &x dan *p",
        summary: "&x mengambil alamat memori • *p mengubah nilai asli di alamat tersebut.",
        chip: "& dan *",
        rackFocus: { strength: 0.45, zoom: 1.05, originX: "50%", originY: "26%" },
      },
      {
        title: "Value vs Pointer Receiver",
        summary: "(u User) hanya baca salinan • (u *User) mengubah data asli & hemat memori.",
        chip: "Receiver",
        rackFocus: { strength: 0.35, zoom: 1.04, originX: "50%", originY: "36%" },
      },
      {
        title: "Live Coding UbahNama()",
        summary: "func (u *User) UbahNama mengubah Budi menjadi Novinaldi langsung!",
        chip: "Live Typing",
        rackFocus: { strength: 0.88, zoom: 1.06, originX: "48%", originY: "62%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Fitur Baru Go 1.26+: new(28)",
        summary: "Membuat pointer *int bernilai 28 langsung untuk field JSON/ORM nullable.",
        chip: "Go 1.26+",
        rackFocus: { strength: 0.72, zoom: 1.05, originX: "78%", originY: "86%", zoomInOut: true },
        typingActive: true,
      },
    ],
  },
  {
    id: 4,
    phase: "struct",
    badge: "BAGIAN 04 • COMPOSITION OVER INHERITANCE",
    title: "Struct Embedding & Struct Tag JSON",
    subtitle: "Pengganti extends Model di Laravel yang dipakai langsung pada orm.Model di Goravel",
    variant: "composition-embedding",
    layoutMode: "mentor",
    transitionKind: "slide",
    threeShape: "layers",
    highlightKeywords: ["Composition", "Embedding", "extends", "BaseModel", "Product", "backtick", "json", "ID"],
    steps: [
      {
        title: "Selamat Tinggal extends",
        summary: "Go memakai komposisi datar dengan menyematkan struct di dalam struct.",
        chip: "Composition",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Laravel extends vs Goravel",
        summary: "Di Goravel, struct orm.Model disematkan langsung di dalam Model Anda.",
        chip: "Goravel",
        rackFocus: { strength: 0.28, zoom: 1.03, originX: "22%", originY: "42%" },
      },
      {
        title: "Ketik BaseModel & Product",
        summary: "Menulis BaseModel tanpa nama field langsung di dalam type Product struct.",
        chip: "Live Typing",
        rackFocus: { strength: 0.86, zoom: 1.09, originX: "78%", originY: "30%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Struct Tag JSON / ORM",
        summary: "Metadata `json:\"title\"` dan `json:\"price\"` memetakan field API & DB.",
        chip: "Struct Tag",
        rackFocus: { strength: 0.88, zoom: 1.10, originX: "78%", originY: "50%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Promosi Field Otomatis (p.ID)",
        summary: "Field ID langsung bisa dipanggil lewat p.ID tanpa p.BaseModel.ID!",
        chip: "Promoted ✓",
        rackFocus: { strength: 0.8, zoom: 1.08, originX: "78%", originY: "84%", zoomInOut: true },
      },
    ],
  },
  {
    id: 5,
    phase: "interface",
    badge: "BAGIAN 05 • POLIMORFISME GAYA GO",
    title: "Implicit Interface (Tanpa implements)",
    subtitle: "Cukup miliki method yang cocok — siap untuk Dependency Injection ala Service Container",
    variant: "implicit-interface",
    layoutMode: "mentor",
    transitionKind: "flip",
    threeShape: "shield",
    highlightKeywords: ["Implicit", "Interface", "implements", "PaymentGateway", "Midtrans", "Xendit", "ProsesCheckout"],
    steps: [
      {
        title: "Polimorfisme Lebih Ringkas",
        summary: "Interface di Go sangat sederhana dan tidak terikat deklarasi kaku.",
        chip: "Interface",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Tanpa Keyword implements",
        summary: "Struct otomatis memenuhi interface selama signature method-nya persis sama.",
        chip: "Implicit",
        rackFocus: { strength: 0.25, zoom: 1.02, originX: "50%", originY: "20%" },
      },
      {
        title: "Kontrak PaymentGateway",
        summary: "Ketik interface dengan satu method Bayar(jumlah int) string.",
        chip: "Live Typing",
        rackFocus: { strength: 0.86, zoom: 1.09, originX: "48%", originY: "20%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Midtrans & Xendit Struct",
        summary: "Dua struct kosong dengan method Bayar — otomatis sah sebagai PaymentGateway!",
        chip: "2 Impl.",
        rackFocus: { strength: 0.86, zoom: 1.09, originX: "48%", originY: "54%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Dependency Injection Sederhana",
        summary: "ProsesCheckout(pg PaymentGateway, total int) mirip Service Container Laravel.",
        chip: "DI Ready ✓",
        rackFocus: { strength: 0.84, zoom: 1.08, originX: "48%", originY: "86%", zoomInOut: true },
        typingActive: true,
      },
    ],
  },
  {
    id: 6,
    phase: "practice",
    badge: "PRAKTIKUM 03 • BAGIAN 1 / 2",
    title: "Sistem Order: Struct, NewOrder & Pointer",
    subtitle: "Inisialisasi modul latihan-oop-go dan mengetik BaseEntity, Order, NewOrder & TandaiLunas",
    variant: "praktikum-part1",
    layoutMode: "mentor",
    transitionKind: "cube",
    threeShape: "terminal",
    highlightKeywords: ["latihan-oop-go", "BaseEntity", "Order", "NewOrder", "PENDING", "TandaiLunas", "PAID"],
    steps: [
      {
        title: "Target Sistem Order Goravel",
        summary: "Menggabungkan Embedding, Constructor, Pointer Receiver & Implicit Interface.",
        chip: "Praktikum 03",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Langkah A: go mod init",
        summary: "Masuk ke folder latihan-03-struct-interface lalu jalankan go mod init.",
        chip: "PowerShell",
        rackFocus: { strength: 0.82, zoom: 1.08, originX: "45%", originY: "8%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Ketik BaseEntity & Order",
        summary: "Order menyematkan BaseEntity + field exported Customer, Total, Status.",
        chip: "main.go",
        rackFocus: { strength: 0.86, zoom: 1.09, originX: "45%", originY: "36%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Ketik Constructor NewOrder()",
        summary: "return &Order{...} mengembalikan pointer dengan Status default \"PENDING\".",
        chip: "Live Coding",
        rackFocus: { strength: 0.88, zoom: 1.10, originX: "45%", originY: "66%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Pointer Receiver TandaiLunas()",
        summary: "func (o *Order) TandaiLunas() mengubah Status asli menjadi \"PAID\".",
        chip: "*Order",
        rackFocus: { strength: 0.88, zoom: 1.10, originX: "45%", originY: "88%", zoomInOut: true },
        typingActive: true,
      },
    ],
  },
  {
    id: 7,
    phase: "practice",
    badge: "PRAKTIKUM 03 • BAGIAN 2 / 2",
    title: "Notifier, SelesaikanOrder() & Output Terminal",
    subtitle: "Mengetik kontrak interface, Email/WhatsAppNotifier, main() dan eksekusi go run .",
    variant: "praktikum-part2",
    layoutMode: "mentor",
    transitionKind: "slide",
    threeShape: "rocket",
    highlightKeywords: ["Notifier", "EmailNotifier", "WhatsAppNotifier", "SelesaikanOrder", "main", "Novinaldi", "Budi", "PAID"],
    steps: [
      {
        title: "Melengkapi file main.go",
        summary: "Siapkan Notifier interface, Dependency Injection, dan fungsi main().",
        chip: "Part 2",
        rackFocus: { strength: 0.35, zoom: 1.03, originX: "20%", originY: "20%" },
      },
      {
        title: "Interface Notifier & 2 Struct",
        summary: "EmailNotifier dan WhatsAppNotifier memenuhi kontrak tanpa implements.",
        chip: "Live Coding",
        rackFocus: { strength: 0.86, zoom: 1.09, originX: "10%", originY: "22%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Fungsi SelesaikanOrder()",
        summary: "Menerima (o *Order, n Notifier) → tandai lunas, Sprintf, Printf & Kirim.",
        chip: "DI Pattern",
        rackFocus: { strength: 0.86, zoom: 1.09, originX: "10%", originY: "58%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Fungsi main() 2 Order",
        summary: "Order #101 Novinaldi (EMAIL) & Order #102 Budi (WHATSAPP).",
        chip: "main()",
        rackFocus: { strength: 0.86, zoom: 1.09, originX: "10%", originY: "88%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Langkah C: go run . Output ✓",
        summary: "Fokus beralih ke PowerShell — 4 baris output cocok 100% dengan PDF!",
        chip: "EXIT 0 ✓",
        rackFocus: { strength: 0.82, zoom: 1.05, originX: "96%", originY: "20%", zoomInOut: true },
      },
    ],
  },
  {
    id: 8,
    phase: "struct",
    badge: "BAGIAN 07 & 08 • BEDAH & KONVERSI PHP 8+",
    title: "Alur Eksekusi & Konversi Lengkap PHP OOP",
    subtitle: "Empat perbedaan kunci antara extends/implements/$this di PHP dengan cara idiomatik Go",
    variant: "php-conversion",
    layoutMode: "mentor",
    transitionKind: "flip",
    threeShape: "compare",
    highlightKeywords: ["alur", "PENDING", "PAID", "PHP", "extends", "implements", "referensi", "pointer"],
    steps: [
      {
        title: "Bedah Alur 4 Tahap",
        summary: "Melihat bagaimana main(), NewOrder, pointer receiver & Notifier bekerja sama.",
        chip: "Gambaran Besar",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "1→2→3→4 Eksekusi Memori",
        summary: "PENDING di memori → terima *Order → ubah PAID → panggil n.Kirim().",
        chip: "Trace",
        rackFocus: { strength: 0.35, zoom: 1.04, originX: "50%", originY: "18%" },
      },
      {
        title: "Konversi Penuh ke PHP 8+",
        summary: "Class Order extends BaseEntity, implements Notifier, dan $this->status.",
        chip: "PHP 8+ OOP",
        rackFocus: { strength: 0.72, zoom: 1.07, originX: "22%", originY: "62%", zoomInOut: true },
      },
      {
        title: "4 Perbedaan Kunci PHP vs Go",
        summary: "Embedding, Implicit Interface, o.Status, dan Pointer eksplisit *Order.",
        chip: "Summary ✓",
        rackFocus: { strength: 0.5, zoom: 1.05, originX: "86%", originY: "68%" },
      },
    ],
  },
  {
    id: 9,
    phase: "closing",
    badge: "TUGAS MANDIRI & PENUTUP MODUL 03",
    title: "Eksperimen Pointer & SMSNotifier",
    subtitle: "Selesaikan 3 tantangan mandiri untuk menguasai OOP gaya Go sebelum masuk ke Goravel!",
    variant: "tugas-closing",
    layoutMode: "hero",
    transitionKind: "fade",
    threeShape: "trophy",
    highlightKeywords: ["Tugas", "Mandiri", "Pointer", "bintang", "PENDING", "SMSNotifier", "order3", "Novinaldi"],
    steps: [
      {
        title: "3 Tugas Mandiri Modul 03",
        summary: "Praktik langsung agar Pointer & Implicit Interface menempel kuat.",
        chip: "Challenge",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Cocokkan Output Praktikum",
        summary: "Pastikan Order #101 & #102 tercetak PAID dengan EMAIL & WHATSAPP.",
        chip: "Tugas 1/3",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
      {
        title: "Eksperimen Hapus * Pointer",
        summary: "Ubah (o *Order) jadi (o Order) → Status tetap PENDING! Lalu kembalikan *.",
        chip: "Tugas 2/3",
        rackFocus: { strength: 0.45, zoom: 1.04, originX: "50%", originY: "58%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Tambah SMSNotifier (order3)",
        summary: "Buat struct SMSNotifier tanpa menyentuh SelesaikanOrder sedikit pun!",
        chip: "Tugas 3/3",
        rackFocus: { strength: 0.45, zoom: 1.04, originX: "50%", originY: "62%", zoomInOut: true },
        typingActive: true,
      },
      {
        title: "Siap Melangkah ke Goravel!",
        summary: "Struct, Method, Pointer, Embedding & Implicit Interface resmi Anda kuasai.",
        chip: "Selesai! 🎉",
        rackFocus: { strength: 0, zoom: 1.0, originX: "50%", originY: "50%" },
      },
    ],
  },
];

// =============================================================================
// VERIFIED CODE SNIPPETS (100% matched to Modul 03 PDF 11 pages, zero OCR bugs)
// =============================================================================

export const M3_PHP_USER_CLASS = `class User {
    public string $name;
    private string $email;

    public function __construct($name, $email) {
        $this->name = $name;
        $this->email = $email;
    }

    public function greet(): string {
        return "Halo, " . $this->name;
    }
}`;

export const M3_GO_USER_STRUCT = `type User struct {
    Name  string // Public (Exported)
    email string // Private (Unexported)
}

func NewUser(name, email string) *User {
    return &User{Name: name, email: email}
}

func (u User) Greet() string {
    return "Halo, " + u.Name
}`;

export const M3_GO_POINTER_CODE = `// Pointer Receiver: WAJIB pakai * jika method mengubah field struct
func (u *User) UbahNama(namaBaru string) {
    u.Name = namaBaru
}

func main() {
    user := NewUser("Budi", "budi@mail.com")
    user.UbahNama("Novinaldi")
    fmt.Println(user.Greet()) // Output: Halo, Novinaldi
}`;

export const M3_GO_NEW_EXPR_CODE = `// Go 1.26+: Pointer cepat dari literal
umur := new(28) // bertipe *int, nilai 28`;

export const M3_GO_EMBEDDING_CODE = `type BaseModel struct {
    ID        uint
    CreatedAt string
}

type Product struct {
    BaseModel         // Struct Embedding (Composition)
    Title     string  \`json:"title"\` // Struct Tag JSON / ORM
    Price     int     \`json:"price"\`
}

// Penggunaan: field ID langsung dipromosikan ke p.ID
p := Product{
    BaseModel: BaseModel{ID: 1, CreatedAt: "2026-12-19"},
    Title:     "Buku Golang",
    Price:     120000,
}
fmt.Println(p.ID, p.Title)`;

export const M3_GO_PAYMENT_INTERFACE = `// Kontrak / Interface
type PaymentGateway interface {
    Bayar(jumlah int) string
}

// Implementasi 1: Midtrans (tanpa keyword implements!)
type Midtrans struct{}
func (m Midtrans) Bayar(jumlah int) string {
    return fmt.Sprintf("Bayar Rp%d via Midtrans", jumlah)
}

// Implementasi 2: Xendit
type Xendit struct{}
func (x Xendit) Bayar(jumlah int) string {
    return fmt.Sprintf("Bayar Rp%d via Xendit", jumlah)
}

// Dependency Injection sederhana (mirip Service Container Laravel)
func ProsesCheckout(pg PaymentGateway, total int) {
    fmt.Println(pg.Bayar(total))
}`;

export const M3_INIT_PS = `cd "E:\\Novinaldi\\Belajar Golang\\02-latihan-mandiri\\latihan-03-struct-interface"
go mod init latihan-oop-go`;

export const M3_PRAKTIKUM_PART1 = `package main

import "fmt"

// BaseEntity mirip BaseModel di Laravel
type BaseEntity struct {
    ID uint
}

// Order men-embed BaseEntity (Composition, bukan Inheritance)
type Order struct {
    BaseEntity
    Customer string
    Total    int
    Status   string
}

// NewOrder adalah constructor convention di Go
func NewOrder(id uint, customer string, total int) *Order {
    return &Order{
        BaseEntity: BaseEntity{ID: id},
        Customer:   customer,
        Total:      total,
        Status:     "PENDING",
    }
}

// TandaiLunas memakai pointer receiver (*Order) agar mengubah struct asli
func (o *Order) TandaiLunas() {
    o.Status = "PAID"
}`;

export const M3_PRAKTIKUM_PART2 = `// Kontrak Interface (tanpa keyword implements!)
type Notifier interface {
    Kirim(pesan string) string
}

type EmailNotifier struct{}
func (e EmailNotifier) Kirim(pesan string) string {
    return "[EMAIL] " + pesan
}

type WhatsAppNotifier struct{}
func (w WhatsAppNotifier) Kirim(pesan string) string {
    return "[WHATSAPP] " + pesan
}

// Dependency Injection sederhana gaya Go
func SelesaikanOrder(o *Order, n Notifier) {
    o.TandaiLunas()
    pesan := fmt.Sprintf("Order #%d atas nama %s sebesar Rp%d telah LUNAS.",
        o.ID, o.Customer, o.Total)
    fmt.Printf("Order #%d (%s) - Status: %s\\n", o.ID, o.Customer, o.Status)
    fmt.Println(n.Kirim(pesan))
}

func main() {
    order1 := NewOrder(101, "Novinaldi", 250000)
    SelesaikanOrder(order1, EmailNotifier{})

    order2 := NewOrder(102, "Budi", 150000)
    SelesaikanOrder(order2, WhatsAppNotifier{})
}`;

export const M3_TERMINAL_OUTPUT = `PS E:\\...\\latihan-03-struct-interface> go run .
Order #101 (Novinaldi) - Status: PAID
[EMAIL] Order #101 atas nama Novinaldi sebesar Rp250000 telah LUNAS.
Order #102 (Budi) - Status: PAID
[WHATSAPP] Order #102 atas nama Budi sebesar Rp150000 telah LUNAS.`;

export const M3_PHP8_FULL_CONVERSION = `<?php
class BaseEntity {
    public int $id;
    public function __construct(int $id) { $this->id = $id; }
}

class Order extends BaseEntity {
    public string $customer;
    public int $total;
    public string $status;

    public function __construct(int $id, string $customer, int $total) {
        parent::__construct($id);
        $this->customer = $customer;
        $this->total = $total;
        $this->status = "PENDING";
    }
    public function tandaiLunas(): void { $this->status = "PAID"; }
}

interface Notifier {
    public function kirim(string $pesan): string;
}

class EmailNotifier implements Notifier {
    public function kirim(string $pesan): string { return "[EMAIL] " . $pesan; }
}
class WhatsAppNotifier implements Notifier {
    public function kirim(string $pesan): string { return "[WHATSAPP] " . $pesan; }
}

function selesaikanOrder(Order $o, Notifier $n): void {
    $o->tandaiLunas();
    $pesan = sprintf("Order #%d atas nama %s sebesar Rp%d telah LUNAS.",
        $o->id, $o->customer, $o->total);
    printf("Order #%d (%s) - Status: %s\\n", $o->id, $o->customer, $o->status);
    echo $n->kirim($pesan) . "\\n";
}

$order1 = new Order(101, "Novinaldi", 250000);
selesaikanOrder($order1, new EmailNotifier());
$order2 = new Order(102, "Budi", 150000);
selesaikanOrder($order2, new WhatsAppNotifier());`;

export const M3_TUGAS_EXTRA_CODE = `// Tugas 2: Coba hapus tanda * lalu jalankan go run .
// func (o Order) TandaiLunas() { o.Status = "PAID" } // Status tetap PENDING!

// Tugas 3: Tambahkan SMSNotifier (tanpa ubah SelesaikanOrder)
type SMSNotifier struct{}
func (s SMSNotifier) Kirim(pesan string) string {
    return "[SMS] " + pesan
}
order3 := NewOrder(103, "Siti", 95000)
SelesaikanOrder(order3, SMSNotifier{})`;
