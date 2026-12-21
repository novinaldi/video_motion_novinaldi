import json
import math
import os
import random
import struct
import subprocess
import wave

BASE_DIR = r"F:\video_remotion"
AUDIO_NEOFEEDER_DIR = os.path.join(BASE_DIR, "public", "audio", "neofeeder")
SFX_DIR = os.path.join(BASE_DIR, "public", "audio", "sfx")
OUT_JSON = os.path.join(BASE_DIR, "src", "neofeeder", "constants", "neofeederSubtitles.json")

os.makedirs(AUDIO_NEOFEEDER_DIR, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)

SR = 44100
AUDIO_BUFFER_SECONDS = 0.40
MAX_TOTAL_SECONDS = 120.0

SCENES_NARRATIONS = {
    1: {
        "narration": "Halo, saya Novinaldi! Baru saja saya mengalami langsung serunya update patch terbaru Neo Feeder versi 4.0.0 di server Linux Docker. Ternyata, ada beberapa jebakan penting yang wajib teman-teman operator kampus tahu sebelum mulai eksekusi!",
        "fallbackSeconds": 15.0,
    },
    2: {
        "narration": "Jebakan pertama: hati-hati saat unduh file patch! Jangan langsung ekstrak, karena paket standar sering kali hanya berisi server Windows, bukan binary Linux Docker. Lalu karena versi 4.0.0 merombak struktur database, wajib lakukan backup tiga lapis dulu: file aplikasi, Docker image, dan cold backup PostgreSQL, supaya kapan pun butuh rollback tinggal hitungan detik!",
        "fallbackSeconds": 20.5,
    },
    3: {
        "narration": "Begitu paket Docker yang tepat terpasang, cek juga konfigurasi container seperti working directory, host PostgreSQL, dan tipe instalasi Docker. Saat muncul status DATA_UPDATE_IN_PROGRESS, jangan panik—versi 4.0.0 memang menunggu pemicu resmi migrasi skema database sampai tuntas bersih.",
        "fallbackSeconds": 16.5,
    },
    4: {
        "narration": "Nah, ini plot twist-nya! Halaman login sudah tampil segar versi terbaru, tapi kok dropdown Tahun Ajaran kosong, dan di Dashboard status server pusat malah tidak terhubung? Setelah dibedah jaringan DNS-nya, ketemu biang keroknya: build patch Docker rilis awal ternyata masih mengarah ke server DEV, sehingga terus timeout!",
        "fallbackSeconds": 19.0,
    },
    5: {
        "narration": "Solusinya ternyata elegan! Cek ulang folder resmi PATCH DOCKER PDDikti dan ambil binary server-linux build terbaru yang sudah mode LIVE. Cukup ganti binary-nya dan restart container—seketika status berubah menjadi 200 online verified, Tahun Ajaran langsung muncul dalam nol koma nol tiga detik, dan sinkronisasi tembus mulus!",
        "fallbackSeconds": 18.5,
    },
    6: {
        "narration": "Jadi, ingat tiga aturan emas sebelum update Neo Feeder 4.0.0: backup tiga lapis, pastikan pakai build Linux terbaru mode LIVE, dan verifikasi koneksi pusat sebelum sinkronisasi SIAKAD. Semoga cerita ini menyelamatkan malam teman-teman operator kampus. Sampai jumpa di cerita berikutnya!",
        "fallbackSeconds": 16.5,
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


def ensure_paper_flip_sfx():
    """Buat SFX lipatan / gesekan kertas craft yang hangat untuk gaya Paper Cut 3D."""
    paper_path = os.path.join(SFX_DIR, "paper_flip.wav")
    dur = 0.28
    n = int(SR * dur)
    samples = [0.0] * n
    random.seed(404)

    # Filtered crisp paper brush + soft low paper thump
    prev_noise = 0.0
    for i in range(n):
        t = i / SR
        # Envelope rises smoothly then decays like turning thick craft cardstock
        env = math.sin(min(1.0, t / 0.05) * math.pi * 0.5) * math.exp(-t * 14.0)
        white = random.random() * 2.0 - 1.0
        # High-pass-ish crispness mixed with warm mid rustle
        hp = white - 0.65 * prev_noise
        prev_noise = white
        rustle = hp * 0.42
        thump = math.sin(2 * math.pi * 165 * t) * math.exp(-t * 28.0) * 0.28
        samples[i] = max(-0.95, min(0.95, env * rustle + thump))

    write_wav(paper_path, samples)
    return paper_path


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
            candidate = os.path.join(AUDIO_NEOFEEDER_DIR, pattern)
            if os.path.exists(candidate):
                return candidate, f"audio/neofeeder/{pattern}"
    return None, ""


def main():
    ensure_paper_flip_sfx()
    output = {}
    total_effective_seconds = 0.0

    print("=" * 68)
    print("NEOFEEDER V4.0.0 AUDIO & WORD-TIMING SYNCHRONIZER")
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
    print(f"Folder Voiceover : {AUDIO_NEOFEEDER_DIR}")
    print(f"Metadata tersimpan di: {OUT_JSON}")


if __name__ == "__main__":
    main()
