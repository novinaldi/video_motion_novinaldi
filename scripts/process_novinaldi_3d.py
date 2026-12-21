import collections
import os
import sys
from PIL import Image


def process_magenta_cutout(src_path: str, dst_path: str) -> None:
    img = Image.open(src_path).convert("RGB")
    w, h = img.size
    px = img.load()

    # Magenta strength: high R and high B relative to G
    def mag_score(r: int, g: int, b: int) -> float:
        return min(r, b) - g - 0.35 * abs(r - b)

    # 1. BFS flood fill from image borders AND any enclosed pure-magenta pockets (arm loops)
    visited = [[False] * w for _ in range(h)]
    is_bg = [[False] * w for _ in range(h)]
    q: collections.deque[tuple[int, int]] = collections.deque()

    for y in range(h):
        for x in range(w):
            is_border = x == 0 or x == w - 1 or y == 0 or y == h - 1
            r, g, b = px[x, y]
            ms = mag_score(r, g, b)
            if (is_border and ms > 20) or ms > 95:
                visited[y][x] = True
                is_bg[y][x] = True
                q.append((x, y))

    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h and not visited[ny][nx]:
                visited[ny][nx] = True
                r, g, b = px[nx, ny]
                if mag_score(r, g, b) > 18:
                    is_bg[ny][nx] = True
                    q.append((nx, ny))

    # 2. Identify 3-pixel boundary band around background for smooth alpha & despill
    dist_to_bg = [[99] * w for _ in range(h)]
    dq: collections.deque[tuple[int, int]] = collections.deque()
    for y in range(h):
        for x in range(w):
            if is_bg[y][x]:
                dist_to_bg[y][x] = 0
                dq.append((x, y))

    while dq:
        cx, cy = dq.popleft()
        d = dist_to_bg[cy][cx]
        if d >= 4:
            continue
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h and dist_to_bg[ny][nx] > d + 1:
                dist_to_bg[ny][nx] = d + 1
                dq.append((nx, ny))

    # 3. Build RGBA output with smooth edge alpha and magenta despill
    out = Image.new("RGBA", (w, h))
    opx = out.load()

    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            d = dist_to_bg[y][x]
            ms = mag_score(r, g, b)

            if is_bg[y][x]:
                if ms >= 75:
                    opx[x, y] = (0, 0, 0, 0)
                    continue
                alpha = int(max(0, min(255, (75 - ms) / 57.0 * 140)))
            elif d <= 3:
                # Edge foreground pixel: feather slightly if magenta contamination remains
                if ms > 10:
                    alpha = int(max(80, min(255, 255 - (ms - 10) * 3.2)))
                elif d == 1:
                    alpha = 235
                else:
                    alpha = 255
            else:
                alpha = 255

            # Despill only when near boundary (d <= 3) and BOTH R & B exceed G
            if d <= 3 and alpha > 0:
                excess = max(0, min(r, b) - g)
                if excess > 0:
                    r = max(0, int(r - excess * 0.92))
                    b = max(0, int(b - excess * 0.92))

            opx[x, y] = (r, g, b, alpha)

    # 4. Crop tightly around visible subject while keeping bottom flush
    bbox = out.getbbox()
    if bbox:
        left, top, right, bottom = bbox
        pad_x = 18
        pad_top = 18
        left = max(0, left - pad_x)
        top = max(0, top - pad_top)
        right = min(w, right + pad_x)
        bottom = min(h, bottom)
        out = out.crop((left, top, right, bottom))

    os.makedirs(os.path.dirname(dst_path), exist_ok=True)
    out.save(dst_path, "PNG")
    print(f"Processed {src_path} -> {dst_path} ({out.size[0]}x{out.size[1]})")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python process_novinaldi_3d.py <src> <dst>")
        sys.exit(1)
    process_magenta_cutout(sys.argv[1], sys.argv[2])
