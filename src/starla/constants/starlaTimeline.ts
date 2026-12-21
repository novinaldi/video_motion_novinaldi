export type PhpTokenKind =
  | "keyword"
  | "className"
  | "method"
  | "variable"
  | "string"
  | "number"
  | "comment"
  | "operator"
  | "plain";

export interface PhpToken {
  text: string;
  kind: PhpTokenKind;
}

export interface StarlaCodeLine {
  lineNumber: number;
  startSec: number;
  endSec: number;
  tokens: PhpToken[];
  badgePop?: {
    label: string;
    tone: "emerald" | "rose" | "amber" | "teal";
  };
}

export interface StarlaWordTiming {
  word: string;
  startSec: number;
  endSec: number;
  highlight?: boolean;
}

export interface StarlaLyricPhrase {
  id: string;
  sectionTag: string;
  startSec: number;
  endSec: number;
  words: StarlaWordTiming[];
}

const k = (text: string): PhpToken => ({ text, kind: "keyword" });
const c = (text: string): PhpToken => ({ text, kind: "className" });
const m = (text: string): PhpToken => ({ text, kind: "method" });
const v = (text: string): PhpToken => ({ text, kind: "variable" });
const s = (text: string): PhpToken => ({ text, kind: "string" });
const n = (text: string): PhpToken => ({ text, kind: "number" });
const cm = (text: string): PhpToken => ({ text, kind: "comment" });
const op = (text: string): PhpToken => ({ text, kind: "operator" });
const p = (text: string): PhpToken => ({ text, kind: "plain" });

/**
 * Baris kode PHP / Laravel yang diketik secara real-time mengikuti alur lagu starla.MP3.
 * Setiap baris dijaga <= 51 karakter agar pas sempurna di frame 9:16 tanpa wrap.
 */
