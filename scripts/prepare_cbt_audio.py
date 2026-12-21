import json
import math
import os
import random
import struct
import wave

BASE_DIR = r"F:\video_remotion"
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
SFX_DIR = os.path.join(AUDIO_DIR, "cbt_sfx")
OUT_JSON = os.path.join(BASE_DIR, "src", "cbt", "constants", "cbtSubtitles.json")

os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)

SR = 44100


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
    # 1. pop.wav - soft UI bubble pop (0.14s)
    dur = 0.14
    n = int(SR * dur)
    samples = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 28.0) * math.sin(min(1.0, t / 0.008) * math.pi / 2)
        freq = 420 + (t / dur) * 480
        samples.append(0.55 * env * math.sin(2 * math.pi * freq * t))
    write_wav(os.path.join(SFX_DIR, "pop.wav"), samples)

    # 2. click.wav - crisp modern UI mouse click (0.08s)
    dur = 0.08
    n = int(SR * dur)
    samples = []
    random.seed(42)
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 65.0)
        tone = math.sin(2 * math.pi * 1450 * t) * 0.65 + math.sin(2 * math.pi * 2900 * t) * 0.25
        noise = (random.random() * 2 - 1) * 0.25 * math.exp(-t * 110.0)
        samples.append(0.6 * env * tone + noise)
    write_wav(os.path.join(SFX_DIR, "click.wav"), samples)

    # 3. ding.wav - pleasant bright chime (0.45s)
    dur = 0.45
    n = int(SR * dur)
    samples = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 8.5) * math.sin(min(1.0, t / 0.01) * math.pi / 2)
        s = (
            0.55 * math.sin(2 * math.pi * 880 * t)
            + 0.30 * math.sin(2 * math.pi * 1318.5 * t)
            + 0.15 * math.sin(2 * math.pi * 1760 * t)
        )
        samples.append(0.45 * env * s)
    write_wav(os.path.join(SFX_DIR, "ding.wav"), samples)

    # 4. alert.wav - double-beep proctoring warning (0.52s)
    dur = 0.52
    n = int(SR * dur)
    samples = []
    for i in range(n):
        t = i / SR
        val = 0.0
        for start in (0.0, 0.22):
            dt = t - start
            if 0 <= dt <= 0.16:
                env = math.sin(min(1.0, dt / 0.01) * math.pi / 2) * math.exp(-dt * 12.0)
                tone = 0.65 * math.sin(2 * math.pi * 680 * dt) + 0.35 * math.sin(2 * math.pi * 1020 * dt)
                val += 0.5 * env * tone
        samples.append(val)
    write_wav(os.path.join(SFX_DIR, "alert.wav"), samples)

    # 5. typing.wav - rapid 5 mechanical keystrokes over 0.9s
    dur = 0.90
    n = int(SR * dur)
    samples = [0.0] * n
    random.seed(99)
    offsets = [0.02, 0.17, 0.31, 0.49, 0.66]
    for off in offsets:
        base_f = random.choice([1100, 1250, 1380, 1180])
        for j in range(int(0.055 * SR)):
            idx = int(off * SR) + j
            if idx < n:
                dt = j / SR
                env = math.exp(-dt * 75.0)
                click_t = 0.6 * math.sin(2 * math.pi * base_f * dt) + 0.4 * (random.random() * 2 - 1)
                samples[idx] += 0.45 * env * click_t
    write_wav(os.path.join(SFX_DIR, "typing.wav"), samples)

    # 6. transition.wav - modern smooth tech whoosh + soft sub chime (0.42s)
    dur = 0.42
    n = int(SR * dur)
    samples = []
    random.seed(7)
    lp = 0.0
    for i in range(n):
        t = i / SR
        p = t / dur
        env = math.sin(math.pi * p) ** 1.4
        cutoff = 0.04 + 0.25 * math.sin(math.pi * p)
        white = random.random() * 2 - 1
        lp = lp + cutoff * (white - lp)
        swoosh = lp * env * 0.45
        sweep_freq = 260 + 440 * (p ** 1.2)
        tone = math.sin(2 * math.pi * sweep_freq * t) * env * 0.14
        samples.append(swoosh + tone)
    write_wav(os.path.join(SFX_DIR, "transition.wav"), samples)

    # 7. bgm.wav - seamless 16s warm modern tech ambient loop (4 bars x 4s @ 120 BPM feel)
    dur = 16.0
    n = int(SR * dur)
    samples = [0.0] * n
    # Chord progression: Am9 -> Fmaj7 -> Cmaj9 -> G6
    chords = [
        [220.00, 261.63, 329.63, 392.00],  # Am7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [130.81, 196.00, 246.94, 329.63],  # Cmaj7
        [196.00, 246.94, 293.66, 329.63],  # G6
    ]
    bar_s = 4.0
    for i in range(n):
        t = i / SR
        bar_idx = min(3, int(t // bar_s))
        bar_t = t - bar_idx * bar_s
        # Smooth crossfade envelope across each 4s chord bar
        fade_in = min(1.0, bar_t / 0.35)
        fade_out = min(1.0, (bar_s - bar_t) / 0.35)
        bar_env = fade_in * fade_out
        pad = 0.0
        for f in chords[bar_idx]:
            pad += math.sin(2 * math.pi * f * t) * 0.22
        # Soft ambient pulse every 0.5s
        beat_t = t % 0.5
        pulse_env = math.exp(-beat_t * 9.0) * math.sin(min(1.0, beat_t / 0.01) * math.pi / 2)
        arp_note = chords[bar_idx][int(t * 2) % 4] * 2.0
        arp = math.sin(2 * math.pi * arp_note * t) * pulse_env * 0.14
        samples[i] = (pad * 0.28 * bar_env + arp) * 0.55
    write_wav(os.path.join(SFX_DIR, "bgm.wav"), samples)

    print("SFX & BGM generated in", SFX_DIR)


# Naskah narasi 12 Scene (sesuai Implementation Plan yang disetujui user)
SCENES_NARRATIONS = {
    1: "Halo, saya Novinaldi. Pada aplikasi SIAKAD ini, kami menghadirkan modul terbaru yaitu CBT dan Virtual Coding Lab. Dari menu dosen, semua dikelola terpusat mulai dari Bank Soal hingga Riwayat Ujian.",
    2: "Pertama, dosen dapat menyusun kamus Bank Soal baru dan menghubungkannya langsung ke mata kuliah yang diampu, termasuk mendukung kelas gabungan multi-prodi.",
    3: "Di dalam Bank Soal, tersedia fitur canggih seperti mode Simulasi Mahasiswa untuk uji coba mandiri, pengelompokan bobot poin, hingga ekspor dan impor massal.",
    4: "Sistem mendukung tiga tipe pertanyaan sekaligus dalam satu platform: Pilihan Ganda dengan lima opsi, Soal Essay analisis, serta soal praktik Virtual Coding.",
    5: "Tidak perlu input manual satu per satu! Dosen cukup mengunggah file Word, Excel, atau Quick Paste dari AI Prompt, lalu sistem mengekstrak seluruh soal secara otomatis.",
    6: "Selanjutnya di halaman Sesi Ujian dan Tugas Lab, dosen dapat memantau seluruh sesi praktikum, kuis, UTS, hingga UAS secara real-time dalam tampilan kartu maupun tabel.",
    7: "Saat membuat sesi baru, jadwal akses dan durasi ujian diatur presisi dengan validasi waktu otomatis, serta mendukung penuh kelas gabungan antar-institusi.",
    8: "Setiap sesi dilindungi Token OTP dinamis, fitur acak soal dan opsi, serta sistem proctoring ketat yang mendeteksi pindah tab maupun keluar layar penuh.",
    9: "Di sisi mahasiswa, aplikasi langsung mendeteksi sesi ujian yang sedang berlangsung secara otomatis lengkap dengan status live dan tombol persiapan masuk.",
    10: "Mahasiswa mengerjakan soal praktik langsung di Virtual Code Editor profesional, lengkap dengan template kode awal, simpan otomatis, dan penghitung waktu mundur.",
    11: "Jika mahasiswa nekat keluar dari layar penuh atau berpindah tab melebihi batas toleransi, sistem langsung menghentikan dan mengumpulkan ujian secara otomatis demi menjaga integritas.",
    12: "Dengan fitur CBT dan Virtual Coding SIAKAD ini, evaluasi akademik menjadi lebih modern, aman, objektif, dan efisien. Mari wujudkan transformasi digital kampus bersama SIAKAD Terpadu!",
}


def analyze_wav_speech_segments(wav_path):
    w = wave.open(wav_path, "rb")
    sr = w.getframerate()
    n = w.getnframes()
    ch = w.getnchannels()
    raw = w.readframes(n)
    w.close()

    total_sec = n / sr
    samples = struct.unpack("<" + str(n * ch) + "h", raw)
    if ch > 1:
        samples = samples[::ch]

    win_sec = 0.03  # 30ms window
    win = max(1, int(sr * win_sec))
    rms_list = []
    for i in range(0, len(samples), win):
        chunk = samples[i : i + win]
        if not chunk:
            continue
        rms = math.sqrt(sum(s * s for s in chunk) / len(chunk))
        rms_list.append((i / sr, rms))

    mx = max((r for _, r in rms_list), default=1.0) or 1.0
    thresh = mx * 0.045

    active_times = [t for t, r in rms_list if r > thresh]
    speech_start = active_times[0] if active_times else 0.1
    speech_end = min(total_sec, (active_times[-1] + win_sec) if active_times else total_sec)

    # Deteksi segmen aktif (jeda > 0.25s dianggap batas frasa)
    segments = []
    cur_start = None
    last_active = None
    for t, r in rms_list:
        if r > thresh:
            if cur_start is None:
                cur_start = t
            last_active = t + win_sec
        else:
            if cur_start is not None and (t - last_active) >= 0.22:
                segments.append((cur_start, last_active))
                cur_start = None
    if cur_start is not None:
        segments.append((cur_start, last_active))

    return total_sec, speech_start, speech_end, segments


def word_weight(word):
    # Bobot waktu per kata berdasarkan suku kata/karakter + jeda tanda baca
    clean = word.strip(".,!?:;\"'()-")
    vowels = sum(1 for c in clean.lower() if c in "aiueo")
    base = max(2.2, vowels * 1.15 + len(clean) * 0.28)
    if word.endswith((".", "!", "?")):
        base += 3.2
    elif word.endswith((",", ":", ";", "—")):
        base += 1.6
    return base


def build_word_timings(scene_id, text, wav_path):
    total_sec, speech_start, speech_end, segments = analyze_wav_speech_segments(wav_path)
    words = text.split()
    if not words:
        return total_sec, []

    # Hitung bobot total seluruh kata
    weights = [word_weight(w) for w in words]
    total_weight = sum(weights)

    # Jika segmen terdeteksi bagus, distribusikan waktu hanya di rentang bicara aktif (total aktif speech)
    # atau rentang speech_start..speech_end secara proporsional
    active_dur = max(0.5, speech_end - speech_start)

    # Map masing-masing kata ke startMs dan endMs
    timings = []
    cursor_sec = speech_start
    for idx, (w, wt) in enumerate(zip(words, weights)):
        dur_w = (wt / total_weight) * active_dur
        start_ms = int(round(cursor_sec * 1000))
        end_ms = int(round((cursor_sec + dur_w) * 1000))
        timings.append(
            {
                "index": idx,
                "word": w,
                "startMs": start_ms,
                "endMs": end_ms,
            }
        )
        cursor_sec += dur_w

    return round(total_sec, 3), timings


def main():
    generate_sfx()
    output = {}
    for sid, text in SCENES_NARRATIONS.items():
        wav_file = f"voice{sid}.wav"
        wav_path = os.path.join(AUDIO_DIR, wav_file)
        if not os.path.exists(wav_path):
            print(f"WARNING: {wav_path} not found!")
            continue
        dur_sec, word_timings = build_word_timings(sid, text, wav_path)
        output[str(sid)] = {
            "id": sid,
            "audioFileName": wav_file,
            "durationSeconds": dur_sec,
            "narration": text,
            "words": word_timings,
        }
        print(f"Scene {sid:02d}: {wav_file} ({dur_sec}s) -> {len(word_timings)} words mapped")

    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)
    print("Saved subtitles JSON to", OUT_JSON)


if __name__ == "__main__":
    main()
