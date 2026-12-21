import asyncio
import json
import math
import os
import random
import re
import struct
import subprocess
import wave

BASE_DIR = r"F:\video_remotion"
AUDIO_MODUL13_DIR = os.path.join(BASE_DIR, "public", "audio", "modul13")
SFX_DIR = os.path.join(BASE_DIR, "public", "audio", "sfx")
OUT_JSON = os.path.join(BASE_DIR, "src", "modul13", "constants", "modul13Subtitles.json")

os.makedirs(AUDIO_MODUL13_DIR, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)

SR = 44100
AUDIO_BUFFER_SECONDS = 0.30
MAX_TOTAL_SECONDS = 125.0

SCENES_NARRATIONS = {
    1: {
        "narration": "Halo, saya Novinaldi! Di Modul 13 Praktikum Aplikasi Mobile 2 ini, kita tinggalkan data dummy dan bangun fitur manajemen produk nyata: empat tabel MySQL ternormalisasi di Laravel 13, stok terpisah, hingga gambar WebP super ringan di Expo.",
        "fallbackSeconds": 18.7,
    },
    2: {
        "narration": "Arsitektur datanya dibagi menjadi empat tabel berbahasa Indonesia: kategori, satuan, produk sebagai master, dan stok produk berelasi satu banding satu. Kita pakai restrictOnDelete agar referensi aman, dan wajib menulis protected table di setiap Model Eloquent.",
        "fallbackSeconds": 18.7,
    },
    3: {
        "narration": "Di backend Laravel, GambarProdukService otomatis mengecilkan foto kamera ke enam ratus piksel dan mengonversinya jadi WebP puluhan kilobyte. Rute produk referensi wajib di atas parameter ID, dan saat edit gambar lewat FormData, kita kirim POST dengan field underscore method PUT.",
        "fallbackSeconds": 19.5,
    },
    4: {
        "narration": "Masuk ke React Native Expo, layer produkService memakai kelas File dari expo-file-system agar upload stabil di SDK terbaru. Layar katalog produk langsung hidup dengan kartu KPI, search bar real-time, chip filter kategori, badge stok dinamis, dan tombol tambah melayang.",
        "fallbackSeconds": 18.9,
    },
    5: {
        "narration": "Satu layar produk form menangani dua mode cerdas. Saat tambah baru, input stok awal otomatis mengisi stok sekarang, ditambah popup Quick-Add kategori dan satuan langsung di tempat. Saat mode edit, data stok tampil terkunci read-only demi menjaga akurasi riwayat transaksi.",
        "fallbackSeconds": 18.7,
    },
    6: {
        "narration": "Setelah uji end-to-end dan pastikan nol error di TypeScript maupun Expo Lint, lanjutkan tantangan tugas mandiri: bangun master data pelanggan dan supplier beserta pintasan di Beranda. Nah, kalau teman-teman ingin modul lengkapnya, yuk silakan di-download — linknya sudah saya cantumkan di caption video ini. Selamat berkarya, dan sampai jumpa di modul berikutnya!",
        "fallbackSeconds": 23.3,
    },
}


def write_wav(path, samples, sr=SR):
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        frames = bytearray()
        for s in samples:
            val = max(-32767, min(32767, int(s * 32767)))
            frames.extend(struct.pack("<h", val))
        w.writeframes(bytes(frames))


def ensure_bgm_and_sfx():
    """Pastikan BGM & SFX 3D tersedia."""
    bgm_path = os.path.join(SFX_DIR, "bgm_algrafika.wav")
    if not os.path.exists(bgm_path):
        dur = 16.0
        n = int(SR * dur)
        samples = [0.0] * n
        chords = [
            [261.63, 329.63, 392.00, 493.88, 587.33],
            [220.00, 261.63, 329.63, 392.00, 493.88],
            [174.61, 220.00, 261.63, 329.63, 392.00],
            [196.00, 246.94, 293.66, 329.63, 392.00],
        ]
        chord_dur = dur / len(chords)
        for i in range(n):
            t = i / SR
            c_idx = min(len(chords) - 1, int(t / chord_dur))
            local_t = t - c_idx * chord_dur
            fade = math.sin(min(1.0, local_t / 0.45) * math.pi * 0.5) * math.sin(
                min(1.0, max(0.0, chord_dur - local_t) / 0.45) * math.pi * 0.5
            )
            pad = sum(
                math.sin(2 * math.pi * freq * t + j * 0.3) * (0.045 / (1 + j * 0.2))
                for j, freq in enumerate(chords[c_idx])
            )
            beat_t = t % 0.5
            arp_note = chords[c_idx][int(t / 0.5) % len(chords[c_idx])] * 2.0
            pluck = math.sin(2 * math.pi * arp_note * t) * math.exp(-beat_t * 11.0) * 0.055
            bass = math.sin(2 * math.pi * (chords[c_idx][0] * 0.5) * t) * 0.09
            samples[i] = max(-0.7, min(0.7, (pad * fade + pluck + bass)))
        write_wav(bgm_path, samples)