export const STARLA_CODE_LINES: StarlaCodeLine[] = [
  {
    lineNumber: 1,
    startSec: 0.5,
    endSec: 1.35,
    tokens: [k("<?php")],
  },
  {
    lineNumber: 2,
    startSec: 1.4,
    endSec: 1.5,
    tokens: [],
  },
  {
    lineNumber: 3,
    startSec: 1.55,
    endSec: 3.45,
    tokens: [
      k("namespace "),
      c("App"),
      op("\\"),
      c("Services"),
      op("\\"),
      c("Love"),
      op(";"),
    ],
  },
  {
    lineNumber: 4,
    startSec: 3.5,
    endSec: 3.6,
    tokens: [],
  },
  {
    lineNumber: 5,
    startSec: 3.65,
    endSec: 5.55,
    tokens: [
      k("use "),
      c("App\\Models\\"),
      op("{"),
      c("Memory"),
      op(", "),
      c("Heart"),
      op("};"),
    ],
  },
  {
    lineNumber: 6,
    startSec: 5.65,
    endSec: 7.35,
    tokens: [k("use "), c("App\\Mail\\SuratCinta"), op(";")],
  },
  {
    lineNumber: 7,
    startSec: 7.45,
    endSec: 9.75,
    tokens: [
      k("use "),
      c("Illuminate\\Support\\"),
      op("{"),
      c("Collection"),
      op(", "),
      c("Str"),
      op("};"),
    ],
  },
  {
    lineNumber: 8,
    startSec: 9.85,
    endSec: 12.1,
    tokens: [
      k("use "),
      c("Illuminate\\Support\\Facades\\"),
      op("{"),
      c("DB"),
      op(", "),
      c("Mail"),
      op("};"),
    ],
  },
  {
    lineNumber: 9,
    startSec: 12.15,
    endSec: 12.25,
    tokens: [],
  },
  {
    lineNumber: 10,
    startSec: 12.3,
    endSec: 13.45,
    tokens: [k("class "), c("SuratCintaUntukStarla")],
  },
  {
    lineNumber: 11,
    startSec: 13.5,
    endSec: 13.7,
    tokens: [op("{")],
  },
  {
    lineNumber: 12,
    startSec: 13.75,
    endSec: 14.3,
    tokens: [
      p("    "),
      k("public function "),
      m("compose"),
      op("("),
      k("string "),
      v("$starla"),
      op(")"),
    ],
  },
  {
    lineNumber: 13,
    startSec: 14.32,
    endSec: 14.42,
    tokens: [p("    "), op("{")],
  },

  // Verse 1A: "Kutuliskan kenangan tentang / Caraku menemukan dirimu" (14.45s - 22.8s)
  {
    lineNumber: 14,
    startSec: 14.45,
    endSec: 16.0,
    tokens: [p("        "), cm("// Kutuliskan kenangan tentang...")],
  },
  {
    lineNumber: 15,
    startSec: 16.05,
    endSec: 18.25,
    tokens: [
      p("        "),
      v("$memory"),
      op(" = "),
      c("Memory"),
      op("::"),
      m("create"),
      op("(["),
    ],
  },
  {
    lineNumber: 16,
    startSec: 18.45,
    endSec: 20.95,
    tokens: [
      p("            "),
      s("'story'"),
      op(" => "),
      s("'Menemukan dirimu'"),
      op(","),
    ],
  },
  {
    lineNumber: 17,
    startSec: 21.0,
    endSec: 22.25,
    tokens: [
      p("            "),
      s("'found'"),
      op(" => "),
      k("true"),
      op(","),
    ],
  },
  {
    lineNumber: 18,
    startSec: 22.3,
    endSec: 22.9,
    tokens: [p("        "), op("]);")],
    badgePop: {
      label: "Memory::create() Saved",
      tone: "teal",
    },
  },

  // Verse 1B: "Tentang apa yang membuatku mudah / Berikan hatiku padamu" (24.1s - 32.3s)
  {
    lineNumber: 19,
    startSec: 24.1,
    endSec: 25.95,
    tokens: [p("        "), cm("// Apa yang membuatku mudah...")],
  },
  {
    lineNumber: 20,
    startSec: 26.0,
    endSec: 27.95,
    tokens: [
      p("        "),
      v("$heart"),
      op(" = "),
      c("Heart"),
      op("::"),
      m("findOrFail"),
      op("("),
      s("'mine'"),
      op(");"),
    ],
  },
  {
    lineNumber: 21,
    startSec: 28.05,
    endSec: 30.1,
    tokens: [
      p("        "),
      v("$heart"),
      op("->"),
      m("transferTo"),
      op("("),
      v("$starla"),
      op(")"),
    ],
  },
  {
    lineNumber: 22,
    startSec: 30.15,
    endSec: 31.45,
    tokens: [p("              "), op("->"), m("withoutHesitation"), op("()")],
  },
  {
    lineNumber: 23,
    startSec: 31.5,
    endSec: 32.35,
    tokens: [p("              "), op("->"), m("save"), op("();")],
    badgePop: {
      label: "Heart Transferred to Starla",
      tone: "rose",
    },
  },

  // Pre-Chorus A: "Takkan habis sejuta lagu / Untuk menceritakan cantikmu" (33.65s - 41.8s)
  {
    lineNumber: 24,
    startSec: 33.65,
    endSec: 35.4,
    tokens: [p("        "), cm("// Takkan habis sejuta lagu...")],
  },
  {
    lineNumber: 25,
    startSec: 35.45,
    endSec: 37.4,
    tokens: [
      p("        "),
      v("$songs"),
      op(" = "),
      c("Collection"),
      op("::"),
      m("times"),
      op("("),
      n("1_000_000"),
      op(");"),
    ],
  },
  {
    lineNumber: 26,
    startSec: 37.65,
    endSec: 39.6,
    tokens: [
      p("        "),
      v("$songs"),
      op("->"),
      m("each"),
      op("("),
      k("fn "),
      op("("),
      v("$song"),
      op(") =>"),
    ],
  },
  {
    lineNumber: 27,
    startSec: 39.65,
    endSec: 41.4,
    tokens: [
      p("            "),
      v("$song"),
      op("->"),
      m("describe"),
      op("("),
      v("$starla"),
      op(", "),
      s("'cantik'"),
      op(")"),
    ],
  },
  {
    lineNumber: 28,
    startSec: 41.45,
    endSec: 41.9,
    tokens: [p("        "), op(");")],
  },

  // Pre-Chorus B: "Kan teramat panjang puisi / 'Tuk menyuratkan cinta ini" (43.25s - 51.2s)
  {
    lineNumber: 29,
    startSec: 43.25,
    endSec: 45.0,
    tokens: [p("        "), cm("// Kan teramat panjang puisi...")],
  },
  {
    lineNumber: 30,
    startSec: 45.05,
    endSec: 47.0,
    tokens: [
      p("        "),
      v("$poem"),
      op(" = "),
      c("Str"),
      op("::"),
      m("of"),
      op("("),
      s("'Cinta ini'"),
      op(")"),
    ],
  },
  {
    lineNumber: 31,
    startSec: 47.2,
    endSec: 49.0,
    tokens: [p("            "), op("->"), m("repeat"), op("("), c("PHP_INT_MAX"), op(");")],
  },
  {
    lineNumber: 32,
    startSec: 49.05,
    endSec: 50.3,
    tokens: [
      p("        "),
      c("Mail"),
      op("::"),
      m("to"),
      op("("),
      v("$starla"),
      op(")->"),
      m("send"),
      op("("),
    ],
  },
  {
    lineNumber: 33,
    startSec: 50.35,
    endSec: 51.15,
    tokens: [
      p("            "),
      k("new "),
      c("SuratCinta"),
      op("("),
      v("$poem"),
      op(")"),
    ],
  },
  {
    lineNumber: 34,
    startSec: 51.16,
    endSec: 51.25,
    tokens: [p("        "), op(");")],
    badgePop: {
      label: "SuratCinta Queued via Mail",
      tone: "amber",
    },
  },

  // Chorus: "Telah habis sudah cinta ini / Tak lagi tersisa untuk dunia /
  //          Kar'na t'lah kuhabiskan / Sisa cintaku hanya untukmu" (51.25s - 71.8s)
  {
    lineNumber: 35,
    startSec: 51.28,
    endSec: 53.65,
    tokens: [p("        "), cm("// Telah habis sudah cinta ini...")],
  },
  {
    lineNumber: 36,
    startSec: 53.7,
    endSec: 55.65,
    tokens: [
      p("        "),
      c("DB"),
      op("::"),
      m("transaction"),
      op("("),
      k("function "),
      op("() "),
      k("use "),
      op("("),
      v("$starla"),
      op(") {"),
    ],
  },
  {
    lineNumber: 37,
    startSec: 55.75,
    endSec: 58.1,
    tokens: [
      p("            "),
      c("Heart"),
      op("::"),
      m("where"),
      op("("),
      s("'for'"),
      op(", "),
      s("'world'"),
      op(")"),
    ],
  },
  {
    lineNumber: 38,
    startSec: 58.15,
    endSec: 60.5,
    tokens: [
      p("                 "),
      op("->"),
      m("update"),
      op("(["),
      s("'remaining'"),
      op(" => "),
      n("0"),
      op("]);"),
    ],
  },
  {
    lineNumber: 39,
    startSec: 60.65,
    endSec: 62.2,
    tokens: [p("            "), cm("// Kar'na t'lah kuhabiskan...")],
  },
  {
    lineNumber: 40,
    startSec: 62.25,
    endSec: 64.25,
    tokens: [p("            "), v("$this"), op("->"), m("spendAllLove"), op("();")],
  },
  {
    lineNumber: 41,
    startSec: 64.35,
    endSec: 66.2,
    tokens: [
      p("            "),
      k("return "),
      m("response"),
      op("()->"),
      m("json"),
      op("(["),
    ],
  },
  {
    lineNumber: 42,
    startSec: 66.25,
    endSec: 68.75,
    tokens: [
      p("                "),
      s("'love'"),
      op(" => "),
      s("'Hanya untukmu'"),
      op(","),
    ],
  },
  {
    lineNumber: 43,
    startSec: 68.8,
    endSec: 70.1,
    tokens: [
      p("                "),
      s("'for'"),
      op(" => "),
      v("$starla"),
      op(","),
    ],
  },
  {
    lineNumber: 44,
    startSec: 69.8,
    endSec: 70.25,
    tokens: [p("            "), op("], "), n("200"), op(");")],
  },
  {
    lineNumber: 45,
    startSec: 70.3,
    endSec: 70.55,
    tokens: [p("        "), op("});")],
  },
  {
    lineNumber: 46,
    startSec: 70.6,
    endSec: 70.85,
    tokens: [p("    "), op("}")],
  },
  {
    lineNumber: 47,
    startSec: 70.9,
    endSec: 71.15,
    tokens: [op("}")],
    badgePop: {
      label: "200 OK • Hanya Untukmu",
      tone: "emerald",
    },
  },
];

