import json
import math
import os
import random
import struct
import subprocess
import wave

BASE_DIR = r"F:\video_remotion"
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
SFX_DIR = os.path.join(AUDIO_DIR, "sfx")
OUT_JSON = os.path.join(BASE_DIR, "src", "modul11", "constants", "modul11Subtitles.json")

os.makedirs(AUDIO_DIR, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)

SR = 44100

PARTS_NARRATIONS = {
    1: {
        "narration": "Halo, saya Novinaldi, kita belajar kembali di Praktikum Aplikasi Mobile 2! Di Modul 11 ini, kita akan mengubah form login yang tadinya cuma tampilan statis, menjadi aplikasi beneran yang terhubung ke backend Laravel 13 dan database MySQL.",
        "fallbackSeconds": 13.5,
    },
    2: {
        "narration": "Pertama, proyek mobile Expo dan backend Laravel 13 kita pisahkan sejajar agar paket Node dan PHP tidak bertabrakan. Alurnya rapi: layar UI memanggil layer API terpisah, dikirim lewat fetch ke Laravel Sanctum, lalu divalidasi ke MySQL.",
        "fallbackSeconds": 13.5,
    },
    3: {
        "narration": "Di sisi backend, kita instal Laravel 13 dengan PHP 8.3 ke atas. Sebelum migrasi, tambahkan kolom nomor HP dan foto pada tabel users, daftarkan di atribut Fillable pada Model User, lalu arahkan file env ke database MySQL.",
        "fallbackSeconds": 13.5,
    },
    4: {
        "narration": "Karena aplikasi mobile tidak memakai session cookie browser, kita pasang Laravel Sanctum lewat php artisan install api untuk menerbitkan Bearer Token. Buat AuthController, atur rute terproteksi, dan nyalakan server dengan host 0.0.0.0 agar bisa diakses HP lewat Wi-Fi.",
        "fallbackSeconds": 14.5,
    },
    5: {
        "narration": "Di sisi React Native Expo, kita tidak perlu menginstal Axios karena cukup memakai fetch bawaan Hermes yang super ringan. Pusat alamat IP kita taruh di config api, perintah fetch di authService, dan token login disimpan permanen memakai AsyncStorage.",
        "fallbackSeconds": 14.0,
    },
    6: {
        "narration": "Sekarang kita lihat alur aplikasinya saat berjalan. Saat mahasiswa mengisi nama, email, nomor HP, dan kata sandi lalu menekan Daftar Akun, aplikasi mengirim payload JSON ke Laravel, dan data langsung tersimpan ke tabel users di MySQL.",
        "fallbackSeconds": 14.0,
    },
    7: {
        "narration": "Berikutnya saat Login, Laravel Sanctum memverifikasi akun dan menerbitkan token baru yang langsung disimpan ke AsyncStorage. Hasilnya, nama dan email tampil di Beranda, dan jika aplikasi ditutup lalu dibuka kembali, pengguna otomatis masuk tanpa login ulang.",
        "fallbackSeconds": 14.5,
    },
    8: {
        "narration": "Terakhir, di tab Profil pengguna bisa melihat data lengkap lalu menekan Keluar dari Akun agar token otomatis terhapus di server dan di HP. Ingat selalu cek IP Wi-Fi dan atribut Fillable saat mencoba. Selamat mempraktikkan Modul 11!",
        "fallbackSeconds": 14.0,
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


def generate_sfx():
    # 1. pop.wav - soft light bubble pop
    dur = 0.14
    n = int(SR * dur)
    samples = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 28.0) * math.sin(min(1.0, t / 0.008) * math.pi / 2)
        freq = 440 + (t / dur) * 520
        samples.append(0.5 * env * math.sin(2 * math.pi * freq * t))
    write_wav(os.path.join(SFX_DIR, "pop.wav"), samples)

    # 2. click.wav - crisp UI tap
    dur = 0.08
    n = int(SR * dur)
    samples = []
    random.seed(42)
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 68.0)
        tone = math.sin(2 * math.pi * 1500 * t) * 0.6 + math.sin(2 * math.pi * 3000 * t) * 0.25
        noise = (random.random() * 2 - 1) * 0.2 * math.exp(-t * 120.0)
        samples.append(0.55 * env * tone + noise)
    write_wav(os.path.join(SFX_DIR, "click.wav"), samples)

    # 3. ding.wav - pleasant bright chime
    dur = 0.45
    n = int(SR * dur)
    samples = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 8.0) * math.sin(min(1.0, t / 0.01) * math.pi / 2)
        s = (
            0.55 * math.sin(2 * math.pi * 880 * t)
            + 0.30 * math.sin(2 * math.pi * 1318.5 * t)
            + 0.15 * math.sin(2 * math.pi * 1760 * t)
        )
        samples.append(0.42 * env * s)
    write_wav(os.path.join(SFX_DIR, "ding.wav"), samples)

    # 4. transition.wav - silky light air whoosh
    dur = 0.38
    n = int(SR * dur)
    samples = []
    random.seed(7)
    prev = 0.0
    for i in range(n):
        t = i / SR
        env = math.sin(math.pi * (t / dur)) ** 1.6
        raw = random.random() * 2 - 1
        lp = prev + 0.16 * (raw - prev)
        prev = lp
        sweep = 0.35 * math.sin(2 * math.pi * (320 + 280 * (t / dur)) * t)
        samples.append(0.32 * env * (lp * 0.65 + sweep * 0.35))
    write_wav(os.path.join(SFX_DIR, "transition.wav"), samples)

    # 5. typing.wav - soft modern keyboard taps
    dur = 0.72
    n = int(SR * dur)
    samples = [0.0] * n
    random.seed(123)
    for k in range(6):
        offset = int((0.04 + k * 0.115) * SR)
        for j in range(int(0.03 * SR)):
            if offset + j < n:
                t = j / SR
                env = math.exp(-t * 140.0)
                tone = math.sin(2 * math.pi * (1200 + k * 55) * t)
                noise = (random.random() * 2 - 1) * 0.35
                samples[offset + j] += 0.32 * env * (tone * 0.55 + noise * 0.45)
    write_wav(os.path.join(SFX_DIR, "typing.wav"), samples)

    # 6. bgm.wav - warm bright uplifting corporate-tech loop (16s)
    dur = 16.0
    n = int(SR * dur)
    samples = [0.0] * n
    chords = [
        (261.63, 329.63, 392.00, 493.88),  # Cmaj7
        (220.00, 261.63, 329.63, 392.00),  # Am7
        (174.61, 220.00, 261.63, 349.23),  # Fmaj7
        (196.00, 246.94, 293.66, 392.00),  # G6
    ]
    arp_notes = [523.25, 659.25, 783.99, 987.77]
    for i in range(n):
        t = i / SR
        chord_idx = int(t // 4.0) % 4
        ct = t % 4.0
        pad_env = math.sin(min(1.0, ct / 0.4) * math.pi / 2) * math.sin(
            min(1.0, (4.0 - ct) / 0.4) * math.pi / 2
        )
        pad = sum(math.sin(2 * math.pi * f * t) for f in chords[chord_idx]) * 0.08 * pad_env

        # Soft bright pluck every 0.5s
        step_t = t % 0.5
        step_idx = int(t // 0.5) % 4
        pluck_env = math.exp(-step_t * 6.5) * math.sin(min(1.0, step_t / 0.01) * math.pi / 2)
        pluck_freq = chords[chord_idx][step_idx] * 2.0
        pluck = math.sin(2 * math.pi * pluck_freq * t) * 0.065 * pluck_env

        # Gentle bell shimmer
        shimmer = math.sin(2 * math.pi * arp_notes[chord_idx] * t) * 0.015 * pad_env
        samples[i] = max(-0.85, min(0.85, pad + pluck + shimmer))
    write_wav(os.path.join(SFX_DIR, "bgm.wav"), samples)


def get_mp3_duration_seconds(mp3_path, fallback):
    # Coba ffprobe terlebih dahulu jika tersedia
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
                mp3_path,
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

    # Fallback: estimasi MP3 via mutagen jika ada, atau Shell COM di Windows
    try:
        ps_cmd = (
            f'$sh = New-Object -ComObject Shell.Application; '
            f'$dir = $sh.Namespace("{os.path.dirname(mp3_path)}"); '
            f'$file = $dir.ParseName("{os.path.basename(mp3_path)}"); '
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
    fmt = f"<{nframes * nch}{'h' if sw == 2 else 'b'}"
    ints = struct.unpack(fmt, raw)
    if nch == 2:
        samples = [(ints[i] + ints[i + 1]) / (2.0 * 32768.0) for i in range(0, len(ints), 2)]
    else:
        samples = [x / 32768.0 for x in ints]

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
        base += 3.0
    elif word.endswith((",", ":", ";", "—")):
        base += 1.5
    return base


def build_word_timings(text, total_sec, speech_start, speech_end):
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


def find_voice_file(part_id):
    for ext in (".wav", ".mp3", ".m4a"):
        candidate = os.path.join(AUDIO_DIR, f"voice{part_id}{ext}")
        if os.path.exists(candidate):
            return candidate, f"voice{part_id}{ext}"
    return None, ""


def main():
    generate_sfx()
    output = {}

    for pid, meta in PARTS_NARRATIONS.items():
        text = meta["narration"]
        fallback = meta["fallbackSeconds"]
        voice_path, file_name = find_voice_file(pid)

        if voice_path:
            has_audio = True
            if file_name.lower().endswith(".wav"):
                total_sec, s_start, s_end = analyze_wav(voice_path)
            else:
                total_sec = get_mp3_duration_seconds(voice_path, fallback)
                s_start = 0.15
                s_end = max(0.6, total_sec - 0.15)
            status = f"FOUND {file_name} ({total_sec:.2f}s)"
        else:
            has_audio = False
            total_sec = fallback
            s_start = 0.25
            s_end = max(0.8, total_sec - 0.25)
            status = f"PENDING (fallback {total_sec:.2f}s)"

        timings = build_word_timings(text, total_sec, s_start, s_end)
        output[str(pid)] = {
            "id": pid,
            "hasAudio": has_audio,
            "audioFileName": file_name,
            "durationSeconds": round(total_sec, 3),
            "narration": text,
            "words": timings,
        }
        print(f"Part {pid:02d}: {status} -> {len(timings)} words mapped")

    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)
    print("Saved subtitles metadata to", OUT_JSON)


if __name__ == "__main__":
    main()
