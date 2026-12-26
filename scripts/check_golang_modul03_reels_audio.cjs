const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "audio", "golang_modul03", "reels");
const missing = [];

for (let i = 1; i <= 4; i++) {
  if (!fs.existsSync(path.join(dir, `reels_${i}.mp3`)) && !fs.existsSync(path.join(dir, `reels_${i}.wav`))) {
    missing.push(`reels_${i}.mp3`);
  }
}

const hasCtaMp3 = fs.existsSync(path.join(dir, "reels_cta.mp3"));
const hasCtaWav = fs.existsSync(path.join(dir, "reels_cta.wav"));
if (!hasCtaMp3 && !hasCtaWav) {
  missing.push("reels_cta.(mp3|wav)");
}
if (hasCtaMp3 && hasCtaWav) {
  console.error("Ditemukan audio CTA ganda (reels_cta.mp3 dan reels_cta.wav). Pilih salah satu saja.");
  process.exit(1);
}

if (missing.length > 0) {
  console.error("Audio Modul 03 Reels belum lengkap:", missing.join(", "));
  console.error("Letakkan file voice CTA Anda di:", path.join(dir, "reels_cta.mp3"));
  process.exit(1);
}

console.log("Semua 5 audio Modul 03 Reels (reels_1..4 + reels_cta) lengkap dan siap dirender!");
