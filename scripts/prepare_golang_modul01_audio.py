import json
import math
import os
import random
import re
import struct
import subprocess
import wave
import zlib

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio", "golang_modul01")
IMG_DIR = os.path.join(BASE_DIR, "public", "images", "golang_modul01")
OUT_SUBTITLES = os.path.join(
    BASE_DIR, "src", "golangModul01", "constants", "golangSubtitles.json"
)

SR = 44100


def write_wav_mono(path: str, samples: list[float], sr: int = SR) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        buf = bytearray()
        for s in samples:
            v = max(-32767, min(32767, int(s * 32767)))
            buf.extend(struct.pack("<h", v))
        w.writeframes(bytes(buf))


def build_ambient_bgm() -> str:
    """
    Generate a 32-second seamless loop of warm Ambient Tech / Soft Rhodes Pad:
    - Chord progression: Cmaj9 -> Am9 -> Fmaj9 -> G6 (8s each)
    - Warm low-mid harmonics + gentle bell arpeggio avoiding vocal frequencies (1-3.5kHz)
    - Low-pass smoothed and crossfaded for seamless looping.
    """
    path = os.path.join(AUDIO_DIR, "bgm_golang_ambient.wav")
    dur = 32.0
    fade_wrap = 0.6
    total_dur = dur + fade_wrap
    n_total = int(SR * total_dur)
    n_out = int(SR * dur)

    # Frequencies chosen in warm low-mid octave (C3..E4) so narration stays crystal clear
    chords = [
        # Cmaj9: C3, G3, D4, E4
        [130.81, 196.00, 293.66, 329.63],
        # Am9: A2, E3, B3, C4
        [110.00, 164.81, 246.94, 261.63],
        # Fmaj9: F2, C3, G3, A3
        [87.31, 130.81, 196.00, 220.00],
        # G6: G2, D3, B3, E4
        [98.00, 146.83, 246.94, 329.63],
    ]
    arp_notes = [
        [261.63, 329.63, 392.00, 493.88],
        [220.00, 261.63, 329.63, 493.88],
        [174.61, 261.63, 329.63, 392.00],
        [196.00, 293.66, 329.63, 392.00],
    ]

    raw = [0.0] * n_total
    lp_prev = 0.0
    for i in range(n_total):
        t = i / SR
        chord_idx = int((t % dur) // 8.0) % 4
        local_t = (t % dur) % 8.0

        # Soft swell envelope per 8s chord bar
        bar_env = math.sin(min(1.0, local_t / 1.1) * math.pi * 0.5) * (
            0.82 + 0.18 * math.sin(2.0 * math.pi * local_t / 8.0)
        )
        if local_t > 7.2:
            bar_env *= 0.85 + 0.15 * math.cos((local_t - 7.2) / 0.8 * math.pi)

        pad = 0.0
        for f_idx, freq in enumerate(chords[chord_idx]):
            # Subtle organic chorus detune
            detune = 1.0 + (f_idx - 1.5) * 0.0012
            pad += math.sin(2.0 * math.pi * freq * detune * t) * (
                0.28 if f_idx == 0 else 0.18
            )
            pad += math.sin(2.0 * math.pi * (freq * 2.0) * t) * 0.035

        # Gentle soft electric-piano pulse every 2.0 seconds
        pulse_idx = int(local_t // 2.0) % 4
        pulse_t = local_t % 2.0
        arp_f = arp_notes[chord_idx][pulse_idx]
        arp_env = math.sin(min(1.0, pulse_t / 0.035) * math.pi * 0.5) * math.exp(
            -pulse_t * 2.3
        )
        arp = (
            math.sin(2.0 * math.pi * arp_f * t) * 0.11
            + math.sin(2.0 * math.pi * (arp_f * 2.0) * t) * 0.025
        ) * arp_env

        # Gentle sub warmth
        sub = math.sin(2.0 * math.pi * (chords[chord_idx][0] * 0.5) * t) * 0.11

        sample = pad * bar_env * 0.52 + arp + sub
        # Single-pole warm low-pass filter
        lp_prev = lp_prev + 0.16 * (sample - lp_prev)
        raw[i] = lp_prev

    # Seamless crossfade tail back onto start
    n_fade = int(SR * fade_wrap)
    out = raw[:n_out]
    for i in range(n_fade):
        alpha = i / float(n_fade)
        out[i] = raw[i] * alpha + raw[n_out + i] * (1.0 - alpha)

    peak = max(abs(x) for x in out) or 1.0
    norm = 0.72 / peak
    write_wav_mono(path, [x * norm for x in out])
    return path


def build_sfx_assets() -> None:
    # 1. sfx_glass_whoosh.wav (0.42s): airy sweep + soft paper brush + glass shimmer
    random.seed(2026)
    n1 = int(SR * 0.42)
    s1 = [0.0] * n1
    pink = 0.0
    prev_w = 0.0
    for i in range(n1):
        t = i / SR
        u = t / 0.42
        env = math.sin(u * math.pi) ** 1.4
        white = random.random() * 2.0 - 1.0
        pink = 0.92 * pink + 0.08 * white
        paper_hp = white - 0.75 * prev_w
        prev_w = white
        shimmer = (
            math.sin(2.0 * math.pi * (980.0 + 380.0 * u) * t) * 0.11
            + math.sin(2.0 * math.pi * 1567.98 * t) * 0.07
        ) * math.exp(-abs(u - 0.45) * 4.5)
        s1[i] = max(-0.92, min(0.92, env * (pink * 0.85 + paper_hp * 0.14) + shimmer))
    write_wav_mono(os.path.join(AUDIO_DIR, "sfx_glass_whoosh.wav"), s1)

    # 2. sfx_soft_pop.wav (0.16s): clean rounded glass-clay pop
    n2 = int(SR * 0.16)
    s2 = [0.0] * n2
    phase = 0.0
    for i in range(n2):
        t = i / SR
        freq = 330.0 + 310.0 * (1.0 - math.exp(-t * 28.0))
        phase += 2.0 * math.pi * freq / SR
        env = math.sin(min(1.0, t / 0.012) * math.pi * 0.5) * math.exp(-t * 24.0)
        s2[i] = max(-0.92, min(0.92, math.sin(phase) * env * 0.78))
    write_wav_mono(os.path.join(AUDIO_DIR, "sfx_soft_pop.wav"), s2)

    # 3. sfx_code_chime.wav (0.42s): two-note modern glass chime (E5 -> B5)
    n3 = int(SR * 0.42)
    s3 = [0.0] * n3
    for i in range(n3):
        t = i / SR
        e1 = math.sin(min(1.0, t / 0.01) * math.pi * 0.5) * math.exp(-t * 9.0)
        n_a = (
            math.sin(2.0 * math.pi * 659.25 * t) * 0.45
            + math.sin(2.0 * math.pi * 1318.5 * t) * 0.15
        ) * e1
        n_b = 0.0
        if t >= 0.095:
            tb = t - 0.095
            e2 = math.sin(min(1.0, tb / 0.01) * math.pi * 0.5) * math.exp(-tb * 8.0)
            n_b = (
                math.sin(2.0 * math.pi * 987.77 * tb) * 0.48
                + math.sin(2.0 * math.pi * 1975.53 * tb) * 0.14
            ) * e2
        s3[i] = max(-0.92, min(0.92, n_a + n_b))
    write_wav_mono(os.path.join(AUDIO_DIR, "sfx_code_chime.wav"), s3)


def build_paper_grain() -> str:
    os.makedirs(IMG_DIR, exist_ok=True)
    path = os.path.join(IMG_DIR, "paper_grain.png")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return path

    w, h = 256, 256
    random.seed(1309)
    raw = bytearray()
    for y in range(h):
        raw.append(0)
        for x in range(w):
            v = random.randint(190, 244)
            a = random.randint(8, 22)
            if (x + y * 5) % 19 == 0:
                a = min(34, a + 9)
            raw.extend((v, max(0, v - 5), max(0, v - 12), a))

    def png_chunk(tag: bytes, data: bytes) -> bytes:
        return (
            struct.pack(">I", len(data))
            + tag
            + data
            + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
        )

    png_bytes = (
        b"\x89PNG\r\n\x1a\n"
        + png_chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
        + png_chunk(b"IDAT", zlib.compress(bytes(raw), 9))
        + png_chunk(b"IEND", b"")
    )
    with open(path, "wb") as f:
        f.write(png_bytes)
    return path


def measure_audio_seconds(audio_path: str) -> float | None:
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
    return None


def compute_word_timings(
    paragraphs: list[str], duration_ms: int
) -> tuple[list[dict], list[float]]:
    lead_ms = 260
    tail_ms = 420
    usable_ms = max(1000, duration_ms - lead_ms - tail_ms)

    para_words: list[list[str]] = [
        [w for w in re.split(r"\s+", p.strip()) if w] for p in paragraphs if p.strip()
    ]
    para_counts = [len(pw) for pw in para_words]
    total_w = sum(para_counts) or 1
    step_weights = [round(c / total_w, 5) for c in para_counts]

    # Weight each word by character length + punctuation pause + paragraph pause
    tokens: list[tuple[str, float]] = []
    for p_idx, words in enumerate(para_words):
        for w_idx, w in enumerate(words):
            clean_len = max(2, len(re.sub(r"[^\w]", "", w)))
            weight = float(clean_len) + 1.4
            if w.endswith((".", "!", "?")):
                weight += 4.2
            elif w.endswith((",", ";", ":")):
                weight += 2.2
            if w_idx == len(words) - 1 and p_idx < len(para_words) - 1:
                weight += 5.0
            tokens.append((w, weight))

    sum_weight = sum(wt for _, wt in tokens) or 1.0
    cursor_ms = float(lead_ms)
    out_words: list[dict] = []
    for idx, (word, wt) in enumerate(tokens):
        dur = (wt / sum_weight) * usable_ms
        start_ms = int(round(cursor_ms))
        end_ms = int(round(cursor_ms + dur))
        out_words.append(
            {
                "index": idx,
                "word": word,
                "startMs": start_ms,
                "endMs": max(start_ms + 90, end_ms),
            }
        )
        cursor_ms += dur

    return out_words, step_weights


def build_subtitles_json() -> None:
    os.makedirs(os.path.dirname(OUT_SUBTITLES), exist_ok=True)
    scenes_out: dict[str, dict] = {}
    total_sec = 0.0

    for sid in range(1, 10):
        txt_path = os.path.join(AUDIO_DIR, f"voice{sid}.txt")
        with open(txt_path, "r", encoding="utf-8") as f:
            raw_txt = f.read().strip()

        paragraphs = [p.strip() for p in re.split(r"\r?\n\s*\r?\n", raw_txt) if p.strip()]
        word_count = sum(len(p.split()) for p in paragraphs)

        audio_file = None
        measured_sec = None
        for ext in ("mp3", "wav"):
            cand = os.path.join(AUDIO_DIR, f"voice{sid}.{ext}")
            if os.path.exists(cand) and os.path.getsize(cand) > 0:
                audio_file = f"audio/golang_modul01/voice{sid}.{ext}"
                measured_sec = measure_audio_seconds(cand)
                break

        has_audio = measured_sec is not None
        dur_sec = (
            round(measured_sec, 3)
            if measured_sec is not None
            else max(65.0, round(word_count / 2.38 + 2.5, 2))
        )
        total_sec += dur_sec

        words, step_weights = compute_word_timings(paragraphs, int(dur_sec * 1000))
        scenes_out[str(sid)] = {
            "id": sid,
            "hasAudio": has_audio,
            "audioFile": audio_file,
            "durationSeconds": dur_sec,
            "wordCount": word_count,
            "stepWeights": step_weights,
            "words": words,
        }
        status = f"AUDIO ({dur_sec:.2f}s)" if has_audio else f"EST ({dur_sec:.2f}s)"
        print(
            f"Scene {sid:02d}: {word_count:3d} kata | {len(paragraphs)} step | {status}"
        )

    payload = {
        "totalEstimatedOrActualSeconds": round(total_sec, 2),
        "scenes": scenes_out,
    }
    with open(OUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    print(f"Total durasi 9 scene: {total_sec:.2f}s ({total_sec / 60:.2f} menit)")


if __name__ == "__main__":
    build_ambient_bgm()
    build_sfx_assets()
    build_paper_grain()
    build_subtitles_json()
    print("BGM, SFX, paper_grain.png, dan golangSubtitles.json selesai dibuat.")