/**
 * Lirik tersinkronisasi per kata dengan timestamps aktual dari starla.MP3.
 */
export const STARLA_LYRICS: StarlaLyricPhrase[] = [
  {
    id: "intro",
    sectionTag: "INTRO • GITAR AKUSTIK",
    startSec: 0,
    endSec: 14.35,
    words: [
      { word: "Surat", startSec: 0.4, endSec: 3.5, highlight: true },
      { word: "Cinta", startSec: 3.5, endSec: 6.8, highlight: true },
      { word: "Untuk", startSec: 6.8, endSec: 9.8 },
      { word: "Starla", startSec: 9.8, endSec: 14.35, highlight: true },
    ],
  },
  {
    id: "v1-1",
    sectionTag: "VERSE 1",
    startSec: 14.35,
    endSec: 18.35,
    words: [
      { word: "Kutuliskan", startSec: 14.45, endSec: 15.8, highlight: true },
      { word: "kenangan", startSec: 15.8, endSec: 17.0, highlight: true },
      { word: "tentang", startSec: 17.0, endSec: 18.35 },
    ],
  },
  {
    id: "v1-2",
    sectionTag: "VERSE 1",
    startSec: 18.35,
    endSec: 23.95,
    words: [
      { word: "Caraku", startSec: 18.5, endSec: 19.6 },
      { word: "menemukan", startSec: 19.6, endSec: 21.1, highlight: true },
      { word: "dirimu", startSec: 21.1, endSec: 23.95, highlight: true },
    ],
  },
  {
    id: "v1-3",
    sectionTag: "VERSE 1",
    startSec: 23.95,
    endSec: 28.0,
    words: [
      { word: "Tentang", startSec: 24.15, endSec: 24.9 },
      { word: "apa", startSec: 24.9, endSec: 25.4 },
      { word: "yang", startSec: 25.4, endSec: 25.8 },
      { word: "membuatku", startSec: 25.8, endSec: 27.0 },
      { word: "mudah", startSec: 27.0, endSec: 28.0, highlight: true },
    ],
  },
  {
    id: "v1-4",
    sectionTag: "VERSE 1",
    startSec: 28.0,
    endSec: 33.45,
    words: [
      { word: "Berikan", startSec: 28.1, endSec: 29.4, highlight: true },
      { word: "hatiku", startSec: 29.4, endSec: 30.7, highlight: true },
      { word: "padamu", startSec: 30.7, endSec: 33.45, highlight: true },
    ],
  },
  {
    id: "pc-1",
    sectionTag: "PRE-CHORUS",
    startSec: 33.45,
    endSec: 37.55,
    words: [
      { word: "Takkan", startSec: 33.7, endSec: 34.4 },
      { word: "habis", startSec: 34.4, endSec: 35.1 },
      { word: "sejuta", startSec: 35.1, endSec: 36.2, highlight: true },
      { word: "lagu", startSec: 36.2, endSec: 37.55, highlight: true },
    ],
  },
  {
    id: "pc-2",
    sectionTag: "PRE-CHORUS",
    startSec: 37.55,
    endSec: 43.1,
    words: [
      { word: "Untuk", startSec: 37.7, endSec: 38.4 },
      { word: "menceritakan", startSec: 38.4, endSec: 40.1 },
      { word: "cantikmu", startSec: 40.1, endSec: 43.1, highlight: true },
    ],
  },
  {
    id: "pc-3",
    sectionTag: "PRE-CHORUS",
    startSec: 43.1,
    endSec: 47.15,
    words: [
      { word: "Kan", startSec: 43.3, endSec: 43.9 },
      { word: "teramat", startSec: 43.9, endSec: 44.8 },
      { word: "panjang", startSec: 44.8, endSec: 45.8, highlight: true },
      { word: "puisi", startSec: 45.8, endSec: 47.15, highlight: true },
    ],
  },
  {
    id: "pc-4",
    sectionTag: "PRE-CHORUS",
    startSec: 47.15,
    endSec: 51.2,
    words: [
      { word: "'Tuk", startSec: 47.25, endSec: 47.7 },
      { word: "menyuratkan", startSec: 47.7, endSec: 49.0, highlight: true },
      { word: "cinta", startSec: 49.0, endSec: 50.1, highlight: true },
      { word: "ini", startSec: 50.1, endSec: 51.2 },
    ],
  },
  {
    id: "ch-1",
    sectionTag: "CHORUS",
    startSec: 51.2,
    endSec: 55.7,
    words: [
      { word: "Telah", startSec: 51.25, endSec: 51.8 },
      { word: "habis", startSec: 51.8, endSec: 52.5, highlight: true },
      { word: "sudah", startSec: 52.5, endSec: 53.9 },
      { word: "cinta", startSec: 54.05, endSec: 54.85, highlight: true },
      { word: "ini", startSec: 54.85, endSec: 55.7 },
    ],
  },
  {
    id: "ch-2",
    sectionTag: "CHORUS",
    startSec: 55.7,
    endSec: 60.55,
    words: [
      { word: "Tak", startSec: 55.75, endSec: 56.2 },
      { word: "lagi", startSec: 56.2, endSec: 56.7 },
      { word: "tersisa", startSec: 56.7, endSec: 57.7, highlight: true },
      { word: "untuk", startSec: 57.7, endSec: 58.6 },
      { word: "dunia", startSec: 58.6, endSec: 60.55, highlight: true },
    ],
  },
  {
    id: "ch-3",
    sectionTag: "CHORUS",
    startSec: 60.55,
    endSec: 64.25,
    words: [
      { word: "Kar'na", startSec: 60.65, endSec: 61.5 },
      { word: "t'lah", startSec: 61.5, endSec: 62.1 },
      { word: "kuhabiskan", startSec: 62.1, endSec: 64.25, highlight: true },
    ],
  },
  {
    id: "ch-4",
    sectionTag: "CHORUS",
    startSec: 64.25,
    endSec: 70.5,
    words: [
      { word: "Sisa", startSec: 64.35, endSec: 65.1 },
      { word: "cintaku", startSec: 65.1, endSec: 66.6, highlight: true },
      { word: "hanya", startSec: 66.7, endSec: 67.6, highlight: true },
      { word: "untukmu...", startSec: 67.6, endSec: 70.5, highlight: true },
    ],
  },
  {
    id: "outro",
    sectionTag: "OUTRO • LARAVEL RESPONSE 200",
    startSec: 70.5,
    endSec: 73.1,
    words: [
      { word: "Hanya", startSec: 70.5, endSec: 71.2, highlight: true },
      { word: "untukmu", startSec: 71.2, endSec: 72.1, highlight: true },
      { word: "—", startSec: 72.1, endSec: 72.4 },
      { word: "Starla", startSec: 72.4, endSec: 73.1, highlight: true },
    ],
  },
];
