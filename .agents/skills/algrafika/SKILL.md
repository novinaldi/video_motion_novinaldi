---
name: algrafika
description: >-
  Guides 3D stylized/clay motion design and character presentation inspired by
  Algrafika Blender aesthetics for Remotion and visual storytelling videos. Use
  this skill whenever the user asks for "algrafika" style, 3D stylized clay
  characters, smooth 3D transitions, volumetric isometric UI stages, or 9:16
  educational presenter videos.
---

# Algrafika 3D Stylized Motion Skill

Gaya **Algrafika** memadukan estetika karakter & prop **3D Blender Stylized / Clay** yang ramah, bersih, dan cerah dengan teknik kamera & transisi 3D super halus (`60 fps`, *zero flicker*).

---

## 1. Pilar Visual 3D Algrafika

1. **Proporsi & Karakter 3D Stylized / Clay**:
   - Karakter presenter bergaya *semi-chibi / stylized 3D clay* (proporsi kepala ekspresif, permukaan halus *matte-satin*, pencahayaan studio lembut) yang mempertahankan kemiripan identitas asli (kacamata, gaya rambut, pakaian).
   - Gunakan latar transparan (alpha PNG) pada aset karakter agar menyatu mulus di atas panggung 3D dengan *drop-shadow* lembut dan pedestal/halo studio.
   - Siapkan pose kontekstual sesuai peran scene: `greeting` (menyapa), `explaining` (menunjuk/menjelaskan diagram), `demo` (memegang/memperlihatkan smartphone), dan `success` (jempol/penutup).

2. **Panggung & Pencahayaan Studio 3D (Soft 3-Point Lighting)**:
   - Terapkan `perspective: 1600px` dan `transformStyle: "preserve-3d"` pada stage utama.
   - Bangun kedalaman berlapis (`translateZ(-120px)` hingga `translateZ(+40px)`):
     - **Back Layer**: Gradien studio cerah/hangat atau *tech twilight* lembut + *ambient glow orbs*.
     - **Mid Layer**: Geometri *floating 3D clay props* (kubus rounded, pill, kapsul, cincin torus CSS) dengan highlight putih di tepi atas-kiri (`inset 0 2px 6px rgba(255,255,255,0.65)`) dan ketebalan ekstrusi bawah (`0 10px 0 <shadeColor>`).
     - **Front Layer**: Konten edukasi (diagram relasi 3D, mockup smartphone 3D miring halus, kartu kode *clay*) + presenter & subtitle.
   - Tambahkan *camera parallax sway* deterministik berbasis fungsi sinus lembut (`Math.sin(frame * 0.016)`).

3. **Palet Warna Cerah & Kontras Ramah Mata**:
   - Hindari warna flat kusam. Padukan *Soft Cream / Mist Studio* atau *Deep Indigo Slate* dengan aksen *Cobalt Blue* (`#2563EB`), *Sky Cyan* (`#0EA5E9`), *Mint Emerald* (`#10B981`), *Warm Amber* (`#F59E0B`), dan *Coral* (`#F43F5E`).
   - Pastikan teks & subtitle memiliki kontras tinggi dengan kartu *frosted clay* yang tegas.

4. **Transisi Smooth & Gerakan 60fps Tanpa Kedip (Zero-Blink)**:
   - Gunakan `@remotion/transitions` (`TransitionSeries`) dengan `springTiming({ config: { damping: 200 }, durationInFrames: 24 })` untuk transisi tanpa *overshoot* atau kedipan.
   - Variasikan efek transisi 3D: `cube({ perspective: 1600 })`, `flip({ perspective: 1500 })`, `slide`, `wipe`, dan `fade` yang diiringi SFX *whoosh* halus.
   - Animasi masuk komponen memakai `spring({ damping: 16, stiffness: 120 })` dan `Easing.bezier(0.22, 1, 0.36, 1)`.
   - **Larangan performa**: jangan gunakan filter SVG `feTurbulence` atau CSS blur besar yang berubah tiap frame pada elemen fullscreen.

---

## 2. Pola Presenter Interaktif & Audio-Reactive

- **Mode `hero`** (Scene pembuka & penutup): Presenter berdiri di tengah/depan pedestal 3D berukuran besar (`width ~440px`) dengan halo reaktif audio, animasi napas organik (`sin`), *micro head-nod*, dan kedipan mata periodik.
- **Mode `dock`** (Scene materi & demo UI): Presenter berlabuh di sisi kiri bawah/tengah sebagai pemandu aktif di sebelah kapsul subtitle *word-by-word*, bereaksi terhadap energi spektrum audio (`useAudioData` + `visualizeAudio`), dengan gelombang equalizer & badge nama.
- **Bila gambar sudah memiliki mulut bawaan**: hindari menempel SVG mulut di atas wajah foto/render 3D jika koordinat tidak terkunci 100%; sebagai gantinya gunakan *audio-reactive speaking bob*, *micro-scale pulse*, *glow halo*, dan *speech indicator pill* agar ekspresi wajah 3D tetap natural dan mulus!

---

## 3. Standar Layout Vertikal 9:16 (1080×1920)

- **Top Safe Zone (`top: 52px`)**: Badge modul + judul singkat + subjudul (maks 2 baris, rapi).
- **Center Diorama Stage (`flex: 1`)**: Area utama diagram 3D / mockup HP 3D / visualisasi arsitektur.
- **Bottom Safe Zone (`bottom: 48px`)**: Presenter `dock` + *Word-by-Word Caption* yang menyorot kata kunci teknis dengan warna aksen scene.
