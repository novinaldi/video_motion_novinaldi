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
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio", "golang_modul03")
IMG_DIR = os.path.join(BASE_DIR, "public", "images", "golang_modul03")
OUT_SUBTITLES = os.path.join(
    BASE_DIR, "src", "golangModul03", "constants", "modul03Subtitles.json"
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
    """32s seamless loop of warm Studio Sapphire-Tech pad (stays clear of vocal range)."""
    path = os.path.join(AUDIO_DIR, "bgm_modul03_ambient.wav")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return

    dur = 32.0
    fade_wrap = 0.6
    total_dur = dur + fade_wrap
    n_total = int(SR * total_dur)
    n_out = int(SR * dur)

    chords = [
        [130.81, 196.00, 261.63, 329.63],  # Cmaj7
        [110.00, 164.81, 220.00, 293.66],  # Am9
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [146.83, 220.00, 261.63, 329.63],  # Dm9
    ]
    arp_notes = [
        [261.63, 329.63, 392.00, 493.88],
        [220.00, 261.63, 329.63, 392.00],
        [261.63, 329.63, 392.00, 440.00],
        [293.66, 349.23, 392.00, 440.00],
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
            det = 1.0 + (fi - 1.5) * 0.0012
            pad += math.sin(2.0 * math.pi * f * det * t) * (0.28 if fi == 0 else 0.17)
            pad += math.sin(2.0 * math.pi * (f * 2.0) * t) * 0.03

        p_idx = int(lt // 2.0) % 4
        pt = lt % 2.0
        af = arp_notes[c_idx][p_idx]
        a_env = math.sin(min(1.0, pt / 0.035) * math.pi * 0.5) * math.exp(-pt * 2.3)
        arp = (
            math.sin(2.0 * math.pi * af * t) * 0.09
            + math.sin(2.0 * math.pi * af * 2.0 * t) * 0.02
        ) * a_env

        sub = math.sin(2.0 * math.pi * (chords[c_idx][0] * 0.5) * t) * 0.10
        lp_prev = lp_prev + 0.14 * ((pad * env * 0.5 + arp + sub) - lp_prev)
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
    random.seed(2028)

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
                math.sin(2.0 * math.pi * (380.0 + 960.0 * u) * t) * 0.14
                + math.sin(2.0 * math.pi * (760.0 + 620.0 * (1.0 - u)) * t) * 0.07
            )
            s[i] = (pink * 0.45 + hp * 0.22 + shimmer) * env
        peak = max(abs(x) for x in s) or 1.0
        write_wav_mono(w_path, [x * (0.72 / peak) for x in s])

    # 2. sfx_code_chime.wav (0.40s)
    c_path = os.path.join(AUDIO_DIR, "sfx_code_chime.wav")
    if not os.path.exists(c_path):
        n = int(SR * 0.40)
        s = [0.0] * n
        for i in range(n):
            t = i / SR
            e1 = math.exp(-t * 11.0)
            e2 = math.exp(-max(0.0, t - 0.06) * 10.0) if t > 0.06 else 0.0
            v = (
                math.sin(2.0 * math.pi * 659.25 * t) * 0.50 * e1
                + math.sin(2.0 * math.pi * 987.77 * t) * 0.42 * e2
            )
            s[i] = v
        peak = max(abs(x) for x in s) or 1.0
        write_wav_mono(c_path, [x * (0.68 / peak) for x in s])

    # 3. sfx_mech_typing.wav (2.40s tactile soft mechanical keyboard loop)
    t_path = os.path.join(AUDIO_DIR, "sfx_mech_typing.wav")
    if not os.path.exists(t_path):
        dur = 2.40
        n = int(SR * dur)
        s = [0.0] * n
        hits = [
            0.06, 0.19, 0.30, 0.44, 0.56, 0.72, 0.85, 0.96, 1.12, 1.24,
            1.38, 1.50, 1.66, 1.79, 1.92, 2.08, 2.21,
        ]
        for ht in hits:
            start = int(ht * SR)
            pitch = random.uniform(1180.0, 1680.0)
            thock = random.uniform(170.0, 240.0)
            amp = random.uniform(0.55, 0.95)
            key_len = int(SR * 0.048)
            for k in range(key_len):
                idx = start + k
                if idx >= n:
                    break
                kt = k / SR
                click_env = math.exp(-kt * 210.0)
                thock_env = math.exp(-kt * 95.0)
                noise = (random.random() * 2.0 - 1.0) * click_env * 0.45
                tone = math.sin(2.0 * math.pi * pitch * kt) * click_env * 0.25
                body = math.sin(2.0 * math.pi * thock * kt) * thock_env * 0.55
                s[idx] += (noise + tone + body) * amp
        lp = 0.0
        for i in range(n):
            lp = lp + 0.38 * (s[i] - lp)
            s[i] = lp
        peak = max(abs(x) for x in s) or 1.0
        write_wav_mono(t_path, [x * (0.58 / peak) for x in s])


def build_paper_grain_png() -> None:
    """Pure Python PNG generator (zero Pillow dependency)."""
    path = os.path.join(IMG_DIR, "paper_grain.png")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return
    os.makedirs(IMG_DIR, exist_ok=True)
    w, h = 256, 256
    random.seed(909)
    raw = bytearray()
    for _y in range(h):
        raw.append(0)
        for _x in range(w):
            v = random.randint(108, 150)
            a = random.randint(10, 28)
            raw.extend((v, v, v, a))

    def chunk(tag: bytes, data: bytes) -> bytes:
        crc = zlib.crc32(tag + data) & 0xFFFFFFFF
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", crc)

    ihdr = struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(bytes(raw), 6)) + chunk(b"IEND", b"")
    with open(path, "wb") as f:
        f.write(png)


def measure_audio_seconds(path: str) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            path,
        ],
        text=True,
    ).strip()
    return float(out)


