import { M3PhaseId } from "../constants/modul03Config";

export type M3ReelsVariant =
  | "hook-oop"
  | "struct-vs-class"
  | "pointer-intro"
  | "implicit-iface"
  | "closing-cta";

export interface M3ReelsSceneDef {
  id: number;
  phase: M3PhaseId;
  badge: string;
  title: string;
  highlightKeywords: string[];
  variant: M3ReelsVariant;
  layoutMode: "hero" | "focus";
  threeShape: "cube" | "blocks" | "rings" | "shield" | "trophy";
  transitionKind: "cube" | "flip" | "slide" | "fade";
  typingActive?: boolean;
  rackZoom: number;
  rackStrength: number;
}

export const M3_REELS_SCENES: M3ReelsSceneDef[] = [
  {
    id: 1,
    phase: "intro",
    badge: "GO MODUL 03 • OOP PHP → GO",
    title: "Dari OOP PHP\nke Cara Go!",
    highlightKeywords: ["Novinaldi", "Modul", "03", "PHP", "Laravel", "Go"],
    variant: "hook-oop",
    layoutMode: "hero",
    threeShape: "cube",
    transitionKind: "cube",
    rackZoom: 1.0,
    rackStrength: 0,
  },
  {
    id: 2,
    phase: "struct",
    badge: "01 • STRUCT VS CLASS",
    title: "Tanpa Keyword class!\nPakai type User struct",
    highlightKeywords: ["class", "type", "User", "struct", "Name", "email"],
    variant: "struct-vs-class",
    layoutMode: "focus",
    threeShape: "blocks",
    transitionKind: "flip",
    typingActive: true,
    rackZoom: 1.04,
    rackStrength: 0.7,
  },
  {
    id: 3,
    phase: "pointer",
    badge: "02 • POINTER (& DAN *)",
    title: "Pass by Value vs\nPointer *User",
    highlightKeywords: ["salinan", "pass", "value", "eksplisit", "Pointer"],
    variant: "pointer-intro",
    layoutMode: "focus",
    threeShape: "rings",
    transitionKind: "slide",
    typingActive: true,
    rackZoom: 1.04,
    rackStrength: 0.75,
  },
  {
    id: 4,
    phase: "interface",
    badge: "03 • IMPLICIT INTERFACE",
    title: "Tanpa implements!\nOtomatis Penuhi Kontrak",
    highlightKeywords: ["PHP", "Laravel", "implements", "Go", "interface"],
    variant: "implicit-iface",
    layoutMode: "focus",
    threeShape: "shield",
    transitionKind: "flip",
    rackZoom: 1.04,
    rackStrength: 0.55,
  },
  {
    id: 5,
    phase: "closing",
    badge: "MODUL 03 • NOVINALDI",
    title: "Siap Melangkah ke\nGoravel & Go OOP!",
    highlightKeywords: ["OOP", "Struct", "Pointer", "kunjungi", "channel", "Novinaldi"],
    variant: "closing-cta",
    layoutMode: "hero",
    threeShape: "trophy",
    transitionKind: "fade",
    rackZoom: 1.0,
    rackStrength: 0,
  },
];

export const M3_REELS_PHP_CLASS = `class User {
    public string $name;
    private string $email;
}`;

export const M3_REELS_GO_STRUCT = `type User struct {
    Name  string // Public (Kapital)
    email string // Private (kecil)
}`;

export const M3_REELS_POINTER = `func (u *User) UbahNama(nama string) {
    u.Name = nama // ubah data asli!
}

user := NewUser("Budi", "budi@mail.com")
user.UbahNama("Novinaldi")`;

export const M3_REELS_PHP_IFACE = `class Midtrans implements PaymentGateway {
    public function bayar($total) { ... }
}`;

export const M3_REELS_GO_IFACE = `type PaymentGateway interface {
    Bayar(jumlah int) string
}
type Midtrans struct{} // tanpa implements!
func (m Midtrans) Bayar(j int) string {
    return fmt.Sprintf("Rp%d", j)
}`;
