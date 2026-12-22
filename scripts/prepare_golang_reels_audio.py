import json
import os
import re
import subprocess

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio", "golang_modul01")
REELS_AUDIO_DIR = os.path.join(SRC_AUDIO_DIR, "reels")
OUT_SUBTITLES = os.path.join(
    BASE_DIR, "src", "golangModul01", "reels", "reelsSubtitles.json"
)

CLIPS = [
    {
        "id": 1,
        "source": "voice1.mp3",
        "start": 0.00,
        "end": 7.55,
        "text": "Halo, ketemu kembali bersama saya Novinaldi. Kita coba belajar yuk bahasa pemrograman Go di Modul 01.",
    },
    {
        "id": 2,
        "source": "voice2.mp3",
        "start": 0.30,
        "end": 16.40,
        "text": "Jika teman-teman sudah terbiasa membangun aplikasi dengan PHP dan Laravel, sebenarnya kalian sudah memiliki modal besar. Kita sudah paham alur HTTP Request dan Response, Routing, Middleware, ORM, MVC, serta konsep OOP.",
    },
    {
        "id": 3,
        "source": "voice6.mp3",
        "start": 0.00,
        "end": 12.60,
        "text": "Sekarang kita siapkan editor kode. Rekomendasi utama pada modul ini adalah Zed IDE karena sangat cepat dan sudah memiliki integrasi Language Server Protocol untuk Go secara bawaan.",
    },
    {
        "id": 4,
        "source": "voice8.mp3",
        "start": 94.85,
        "end": 107.75,
        "text": "Terakhir, coba kompilasi menjadi aplikasi mandiri dengan mengetik go build, lalu jalankan hasilnya menggunakan perintah titik backslash latihan-hello.exe.",
    },
    {
        "id": 5,
        "source": "voice9.mp3",
        "start": 70.95,
        "end": 79.56,
        "text": "Saya Novinaldi, terima kasih sudah belajar bersama, terus praktikkan langsung dengan profil Anda sendiri, dan sampai jumpa pada modul Go berikutnya!",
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
    lead_ms = 220
    tail_ms = 280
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


def main() -> None:
    os.makedirs(REELS_AUDIO_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(OUT_SUBTITLES), exist_ok=True)

    scenes_payload: dict[str, dict] = {}
    total_audio_sec = 0.0

    for clip in CLIPS:
        cid = clip["id"]
        src = os.path.join(SRC_AUDIO_DIR, clip["source"])
        dst = os.path.join(REELS_AUDIO_DIR, f"reels_{cid}.mp3")
        dur_target = round(clip["end"] - clip["start"], 3)
        fade_out_start = max(0.05, dur_target - 0.05)

        cmd = [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-ss",
            str(clip["start"]),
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
            dst,
        ]
        subprocess.run(cmd, check=True)

        actual_sec = round(measure_duration(dst), 3)
        total_audio_sec += actual_sec
        words = compute_words(clip["text"], int(actual_sec * 1000))

        scenes_payload[str(cid)] = {
            "id": cid,
            "audioFile": f"audio/golang_modul01/reels/reels_{cid}.mp3",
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
    print(f"Total audio 5 klip Reels: {total_audio_sec:.2f}s -> {OUT_SUBTITLES}")


if __name__ == "__main__":
    main()
