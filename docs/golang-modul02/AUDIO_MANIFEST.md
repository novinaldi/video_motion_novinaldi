# Panduan Penempatan Voice-Over — Go Modul 02

## 1. Lokasi Penyimpanan File Audio
Simpan 8 file rekaman / TTS Anda di folder:
```
F:\video_remotion\public\audio\golang_modul02\
```
Gunakan nama file yang **persis sama** (format `.mp3` atau `.wav`, satu file saja per nomor):

| File Audio | Naskah Sumber | Materi Scene |
| :--- | :--- | :--- |
| `voice1.mp3` | `voice1.txt` | Pembukaan Modul 02 & Peta Materi |
| `voice2.mp3` | `voice2.txt` | Variabel, Konstanta & Zero Values (PHP vs Go) |
| `voice3.mp3` | `voice3.txt` | 4 Tipe Data Utama di Go (`int/uint`, `float64`, `string`, `bool`) |
| `voice4.mp3` | `voice4.txt` | Control Flow: `if`, `switch` & Loop `for` |
| `voice5.mp3` | `voice5.txt` | Function, Multiple Return, Error Tanpa `try-catch` & `defer` |
| `voice6.mp3` | `voice6.txt` | Praktikum 02 (Bag. 1): `go mod init` & Fungsi `hitungDiskon` |
| `voice7.mp3` | `voice7.txt` | Praktikum 02 (Bag. 2): `func main()` & Output `go run .` |
| `voice8.mp3` | `voice8.txt` | Tugas Mandiri Mahasiswa & Penutup menuju Modul 03 |

> **Penting**: Rekam suara **murni tanpa musik/SFX**, karena Remotion otomatis memadukan **BGM Ambient Tech super pelan (`bgm_modul02_ambient.wav`)**, **SFX transisi 3D (`sfx_glass_whoosh.wav`, `sfx_code_chime.wav`)**, dan **SFX ketikan mekanikal super lirih (`sfx_mech_typing.wav`)** saat adegan live-typing kode.

---

## 2. Perintah Setelah Ke-8 Audio Dimasukkan

1. **Sinkronkan durasi asli audio & subtitle**:
   ```powershell
   npm run prepare:golang-modul02
   ```
2. **Preview interaktif di Remotion Studio**:
   ```powershell
   npm run dev:golang-modul02
   ```
3. **Render video final `1920 × 1080 @ 60 fps` ke `out/golang-modul02.mp4`**:
   ```powershell
   npm run render:golang-modul02
   ```
