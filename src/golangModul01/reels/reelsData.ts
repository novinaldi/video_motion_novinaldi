import { GoPhaseId, GoPoseId } from "../constants/golangConfig";
import { GoTransitionKind } from "../constants/golangLessonsData";

export interface GoReelsSceneDef {
  id: number;
  phase: GoPhaseId;
  badge: string;
  title: string;
  subtitle: string;
  pose: GoPoseId;
  layoutMode: "hero" | "dock";
  transitionKind: GoTransitionKind;
  highlightKeywords: string[];
}

export const GO_REELS_SCENES: GoReelsSceneDef[] = [
  {
    id: 1,
    phase: "foundation",
    badge: "GO MODUL 01 • REELS",
    title: "Belajar Golang Dari Nol!",
    subtitle: "Instalasi mandiri & mindset PHP ke Go 1.27",
    pose: "greeting",
    layoutMode: "hero",
    transitionKind: "cube",
    highlightKeywords: ["Novinaldi", "Go", "Modul"],
  },
  {
    id: 2,
    phase: "install",
    badge: "MINDSET LARAVEL → GO",
    title: "Modal PHP Tetap Berguna!",
    subtitle: "Paham HTTP, Routing, ORM, MVC & OOP",
    pose: "explaining",
    layoutMode: "dock",
    transitionKind: "flip",
    highlightKeywords: ["PHP", "Laravel", "HTTP", "Routing", "Middleware", "ORM", "MVC", "OOP"],
  },
  {
    id: 3,
    phase: "editor",
    badge: "SETUP EDITOR",
    title: "Rekomendasi: Zed IDE",
    subtitle: "Ringan, cepat & integrasi LSP Go built-in",
    pose: "coding",
    layoutMode: "dock",
    transitionKind: "cube",
    highlightKeywords: ["Zed", "IDE", "Language", "Server", "Protocol", "Go"],
  },
  {
    id: 4,
    phase: "practice",
    badge: "BUILD BINARY MANDIRI",
    title: "Compile ke .exe Native!",
    subtitle: "Jalankan cepat dengan go build & PowerShell",
    pose: "coding",
    layoutMode: "dock",
    transitionKind: "slide",
    highlightKeywords: ["go", "build", "latihan", "hello", "exe"],
  },
  {
    id: 5,
    phase: "closing",
    badge: "MODUL 01 SELESAI",
    title: "Siap Praktik Golang?",
    subtitle: "Tonton versi lengkapnya bersama Novinaldi!",
    pose: "success",
    layoutMode: "hero",
    transitionKind: "fade",
    highlightKeywords: ["Novinaldi", "profil", "Go", "berikutnya"],
  },
];
