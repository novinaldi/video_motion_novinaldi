import json
import math
import os
import struct
import subprocess
import wave

BASE_DIR = r"F:\video_remotion"
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio", "siakad_security")
OUT_JSON = os.path.join(
    BASE_DIR, "src", "siakadSecurity", "constants", "siakadSecuritySubtitles.json"
)

os.makedirs(AUDIO_DIR, exist_ok=True)
os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)

SR = 44100
AUDIO_BUFFER_SECONDS = 0.45

SCENES_NARRATIONS = {
    1: {
        "narration": "Halo, saya Novinaldi. Kali ini saya akan mempresentasikan sistem SIAKAD modern berbasis Laravel 13 yang saya bangun—bukan hanya lengkap untuk operasional akademik kampus, tapi juga dirancang dengan sistem keamanan berlapis.",
        "fallbackSeconds": 11.5,
    },
    2: {
        "narration": "Begitu portal diakses, pengunjung langsung disambut Anti-Bot Security Checkpoint. Sistem ini memverifikasi keaslian browser secara otomatis lewat tantangan kriptografi Proof-of-Work dan cookie bertanda tangan HMAC, sehingga bot dan scraper langsung tertahan sebelum menyentuh database server.",
        "fallbackSeconds": 14.5,
    },
    3: {
        "narration": "Di gerbang login, akses dipisahkan lewat arsitektur Multi-Guard untuk Staf, Dosen, dan Mahasiswa. Setiap login dilindungi Visual CAPTCHA sekali pakai, Rate Limiter pintar yang tetap nyaman meski ratusan mahasiswa mengisi KRS serentak lewat satu Wi-Fi kampus, serta penguncian otomatis jika salah sandi tiga kali berturut-turut.",
        "fallbackSeconds": 16.0,
    },
    4: {
        "narration": "Setelah masuk ke dalam sistem, seluruh kebutuhan kampus terintegrasi rapi—mulai dari KRS, nilai, presensi, keuangan, wisuda, hingga sinkronisasi langsung ke NeoFeeder PDDIKTI. Seluruh pertukaran data dilindungi OWASP Security Headers dan sesi terenkripsi tanpa menghambat kecepatan kerja admin.",
        "fallbackSeconds": 14.5,
    },
    5: {
        "narration": "Keamanan juga berlanjut di dalam akun. Pengguna dan admin dapat memantau seluruh perangkat yang sedang login secara real-time, memutus sesi dari perangkat lain dalam satu klik, dan setiap aktivitas penting tercatat lengkap di Audit Trail sistem.",
        "fallbackSeconds": 13.0,
    },
    6: {
        "narration": "Tidak hanya itu, dokumen akademik seperti Kartu Tanda Mahasiswa dan Kartu Hasil Studi sudah dilengkapi QR Code berenkripsi tinggi. Siapa pun dapat memverifikasi keasliannya secara publik tanpa risiko pemalsuan data.",
        "fallbackSeconds": 11.5,
    },
    7: {
        "narration": "Dengan kombinasi fitur akademik lengkap dan pertahanan keamanan berlapis, data kampus Anda jauh lebih tenang dan terlindungi. Bagi Bapak/Ibu yang kampusnya membutuhkan SIAKAD Kampus seperti ini, yuk langsung kontak saya. Terima kasih, sampai jumpa di proyek kampus Anda!",
        "fallbackSeconds": 13.0,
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
    """Buat BGM lembut hangat + SFX transisi 3D untuk siakad_security."""
    bgm_path = os.path.join(AUDIO_DIR, "bgm_siakad.wav")
    if not os.path.exists(bgm_path):
        dur = 16.0
        n = int(SR * dur)
        samples = [0.0] * n
        chords = [
            [220.00, 277.18, 329.63, 440.00, 554.37],
            [196.00, 246.94, 293.66, 392.00, 493.88],
            [174.61, 220.00, 261.63, 349.23, 440.00],
            [164.81, 207.65, 246.94, 329.63, 415.30],
        ]
        chord_dur = dur / len(chords)
        for i in range(n):
            t = i / SR
            c_idx = min(len(chords) - 1, int(t / chord_dur))
            local_t = t - c_idx * chord_dur
            fade = math.sin(min(1.0, local_t / 0.5) * math.pi * 0.5) * math.sin(
                min(1.0, max(0.0, chord_dur - local_t) / 0.5) * math.pi * 0.5
            )
            pad = sum(
                math.sin(2 * math.pi * freq * t + j * 0.35) * (0.045 / (1 + j * 0.25))
                for j, freq in enumerate(chords[c_idx])
            )
            beat_t = t % 0.5
            arp_note = chords[c_idx][int(t / 0.5) % len(chords[c_idx])] * 2.0
            pluck = (
                math.sin(2 * math.pi * arp_note * t)
                * math.exp(-beat_t * 10.5)
                * 0.042
            )
            bass = math.sin(2 * math.pi * (chords[c_idx][0] * 0.5) * t) * 0.08
            samples[i] = max(-0.65, min(0.65, (pad * fade + pluck + bass)))
        write_wav(bgm_path, samples)

    whoosh_path = os.path.join(AUDIO_DIR, "whoosh_3d.wav")
    if not os.path.exists(whoosh_path):
        dur = 0.55
        n = int(SR * dur)
        samples = [0.0] * n
        for i in range(n):
            t = i / SR
            env = math.sin(math.pi * (t / dur)) ** 1.6
            sweep = math.sin(2 * math.pi * (140 + 480 * (t / dur)) * t) * 0.28
            shimmer = math.sin(2 * math.pi * (620 - 220 * (t / dur)) * t) * 0.14
            samples[i] = max(-0.6, min(0.6, (sweep + shimmer) * env))
        write_wav(whoosh_path, samples)


def master_voice_audio(src_path, dst_path):
    """Mastering ringan ffmpeg: trim hening tepi, high-pass 80Hz, presence EQ, loudnorm -16 LUFS."""
    af = (
        "silenceremove=start_periods=1:start_duration=0.05:start_threshold=-42dB,"
        "areverse,"
        "silenceremove=start_periods=1:start_duration=0.05:start_threshold=-42dB,"
        "areverse,"
        "highpass=f=80,"
        "equalizer=f=3200:t=q:w=1.2:g=1.4,"
        "acompressor=threshold=-20dB:ratio=2.2:attack=15:release=120,"
        "loudnorm=I=-16:TP=-1.5:LRA=11"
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
    with wave.open(wav_path, "rb") as w:
        sr = w.getframerate()
        nch = w.getnchannels()
        sw = w.getsampwidth()
        nframes = w.getnframes()
        raw = w.readframes(nframes)

    total_sec = nframes / float(sr)
    if sw != 2:
        return total_sec, 0.08, max(0.5, total_sec - 0.08), []

    ints = struct.unpack(f"<{nframes * nch}h", raw)
    denom = 32768.0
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
    speech_start = active_times[0] if active_times else 0.06
    speech_end = min(total_sec, (active_times[-1] + win_sec) if active_times else total_sec)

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
    words = text.split()
    if not words:
        return []

    sentences = []
    cur = []
    for idx, w in enumerate(words):
        cur.append((idx, w))
        if w.endswith((".", "!", "?")) and idx < len(words) - 1:
            sentences.append(cur)
            cur = []
    if cur:
        sentences.append(cur)

    needed_breaks = len(sentences) - 1
    if needed_breaks > 0 and len(pauses) >= needed_breaks:
        chosen = sorted(
            sorted(pauses, key=lambda p: p[2], reverse=True)[:needed_breaks],
            key=lambda p: p[0],
        )
        sent_weights = [sum(word_weight(w) for _, w in s) for s in sentences]
        total_w = sum(sent_weights)
        active_dur = max(0.5, speech_end - speech_start)

        seg_bounds = []
        prev_start = speech_start
        for p_start, p_end, _ in chosen:
            seg_bounds.append((prev_start, p_start))
            prev_start = p_end
        seg_bounds.append((prev_start, speech_end))

        plausible = True
        for s_w, (b0, b1) in zip(sent_weights, seg_bounds):
            expected = (s_w / total_w) * active_dur
            actual = b1 - b0
            if actual < expected * 0.35 or actual > expected * 2.50:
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
    for ext in (".mp3", ".wav", ".m4a"):
        for pattern in (f"voice{scene_id}{ext}", f"voice_{scene_id}{ext}"):
            candidate = os.path.join(AUDIO_DIR, pattern)
            if os.path.exists(candidate):
                return candidate, pattern
    return None, ""


def main():
    ensure_bgm_and_sfx()
    output = {}
    total_effective_seconds = 0.0

    print("=" * 74)
    print("SIAKAD SECURITY AUDIO MASTERING & SUBTITLE TIMING BUILDER")
    print("=" * 74)

    for sid, meta in SCENES_NARRATIONS.items():
        text = meta["narration"]
        fallback = meta["fallbackSeconds"]
        raw_path, raw_name = find_custom_voice_file(sid)

        if raw_path:
            clean_name = f"voice{sid}_clean.wav"
            clean_path = os.path.join(AUDIO_DIR, clean_name)
            master_voice_audio(raw_path, clean_path)
            rel_path = f"audio/siakad_security/{clean_name}"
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
    main()
