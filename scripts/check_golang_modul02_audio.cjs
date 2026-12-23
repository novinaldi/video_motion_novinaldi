const fs = require('node:fs');
const path = require('node:path');

const folder = path.join(__dirname, '..', 'public', 'audio', 'golang_modul02');
const files = fs.existsSync(folder) ? fs.readdirSync(folder) : [];
let failed = false;

for (let id = 1; id <= 8; id++) {
  const matches = files.filter((name) =>
    new RegExp(`^voice${id}\\.(mp3|wav)$`, 'i').test(name),
  );
  if (
    matches.length !== 1 ||
    fs.statSync(path.join(folder, matches[0])).size === 0
  ) {
    console.error(
      `voice${id}: perlu tepat satu file MP3/WAV yang tidak kosong (ditemukan ${matches.length}).`,
    );
    failed = true;
  }
}

if (failed) {
  process.exitCode = 1;
} else {
  console.log('8 file voice Modul 02 (voice1..voice8) tersedia dan siap dirender.');
}