def split_paragraphs(text: str) -> list[str]:
    return [p.strip() for p in re.split(r"\n\s*\n", text.strip()) if p.strip()]


def build_word_timings(text: str, duration_ms: int) -> list[dict]:
    lead_ms = 240
    tail_ms = 360
    usable_ms = max(1000, duration_ms - lead_ms - tail_ms)
    raw_words = [w for w in re.split(r"\s+", text.strip()) if w]
    weights = []
    for w in raw_words:
        cl = max(2, len(re.sub(r"[^\w]", "", w)))
        wt = float(cl) + 1.4
        if w.endswith((".", "!", "?")):
            wt += 4.2
        elif w.endswith((",", ";", ":")):
            wt += 2.2
        weights.append(wt)
    total_wt = sum(weights) or 1.0
    cursor = float(lead_ms)
    out = []
    for idx, (word, wt) in enumerate(zip(raw_words, weights)):
        dur = (wt / total_wt) * usable_ms
        st = int(round(cursor))
        en = int(round(cursor + dur))
        out.append({"index": idx, "word": word, "startMs": st, "endMs": max(st + 80, en)})
        cursor += dur
    return out


def main() -> None:
    os.makedirs(AUDIO_DIR, exist_ok=True)
    os.makedirs(IMG_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(OUT_SUBTITLES), exist_ok=True)

    build_ambient_bgm()
    build_sfx_assets()
    build_paper_grain_png()

    scenes = {}
    total_sec = 0.0

    for i in range(1, 10):
        txt_path = os.path.join(AUDIO_DIR, f"voice{i}.txt")
        with open(txt_path, "r", encoding="utf-8") as f:
            text = f.read().strip()

        paras = split_paragraphs(text)
        para_word_counts = [max(1, len(re.findall(r"\S+", p))) for p in paras]
        sum_words = sum(para_word_counts)
        step_weights = [round(wc / sum_words, 4) for wc in para_word_counts]

        mp3_path = os.path.join(AUDIO_DIR, f"voice{i}.mp3")
        wav_path = os.path.join(AUDIO_DIR, f"voice{i}.wav")
        audio_file = None
        has_audio = False

        if os.path.exists(mp3_path):
            dur_sec = measure_audio_seconds(mp3_path)
            audio_file = f"audio/golang_modul03/voice{i}.mp3"
            has_audio = True
        elif os.path.exists(wav_path):
            dur_sec = measure_audio_seconds(wav_path)
            audio_file = f"audio/golang_modul03/voice{i}.wav"
            has_audio = True
        else:
            # Conservative estimate (~2.25 words/sec + pause buffer)
            dur_sec = round(sum_words / 2.25 + 2.5, 2)

        total_sec += dur_sec
        words = build_word_timings(text, int(round(dur_sec * 1000)))
        scenes[str(i)] = {
            "id": i,
            "hasAudio": has_audio,
            "audioFile": audio_file,
            "durationSeconds": round(dur_sec, 3),
            "wordCount": sum_words,
            "stepWeights": step_weights,
            "words": words,
        }
        status = f"AUDIO ({dur_sec:.2f}s)" if has_audio else f"EST ({dur_sec:.2f}s)"
        print(f"Scene {i:02d}: {sum_words} kata | {len(paras)} step | {status}")

    payload = {
        "totalEstimatedOrActualSeconds": round(total_sec, 2),
        "scenes": scenes,
    }
    with open(OUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Total durasi 9 scene: {total_sec:.2f}s ({total_sec / 60:.2f} menit)")
    print("BGM, SFX (termasuk sfx_mech_typing.wav), paper_grain.png, dan modul03Subtitles.json selesai.")


if __name__ == "__main__":
    main()
