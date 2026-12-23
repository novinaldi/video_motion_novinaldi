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
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio", "golang_modul02")
IMG_DIR = os.path.join(BASE_DIR, "public", "images", "golang_modul02")
OUT_SUBTITLES = os.path.join(
    BASE_DIR, "src", "golangModul02", "constants", "modul02Subtitles.json"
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


def build_ambient_bgm() -> None:
    """32s seamless loop of warm Ambient Studio Tech pad (avoids vocal 1-3.5kHz range)."""
    path = os.path.join(AUDIO_DIR, "bgm_modul02_ambient.wav")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return

    dur = 32.0
    fade_wrap = 0.6
    total_dur = dur + fade_wrap
    n_total = int(SR * total_dur)
    n_out = int(SR * dur)

    chords = [
        [146.83, 220.00, 293.66, 369.99],  # Dmaj7
        [123.47, 185.00, 246.94, 329.63],  # Bm7/add11
        [98.00, 146.83, 220.00, 293.66],   # Gmaj9
        [110.00, 164.81, 246.94, 329.63],  # Asus4/9
    ]
    arp_notes = [
        [293.66, 369.99, 440.00, 554.37],
        [246.94, 293.66, 369.99, 440.00],
        [196.00, 293.66, 369.99, 440.00],
        [220.00, 329.63, 440.00, 493.88],
    ]

    raw = [0.0] * n_total
    lp_prev = 0.0
    for i in range(n_total):
        t = i / SR
        c_idx = int((t % dur) // 8.0) % 4
        lt = (t % dur) % 8.0

        env = math.sin(min(1.0, lt / 1.2) * math.pi * 0.5) * (
            0.84 + 0.16 * math.sin(2.0 * math.pi * lt / 8.0)
        )
        if lt > 7.2:
            env *= 0.86 + 0.14 * math.cos((lt - 7.2) / 0.8 * math.pi)

        pad = 0.0
        for fi, f in enumerate(chords[c_idx]):
            det = 1.0 + (fi - 1.5) * 0.0011
            pad += math.sin(2.0 * math.pi * f * det * t) * (0.28 if fi == 0 else 0.17)
            pad += math.sin(2.0 * math.pi * (f * 2.0) * t) * 0.03

        p_idx = int(lt // 2.0) % 4
        pt = lt % 2.0
        af = arp_notes[c_idx][p_idx]
        a_env = math.sin(min(1.0, pt / 0.035) * math.pi * 0.5) * math.exp(-pt * 2.4)
        arp = (
            math.sin(2.0 * math.pi * af * t) * 0.095
            + math.sin(2.0 * math.pi * af * 2.0 * t) * 0.02
        ) * a_env

        sub = math.sin(2.0 * math.pi * (chords[c_idx][0] * 0.5) * t) * 0.10
        lp_prev = lp_prev + 0.15 * ((pad * env * 0.5 + arp + sub) - lp_prev)
        raw[i] = lp_prev

    n_fade = int(SR * fade_wrap)
    out = raw[:n_out]
    for i in range(n_fade):
        a = i / float(n_fade)
        out[i] = raw[i] * a + raw[n_out + i] * (1.0 - a)

    peak = max(abs(x) for x in out) or 1.0
    norm = 0.72 / peak
    write_wav_mono(path, [x * norm for x in out])


def build_sfx_assets() -> None:
    random.seed(2027)

    # 1. sfx_glass_whoosh.wav (0.44s)
    w_path = os.path.join(AUDIO_DIR, "sfx_glass_whoosh.wav")
    if not os.path.exists(w_path):
        n = int(SR * 0.44)
        s = [0.0] * n
        pink = 0.0
        prev_w = 0.0
        for i in range(n):
            t = i / SR
            u = t / 0.44
            env = math.sin(u * math.pi) ** 1.35
            white = random.random() * 2.0 - 1.0
            pink = 0.92 * pink + 0.08 * white
            hp = white - 0.76 * prev_w
            prev_w = white
            shimmer = (
                math.sin(2.0 * math.pi * (960.0 + 390.0 * u) * t) * 0.10
                + math.sin(2.0 * math.pi * 1567.98 * t) * 0.06
            ) * math.exp(-abs(u - 0.46) * 4.2)
            s[i] = max(-0.92, min(0.92, env * (pink * 0.85 + hp * 0.14) + shimmer))
        write_wav_mono(w_path, s)

    # 2. sfx_code_chime.wav (0.40s)
    c_path = os.path.join(AUDIO_DIR, "sfx_code_chime.wav")
    if not os.path.exists(c_path):
        n = int(SR * 0.40)
        s = [0.0] * n
        for i in range(n):
            t = i / SR
            e1 = math.sin(min(1.0, t / 0.01) * math.pi * 0.5) * math.exp(-t * 9.0)
            na = (math.sin(2.0 * math.pi * 587.33 * t) * 0.45 + math.sin(2.0 * math.pi * 1174.66 * t) * 0.14) * e1
            nb = 0.0
            if t >= 0.09:
                tb = t - 0.09
                e2 = math.sin(min(1.0, tb / 0.01) * math.pi * 0.5) * math.exp(-tb * 8.2)
                nb = (math.sin(2.0 * math.pi * 880.0 * tb) * 0.48 + math.sin(2.0 * math.pi * 1760.0 * tb) * 0.14) * e2
            s[i] = max(-0.92, min(0.92, na + nb))
        write_wav_mono(c_path, s)

    # 3. sfx_mech_typing.wav (2.40s seamless tactile soft linear/tactile mechanical keyboard loop)
    k_path = os.path.join(AUDIO_DIR, "sfx_mech_typing.wav")
    if not os.path.exists(k_path):
        dur = 2.40
        n = int(SR * dur)
        s = [0.0] * n
        # Natural human typing rhythm offsets (approx 7-9 soft keystrokes per second)
        key_times = []
        cursor = 0.05
        while cursor < dur - 0.08:
            key_times.append(cursor)
            # Slight cadence variation with occasional mini breath pause
            if random.random() < 0.12:
                cursor += random.uniform(0.20, 0.30)
            else:
                cursor += random.uniform(0.085, 0.155)

        for kt in key_times:
            start_i = int(kt * SR)
            pitch = random.uniform(0.88, 1.15)
            amp = random.uniform(0.55, 0.92)
            key_len = int(0.055 * SR)
            prev_n = 0.0
            for j in range(key_len):
                idx = start_i + j
                if idx >= n:
                    break
                tj = j / SR
                # Warm lubricated tactile thock (avoid harsh metallic highs)
                thock = math.sin(2.0 * math.pi * 195.0 * pitch * tj) * math.exp(-tj * 92.0) * 0.55
                body = math.sin(2.0 * math.pi * 520.0 * pitch * tj) * math.exp(-tj * 140.0) * 0.25
                w_noise = random.random() * 2.0 - 1.0
                # Soft band-ish click transient
                lp = 0.55 * prev_n + 0.45 * w_noise
                prev_n = lp
                click = lp * math.exp(-tj * 260.0) * 0.48
                s[idx] = max(-0.92, min(0.92, s[idx] + amp * (thock + body + click)))
        write_wav_mono(k_path, s)


def build_paper_grain() -> None:
    os.makedirs(IMG_DIR, exist_ok=True)
    path = os.path.join(IMG_DIR, "paper_grain.png")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return

    w, h = 256, 256
    random.seed(2028)
    raw = bytearray()
    for y in range(h):
        raw.append(0)
        for x in range(w):
            v = random.randint(192, 244)
            a = random.randint(7, 20)
            if (x + y * 5) % 19 == 0:
                a = min(30, a + 8)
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

    tokens: list[tuple[str, float]] = []
    for p_idx, words in enumerate(para_words):
        for w_idx, w in enumerate(words):
            clean_len = max(2, len(re.sub(r"[^\w]", "", w)))
            wt = float(clean_len) + 1.4
            if w.endswith((".", "!", "?")):
                wt += 4.2
            elif w.endswith((",", ";", ":")):
                wt += 2.2
            if w_idx == len(words) - 1 and p_idx < len(para_words) - 1:
                wt += 5.0
            tokens.append((w, wt))

    sum_wt = sum(wt for _, wt in tokens) or 1.0
    cursor_ms = float(lead_ms)
    out_words: list[dict] = []
    for idx, (word, wt) in enumerate(tokens):
        dur = (wt / sum_wt) * usable_ms
        st = int(round(cursor_ms))
        en = int(round(cursor_ms + dur))
        out_words.append(
            {
                "index": idx,
                "word": word,
                "startMs": st,
                "endMs": max(st + 90, en),
            }
        )
        cursor_ms += dur

    return out_words, step_weights


def build_subtitles_json() -> None:
    os.makedirs(os.path.dirname(OUT_SUBTITLES), exist_ok=True)
    scenes_out: dict[str, dict] = {}
    total_sec = 0.0

    for sid in range(1, 9):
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
                audio_file = f"audio/golang_modul02/voice{sid}.{ext}"
                measured_sec = measure_audio_seconds(cand)
                break

        has_audio = measured_sec is not None
        dur_sec = (
            round(measured_sec, 3)
            if measured_sec is not None
            else round(word_count / 2.28 + 3.0, 2)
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
        print(f"Scene {sid:02d}: {word_count:3d} kata | {len(paragraphs)} step | {status}")

    payload = {
        "totalEstimatedOrActualSeconds": round(total_sec, 2),
        "scenes": scenes_out,
    }
    with open(OUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    print(f"Total durasi 8 scene: {total_sec:.2f}s ({total_sec / 60:.2f} menit)")


if __name__ == "__main__":
    build_ambient_bgm()
    build_sfx_assets()
    build_paper_grain()
    build_subtitles_json()
    print("BGM, SFX (termasuk sfx_mech_typing.wav), paper_grain.png, dan modul02Subtitles.json selesai.")
