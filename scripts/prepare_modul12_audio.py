import json
import math
import os
import random
import struct
import subprocess
import wave

BASE_DIR = r"F:\video_remotion"
AUDIO_MODUL12_DIR = os.path.join(BASE_DIR, "public", "audio", "modul12")
SFX_DIR = os.path.join(BASE_DIR, "public", "audio", "sfx")
OUT_JSON = os.path.join(BASE_DIR, "src", "modul12", "constants", "modul12Subtitles.json")

os.makedirs(AUDIO_MODUL12_DIR, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)

SR = 44100
AUDIO_BUFFER_SECONDS = 0.35
MAX_TOTAL_SECONDS = 120.0

SCENES_NARRATIONS = {
    1: {
        "narration": "Halo, saya Novinaldi. Kita lanjutkan belajar kita mengenai React Native Expo kembali. Di Modul 12 ini, layar Profil yang sebelumnya cuma baca-saja, akan kita hidupkan penuh: bisa update data diri, ganti kata sandi aman, sampai upload foto kamera dan galeri dengan konversi WebP otomatis.",
        "fallbackSeconds": 16.5,
    },
    2: {
        "narration": "Di sisi backend Laravel 13, kita aktifkan storage link dan buat ProfilePhotoService. Server memvalidasi MIME gambar ketat maksimal lima megabyte, lalu PHP GD otomatis meng-crop persegi, resize lima ratus dua belas piksel, dan mengonversinya ke WebP. Foto lima megabyte menyusut jadi belasan kilobyte, dan foto lama otomatis terhapus.",
        "fallbackSeconds": 19.0,
    },
    3: {
        "narration": "Di React Native Expo, kita pasang expo-image-picker untuk akses kamera dan galeri. Nah, khusus Expo SDK terbaru, format objek file lama bakal memicu error Unsupported FormDataPart. Solusinya cukup pakai kelas File dari expo-file-system, kirim via FormData tanpa menulis header Content-Type manual, langsung tembus tanpa bug.",
        "fallbackSeconds": 19.0,
    },
    4: {
        "narration": "Sekarang kita lihat langsung aplikasi NovinaldiApp saat berjalan. Saat kita ubah nama dan nomor HP lalu tekan Simpan Perubahan Profil, data langsung diperbarui di MySQL dan AsyncStorage. Begitu pindah ke tab Beranda, berkat useFocusEffect, nama terbaru langsung tampil instan tanpa restart aplikasi.",
        "fallbackSeconds": 18.5,
    },
    5: {
        "narration": "Lanjut ke tab Ganti Sandi, server memverifikasi kata sandi lama sebelum menyimpan yang baru agar akun tetap aman. Lalu saat kita tekan Kamera atau Galeri dan pilih foto, dalam sekejap server mengonversinya jadi WebP ringan dan foto profil langsung tampil tajam di layar HP.",
        "fallbackSeconds": 20.0,
    },
    6: {
        "narration": "Sebelum praktik, pastikan tiga hal: storage link aktif, batas upload php ini minimal delapan megabyte, dan pakai expo-file-system untuk FormData. Selamat mempraktikkan Modul 12, terus eksplorasi, dan sampai jumpa di modul berikutnya!",
        "fallbackSeconds": 15.0,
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


def ensure_shutter_sfx():
    """Buat SFX jepretan kamera modern jika belum tersedia di public/audio/sfx/."""
    shutter_path = os.path.join(SFX_DIR, "shutter.wav")
    dur = 0.18
    n = int(SR * dur)
    samples = [0.0] * n
    random.seed(2026)

    # Klik mekanis pertama (0.00s) + klik kedua halus (0.065s)
    for click_start, amp in [(0.0, 0.65), (0.065, 0.45)]:
        start_idx = int(click_start * SR)
        for j in range(int(0.045 * SR)):
            if start_idx + j < n:
                t = j / SR
                env = math.exp(-t * 95.0)
                noise = (random.random() * 2 - 1) * 0.55
                snap = math.sin(2 * math.pi * 2200 * t) * 0.35 + math.sin(2 * math.pi * 920 * t) * 0.25
                samples[start_idx + j] += amp * env * (noise + snap)

    write_wav(shutter_path, samples)
    return shutter_path


def get_audio_duration_seconds(audio_path, fallback):
    try:
        res = subprocess.run(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration",
                "-of",
                "default=noprint_wrappers=1:nokey=1",
                audio_path,
            ],
            capture_output=True,
            text=True,
            timeout=10,
        )
        if res.returncode == 0 and res.stdout.strip():
            val = float(res.stdout.strip())
            if val > 0:
                return val
    except Exception:
        pass

    try:
        ps_cmd = (
            f'$sh = New-Object -ComObject Shell.Application; '
            f'$dir = $sh.Namespace("{os.path.dirname(audio_path)}"); '
            f'$file = $dir.ParseName("{os.path.basename(audio_path)}"); '
            f'$d = $dir.GetDetailsOf($file, 27); '
            f'Write-Output $d'
        )
        res = subprocess.run(
            ["powershell", "-NoProfile", "-Command", ps_cmd],
            capture_output=True,
            text=True,
            timeout=10,
        )
        txt = res.stdout.strip()
        if ":" in txt:
            parts = [float(p) for p in txt.split(":")]
            if len(parts) == 3:
                secs = parts[0] * 3600 + parts[1] * 60 + parts[2]
                if secs > 0:
                    return secs
    except Exception:
        pass

    return fallback


def analyze_wav(wav_path):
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
    elif sw == 1:
        ints = [b - 128 for b in raw]
        denom = 128.0
    else:
        return total_sec, 0.12, max(0.5, total_sec - 0.12)

    if nch == 2:
        samples = [(ints[i] + ints[i + 1]) / (2.0 * denom) for i in range(0, len(ints), 2)]
    else:
        samples = [x / denom for x in ints]

    win_sec = 0.04
    win = max(1, int(sr * win_sec))
    rms_list = []
    for i in range(0, len(samples), win):
        chunk = samples[i : i + win]
        if chunk:
            rms = math.sqrt(sum(s * s for s in chunk) / len(chunk))
            rms_list.append((i / sr, rms))

    mx = max((r for _, r in rms_list), default=1.0) or 1.0
    thresh = mx * 0.045
    active_times = [t for t, r in rms_list if r > thresh]
    speech_start = active_times[0] if active_times else 0.12
    speech_end = min(total_sec, (active_times[-1] + win_sec) if active_times else total_sec)
    return total_sec, speech_start, speech_end


def word_weight(word):
    clean = word.strip(".,!?:;\"'()-")
    vowels = sum(1 for c in clean.lower() if c in "aiueo")
    base = max(2.2, vowels * 1.15 + len(clean) * 0.28)
    if word.endswith((".", "!", "?")):
        base += 2.8
    elif word.endswith((",", ":", ";", "—")):
        base += 1.4
    return base


def build_word_timings(text, speech_start, speech_end):
    words = text.split()
    if not words:
        return []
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


def find_voice_file(scene_id):
    for ext in (".wav", ".mp3", ".m4a"):
        for pattern in (f"voice_{scene_id}{ext}", f"voice{scene_id}{ext}"):
            candidate = os.path.join(AUDIO_MODUL12_DIR, pattern)
            if os.path.exists(candidate):
                return candidate, f"audio/modul12/{pattern}"
    return None, ""


def main():
    ensure_shutter_sfx()
    output = {}
    total_effective_seconds = 0.0

    print("=" * 68)
    print("MODUL 12 AUDIO & WORD-TIMING SYNCHRONIZER")
    print("=" * 68)

    for sid, meta in SCENES_NARRATIONS.items():
        text = meta["narration"]
        fallback = meta["fallbackSeconds"]
        voice_path, rel_path = find_voice_file(sid)

        if voice_path:
            has_audio = True
            if rel_path.lower().endswith(".wav"):
                total_sec, s_start, s_end = analyze_wav(voice_path)
            else:
                total_sec = get_audio_duration_seconds(voice_path, fallback)
                s_start = 0.14
                s_end = max(0.6, total_sec - 0.14)
            status = f"FOUND {rel_path} ({total_sec:.2f}s)"
        else:
            has_audio = False
            total_sec = fallback
            s_start = 0.22
            s_end = max(0.8, total_sec - 0.22)
            status = f"PENDING -> fallback ({total_sec:.2f}s)"

        total_effective_seconds += total_sec + AUDIO_BUFFER_SECONDS
        timings = build_word_timings(text, s_start, s_end)

        output[str(sid)] = {
            "id": sid,
            "hasAudio": has_audio,
            "audioFileName": rel_path,
            "durationSeconds": round(total_sec, 3),
            "narration": text,
            "words": timings,
        }
        print(f"Scene {sid}: {status} | {len(timings)} kata terpetakan")

    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)

    print("-" * 68)
    print(f"Total Estimasi Durasi Video : {total_effective_seconds:.2f} detik (Batas: {MAX_TOTAL_SECONDS:.0f} detik)")
    if total_effective_seconds > MAX_TOTAL_SECONDS:
        print("[PERINGATAN] Total durasi melebihi 120 detik! Ringkas rekaman voice agar <= 2 menit.")
    else:
        print("[OK] Durasi berada di bawah batas maksimal 2 menit.")
    print(f"Metadata tersimpan di: {OUT_JSON}")


if __name__ == "__main__":
    main()