def master_voice_audio(src_path, dst_path):
    """
    Studio mastering ringan dengan ffmpeg:
    - High-pass 75 Hz untuk membersihkan dengung rendah mic.
    - Presence EQ halus (+1.5 dB di 3.2 kHz) agar vokal jernih dan modern.
    - Kompresi lembut + EBU R128 loudnorm (-15 LUFS) supaya volume antar scene konsisten.
    - Tidak memotong suku kata (tanpa silenceremove agresif).
    """
    af = (
        "highpass=f=75,"
        "equalizer=f=3200:t=q:w=1.2:g=1.5,"
        "acompressor=threshold=-20dB:ratio=2.2:attack=15:release=120,"
        "loudnorm=I=-15:TP=-1.5:LRA=11"
    )
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            src_path,
            "-af",
            af,
            "-ar",
            str(SR),
            "-ac",
            "1",
            "-sample_fmt",
            "s16",
            dst_path,
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def analyze_wav_segments(wav_path):
    """Analisis durasi, awal/akhir bicara, dan jeda antar kalimat (pause dips) di waveform."""
    with wave.open(wav_path, "rb") as w:
        sr = w.getframerate()
        nch = w.getnchannels()
        sw = w.getsampwidth()
        nframes = w.getnframes()
        raw = w.readframes(nframes)

    total_sec = nframes / float(sr)
    if sw == 2:
        ints = struct.unpack(f"<{nframes * nch}h", raw)
        denom = 32768.0
    else:
        return total_sec, 0.10, max(0.5, total_sec - 0.10), []

    if nch == 2:
        samples = [(ints[i] + ints[i + 1]) / (2.0 * denom) for i in range(0, len(ints), 2)]
    else:
        samples = [x / denom for x in ints]

    win_sec = 0.03
    win = max(1, int(sr * win_sec))
    rms_list = []
    for i in range(0, len(samples), win):
        chunk = samples[i : i + win]
        if chunk:
            rms = math.sqrt(sum(s * s for s in chunk) / len(chunk))
            rms_list.append((i / sr, rms))

    mx = max((r for _, r in rms_list), default=1.0) or 1.0
    thresh = mx * 0.042
    active_times = [t for t, r in rms_list if r > thresh]
    speech_start = active_times[0] if active_times else 0.08
    speech_end = min(total_sec, (active_times[-1] + win_sec) if active_times else total_sec)

    # Deteksi jeda hening internal (>= 0.18 detik) di antara speech_start & speech_end
    pauses = []
    in_silence = False
    sil_start = 0.0
    for t, r in rms_list:
        if t < speech_start or t > speech_end:
            continue
        if r <= thresh * 1.15:
            if not in_silence:
                in_silence = True
                sil_start = t
        else:
            if in_silence:
                in_silence = False
                dur = t - sil_start
                if dur >= 0.18:
                    pauses.append((sil_start, t, dur))

    return total_sec, speech_start, speech_end, pauses


def word_weight(word):
    clean = word.strip(".,!?:;\"'()-—")
    if not clean:
        return 1.2
    vowels = sum(1 for c in clean.lower() if c in "aiueo")
    base = max(2.0, vowels * 1.15 + len(clean) * 0.28)
    if word.endswith((".", "!", "?")):
        base += 3.0
    elif word.endswith((",", ":", ";", "—")):
        base += 1.5
    return base


