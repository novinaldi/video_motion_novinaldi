const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "audio", "golang_modul03");
const missing = [];
const dupes = [];

for (let i = 1; i <= 9; i++) {
  const mp3 = path.join(dir, `voice${i}.mp3`);
  const wav = path.join(dir, `voice${i}.wav`);
  const hasMp3 = fs.existsSync(mp3);
  const hasWav = fs.existsSync(wav);
  if (!hasMp3 && !hasWav) missing.push(`voice${i}.(mp3|wav)`);
  if (hasMp3 && hasWav) dupes.push(`voice${i}.mp3 & voice${i}.wav`);
}

if (dupes.length > 0) {
  console.error("Ditemukan file audio ganda:", dupes.join(", "));
  process.exit(1);
}

if (missing.length > 0) {
  console.error("File voice Modul 03 belum lengkap:", missing.join(", "));
  console.error("Letakkan voice1.mp3..voice9.mp3 di:", dir);
  process.exit(1);
}

console.log("9 file voice Modul 03 (voice1..voice9) tersedia dan siap dirender.");
