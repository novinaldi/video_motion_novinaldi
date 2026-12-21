const fs = require('node:fs');
const path = require('node:path');

const folder = path.join(__dirname, '..', 'public', 'audio', 'golang_modul01');
const files = fs.existsSync(folder) ? fs.readdirSync(folder) : [];
let failed = false;

for (let id = 1; id <= 9; id++) {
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
  console.log(
    '9 file voice (voice1..voice9) tersedia dan siap dirender.',
  );
}
