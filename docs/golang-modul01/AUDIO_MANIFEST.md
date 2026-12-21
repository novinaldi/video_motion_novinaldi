# Panduan Voice-Over Go Modul 01 (9 Scene Padat ~15 Menit)

## 1. Daftar File Audio yang Dibutuhkan
Simpan 9 file audio hasil rekaman / TTS Anda di folder `public/audio/golang_modul01/` dengan nama **tepat** berikut (format `.mp3` atau `.wav`, jangan ganda untuk nomor yang sama):

| File Audio | Naskah Sumber | Materi |
| :--- | :--- | :--- |
| `voice1.mp3` | `public/audio/golang_modul01/voice1.txt` | Pembukaan & Target Modul 01 |
| `voice2.mp3` | `public/audio/golang_modul01/voice2.txt` | Dari PHP/Laravel Menuju Go & Goravel |
| `voice3.mp3` | `public/audio/golang_modul01/voice3.txt` | Mindset Compiled, Runtime & 3 Konsep Kunci |
| `voice4.mp3` | `public/audio/golang_modul01/voice4.txt` | Instalasi Mandiri Go di Windows & Verifikasi |
| `voice5.mp3` | `public/audio/golang_modul01/voice5.txt` | Memahami PATH, GOROOT, GOPATH & GOBIN |
| `voice6.mp3` | `public/audio/golang_modul01/voice6.txt` | Setup Zed IDE & Alternatif Visual Studio Code |
| `voice7.mp3` | `public/audio/golang_modul01/voice7.txt` | 6 Perintah CLI Dasar & Inisialisasi Modul |
| `voice8.mp3` | `public/audio/golang_modul01/voice8.txt` | Praktikum 01 — Menulis & Menjalankan `main.go` |
| `voice9.mp3` | `public/audio/golang_modul01/voice9.txt` | Tugas Mandiri Mahasiswa & Penutup |

> **Catatan**: Jangan menambahkan musik/SFX langsung ke dalam file `voice1.mp3..voice9.mp3`, karena Remotion sudah memadukan **BGM Ambient Tech super pelan (`bgm_golang_ambient.wav`)** dan **SFX transisi 3D modern (`sfx_glass_whoosh.wav`, `sfx_soft_pop.wav`, `sfx_code_chime.wav`)** secara otomatis dengan mixing presisi.

---

## 2. Sinkronisasi & Render Setelah Audio Dimasukkan

1. **Perbarui durasi & subtitle sinkron otomatis**:
   ```powershell
   npm run prepare:golang-audio
   ```
   Perintah ini membaca durasi asli setiap `voice1..9.mp3`, menghitung ulang `stepWeights` per paragraf, dan menyelaraskan `wordTimings` di `src/golangModul01/constants/golangSubtitles.json`.
2. **Preview di Remotion Studio**:
   ```powershell
   npm run dev:golang-modul01
   ```
3. **Render Final Full HD 1920×1080 @ 30fps**:
   ```powershell
   npm run render:golang-modul01
   ```
   Output tersimpan ke `out/golang-modul01.mp4`.