def build_pause_aligned_word_timings(text, speech_start, speech_end, pauses):
    """
    Memetakan waktu tiap kata mengikuti jeda kalimat nyata pada rekaman suara.
    Jika jumlah jeda nyata cocok dengan batas kalimat (. ! ?), tiap kalimat diselaraskan
    ke segmen bicaranya masing-masing.
    """
    words = text.split()
    if not words:
        return []

    # Kelompokkan kata ke dalam kalimat berdasarkan tanda baca akhir (. ! ?)
    sentences = []
    cur = []
    for idx, w in enumerate(words):
        cur.append((idx, w))
        if w.endswith((".", "!", "?")) and idx < len(words) - 1:
            sentences.append(cur)
            cur = []
    if cur:
        sentences.append(cur)

    # Pilih jeda terbesar sebanyak (len(sentences) - 1) jika jeda cukup jelas
    needed_breaks = len(sentences) - 1
    if needed_breaks > 0 and len(pauses) >= needed_breaks:
        # Urutkan jeda berdasarkan durasi terlama, ambil sebanyak needed_breaks, lalu urutkan kronologis
        chosen = sorted(
            sorted(pauses, key=lambda p: p[2], reverse=True)[:needed_breaks],
            key=lambda p: p[0],
        )
        # Validasi proporsionalitas sederhana agar jeda tidak melenceng jauh dari bobot kalimat
        sent_weights = [sum(word_weight(w) for _, w in s) for s in sentences]
        total_w = sum(sent_weights)
        active_dur = max(0.5, speech_end - speech_start)

        seg_bounds = []
        prev_start = speech_start
        for p_start, p_end, _ in chosen:
            seg_bounds.append((prev_start, p_start))
            prev_start = p_end
        seg_bounds.append((prev_start, speech_end))

        # Cek apakah tiap segmen memiliki durasi masuk akal (>= 40% dan <= 220% estimasi bobot)
        plausible = True
        for s_w, (b0, b1) in zip(sent_weights, seg_bounds):
            expected = (s_w / total_w) * active_dur
            actual = b1 - b0
            if actual < expected * 0.40 or actual > expected * 2.20:
                plausible = False
                break

        if plausible:
            timings = []
            for sent, (b0, b1) in zip(sentences, seg_bounds):
                sw = [word_weight(w) for _, w in sent]
                sum_sw = sum(sw)
                dur_seg = max(0.25, b1 - b0)
                cursor = b0
                for (orig_idx, w), wt in zip(sent, sw):
                    dur_w = (wt / sum_sw) * dur_seg
                    timings.append(
                        {
                            "index": orig_idx,
                            "word": w,
                            "startMs": int(round(cursor * 1000)),
                            "endMs": int(round((cursor + dur_w) * 1000)),
                        }
                    )
                    cursor += dur_w
            return timings

    # Fallback: distribusi halus berbasis bobot fonetik di rentang speech_start..speech_end
    weights = [word_weight(w) for w in words]
    total_weight = sum(weights)
    active_dur = max(0.5, speech_end - speech_start)
    timings = []
    cursor_sec = speech_start
    for idx, (w, wt) in enumerate(zip(words, weights)):
        dur_w = (wt / total_weight) * active_dur
        timings.append(
            {
                "index": idx,
                "word": w,
                "startMs": int(round(cursor_sec * 1000)),
                "endMs": int(round((cursor_sec + dur_w) * 1000)),
            }
        )
        cursor_sec += dur_w
    return timings


def find_custom_voice_file(scene_id):
    for ext in (".wav", ".mp3", ".m4a"):
        for pattern in (f"voice{scene_id}{ext}", f"voice_{scene_id}{ext}"):
            candidate = os.path.join(AUDIO_MODUL13_DIR, pattern)
            if os.path.exists(candidate):
                return candidate, pattern
    return None, ""


async def main():
    ensure_bgm_and_sfx()

    output = {}
    total_effective_seconds = 0.0

    print("=" * 74)
    print("MODUL 13 AUDIO MASTERING (SUARA ASLI) & CLAUSE-ALIGNED SUBTITLE BUILDER")
    print("=" * 74)

    for sid, meta in SCENES_NARRATIONS.items():
        text = meta["narration"]
        fallback = meta["fallbackSeconds"]
        raw_path, raw_name = find_custom_voice_file(sid)

        if raw_path:
            clean_name = f"voice{sid}_clean.wav"
            clean_path = os.path.join(AUDIO_MODUL13_DIR, clean_name)
            master_voice_audio(raw_path, clean_path)
            rel_path = f"audio/modul13/{clean_name}"
            total_sec, s_start, s_end, pauses = analyze_wav_segments(clean_path)
            has_audio = True
            status = f"[MASTERED {raw_name} -> {clean_name}] {total_sec:.2f}s (speech {s_start:.2f}s..{s_end:.2f}s, {len(pauses)} jeda)"
        else:
            has_audio = False
            rel_path = ""
            total_sec = fallback
            s_start = 0.20
            s_end = max(0.8, total_sec - 0.20)
            pauses = []
            status = f"[MISSING] fallback {total_sec:.2f}s"

        total_effective_seconds += total_sec + AUDIO_BUFFER_SECONDS
        timings = build_pause_aligned_word_timings(text, s_start, s_end, pauses)

        output[str(sid)] = {
            "id": sid,
            "hasAudio": has_audio,
            "audioFileName": rel_path,
            "durationSeconds": round(total_sec, 3),
            "narration": text,
            "words": timings,
        }
        print(f"Scene {sid}: {status} | {len(timings)} kata")

    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)

    print("-" * 74)
    print(f"Total Estimasi Durasi Video : {total_effective_seconds:.2f} detik")
    print(f"Metadata tersimpan di       : {OUT_JSON}")


if __name__ == "__main__":
    asyncio.run(main())
