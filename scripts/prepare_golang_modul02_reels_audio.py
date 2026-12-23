import json
import os
import re
import subprocess

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio", "golang_modul02")
REELS_AUDIO_DIR = os.path.join(SRC_AUDIO_DIR, "reels")
OUT_SUBTITLES = os.path.join(
    BASE_DIR, "src", "golangModul02", "reels", "reelsSubtitles.json"
)

# Exact silence-aligned cuts from existing voice1, voice2, voice4, voice5, voice8.mp3
# Total target: ~50-56s (guaranteed <= 60s Reels/Shorts/TikTok)
CLIPS = [
    {
        "id": 1,
        "parts": [
            {"source": "voice1.mp3", "start": 0.00, "end": 3.65},
            {"source": "voice1.mp3", "start": 17.85, "end": 23.15},
        ],
        "text": "Halo, ketemu kembali bersama saya Novinaldi. Sekarang di Modul 02, kita masuk ke fondasi inti bahasa pemrograman Go.",
    },
    {
        "id": 2,
        "parts": [
            {"source": "voice2.mp3", "start": 10.10, "end": 21.40},
        ],
        "text": "Dua perbedaan visual yang langsung terasa saat pindah dari PHP ke Go adalah Go tidak memakai simbol dolar di depan nama variabel, dan tidak memakai titik koma di akhir baris.",
    },
    {
        "id": 3,
        "parts": [
            {"source": "voice4.mp3", "start": 65.45, "end": 75.30},
        ],
        "text": "Ini hal menarik lainnya: Go tidak memiliki keyword while maupun foreach. Semua kebutuhan perulangan hanya memakai satu keyword, yaitu for.",
    },
    {
        "id": 4,
        "parts": [
            {"source": "voice5.mp3", "start": 44.60, "end": 55.75},
        ],
        "text": "Berbeda dengan PHP yang memakai try-catch-finally dan melemparkan exception, di Go error diperlakukan sebagai nilai biasa dan diperiksa secara eksplisit memakai pola if err tidak sama dengan nil.",
    },
    {
        "id": 5,
        "parts": [
            {"source": "voice8.mp3", "start": 68.15, "end": 77.06},
        ],
        "text": "Saya Novinaldi, terima kasih sudah belajar bersama, terus praktikkan langsung, dan sampai jumpa di Modul 03: Dari OOP PHP ke Cara Go!",
    },
]


def measure_duration(path: str) -> float:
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


def compute_words(text: str, duration_ms: int) -> list[dict]:
    lead_ms = 200
    tail_ms = 260
    usable_ms = max(1000, duration_ms - lead_ms - tail_ms)
    raw_words = [w for w in re.split(r"\s+", text.strip()) if w]

    weights: list[float] = []
    for w in raw_words:
        clean_len = max(2, len(re.sub(r"[^\w]", "", w)))
        wt = float(clean_len) + 1.5
        if w.endswith((".", "!", "?")):
            wt += 4.2
        elif w.endswith((",", ";", ":")):
            wt += 2.2
        weights.append(wt)

    total_wt = sum(weights) or 1.0
    cursor = float(lead_ms)
    result: list[dict] = []
    for idx, (word, wt) in enumerate(zip(raw_words, weights)):
        dur = (wt / total_wt) * usable_ms
        st = int(round(cursor))
        en = int(round(cursor + dur))
        result.append(
            {
                "index": idx,
                "word": word,
                "startMs": st,
                "endMs": max(st + 90, en),
            }
        )
        cursor += dur
    return result


def build_clip(clip: dict) -> float:
    cid = clip["id"]
    parts = clip["parts"]
    dst = os.path.join(REELS_AUDIO_DIR, f"reels_{cid}.mp3")

    if len(parts) == 1:
        p = parts[0]
        src = os.path.join(SRC_AUDIO_DIR, p["source"])
        dur_target = round(p["end"] - p["start"], 3)
        fade_out_start = max(0.05, dur_target - 0.06)
        cmd = [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-ss",
            str(p["start"]),
            "-t",
            str(dur_target),
            "-i",
            src,
            "-af",
            f"afade=t=in:st=0:d=0.03,afade=t=out:st={fade_out_start:.3f}:d=0.05",
            "-ar",
            "24000",
            "-ac",
            "1",
            "-b:a",
            "160k",
            dst,
        ]
        subprocess.run(cmd, check=True)
    else:
        tmp_files = []
        list_path = os.path.join(REELS_AUDIO_DIR, f"_tmp_list_{cid}.txt")
        try:
            for idx, p in enumerate(parts):
                src = os.path.join(SRC_AUDIO_DIR, p["source"])
                tmp = os.path.join(REELS_AUDIO_DIR, f"_tmp_{cid}_{idx}.mp3")
                dur_target = round(p["end"] - p["start"], 3)
                fade_out_start = max(0.05, dur_target - 0.05)
                cmd = [
                    "ffmpeg",
                    "-y",
                    "-v",
                    "error",
                    "-ss",
                    str(p["start"]),
                    "-t",
                    str(dur_target),
                    "-i",
                    src,
                    "-af",
                    f"afade=t=in:st=0:d=0.025,afade=t=out:st={fade_out_start:.3f}:d=0.045",
                    "-ar",
                    "24000",
                    "-ac",
                    "1",
                    "-b:a",
                    "160k",
                    tmp,
                ]
                subprocess.run(cmd, check=True)
                tmp_files.append(tmp)

            with open(list_path, "w", encoding="utf-8") as lf:
                for tmp in tmp_files:
                    escaped = tmp.replace("\\", "/")
                    lf.write(f"file '{escaped}'\n")

            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-v",
                    "error",
                    "-f",
                    "concat",
                    "-safe",
                    "0",
                    "-i",
                    list_path,
                    "-ar",
                    "24000",
                    "-ac",
                    "1",
                    "-b:a",
                    "160k",
                    dst,
                ],
                check=True,
            )
        finally:
            for tmp in tmp_files:
                if os.path.exists(tmp):
                    os.remove(tmp)
            if os.path.exists(list_path):
                os.remove(list_path)

    return round(measure_duration(dst), 3)


def main() -> None:
    os.makedirs(REELS_AUDIO_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(OUT_SUBTITLES), exist_ok=True)

    scenes_payload: dict[str, dict] = {}
    total_audio_sec = 0.0

    for clip in CLIPS:
        cid = clip["id"]
        actual_sec = build_clip(clip)
        total_audio_sec += actual_sec
        words = compute_words(clip["text"], int(actual_sec * 1000))

        scenes_payload[str(cid)] = {
            "id": cid,
            "audioFile": f"audio/golang_modul02/reels/reels_{cid}.mp3",
            "durationSeconds": actual_sec,
            "text": clip["text"],
            "words": words,
        }
        print(f"reels_{cid}.mp3: {actual_sec:.2f}s | {len(words)} kata")

    payload = {
        "totalAudioSeconds": round(total_audio_sec, 2),
        "scenes": scenes_payload,
    }
    with open(OUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    print(f"Total audio 5 klip Reels Modul 02: {total_audio_sec:.2f}s -> {OUT_SUBTITLES}")


if __name__ == "__main__":
    main()
