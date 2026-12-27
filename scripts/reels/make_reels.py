#!/usr/bin/env python3
"""
CeremonyVerse reel generator.

Builds 1080x1920 (9:16) vertical video for Instagram Reels, TikTok and
YouTube Shorts from still photography plus motion-captioned text.

Design system follows the site brand (tailwind.config.ts):
  serif  -> Playfair Display   (headlines)
  sans   -> Inter              (supporting copy, CTA)
  colors -> #C5A059 brushed gold, #0A192F midnight navy, #FDFBF7 champagne

Usage:
    python3 scripts/reels/make_reels.py            # build all reels
    python3 scripts/reels/make_reels.py 01 03      # build specific ids
"""

import hashlib
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "public" / "reels"
BUILD = ROOT / ".reel-build"
FFMPEG = os.environ.get("FFMPEG_BIN", "/home/user/bin/ffmpeg")
FONT_DIR = Path(os.environ.get("REEL_FONT_DIR", "/home/user/.fonts"))

SERIF = FONT_DIR / "PlayfairDisplay_700Bold.ttf"
SERIF_SEMI = FONT_DIR / "PlayfairDisplay_600SemiBold.ttf"
SANS = FONT_DIR / "Inter_600SemiBold.ttf"
SANS_BOLD = FONT_DIR / "Inter_700Bold.ttf"
SANS_REG = FONT_DIR / "Inter_400Regular.ttf"

# Brand palette (0xRRGGBB for ffmpeg)
GOLD = "0xC5A059"
NAVY = "0x0A192F"
CHAMPAGNE = "0xFDFBF7"
INK = "0x111111"

W, H = 1080, 1920
FPS = 30

# Platform safe areas (fraction of frame height from each edge)
SAFE_TOP = 0.10
SAFE_BOTTOM = 0.18
SAFE_SIDE = 0.07


# Cache of text -> temp file. ffmpeg's drawtext `text=` option is parsed
# with a colon/comma-splitting rule that is not shell-like: it truncates at
# the first ':' even inside single quotes, and it cannot express an
# apostrophe at all. `textfile=` has none of those problems, so every
# string we draw goes through a temp file instead.
_TEXT_FILES: dict[str, Path] = {}
_TEXT_DIR: Path | None = None


def text_file(text: str) -> Path:
    """Write `text` to a stable temp file and return its path."""
    global _TEXT_DIR
    if _TEXT_DIR is None:
        _TEXT_DIR = BUILD / "text"
        _TEXT_DIR.mkdir(parents=True, exist_ok=True)
    if text not in _TEXT_FILES:
        digest = hashlib.sha1(text.encode("utf-8")).hexdigest()[:16]
        path = _TEXT_DIR / f"{digest}.txt"
        if not path.exists() or path.read_text(encoding="utf-8") != text:
            path.write_text(text, encoding="utf-8")
        _TEXT_FILES[text] = path
    return _TEXT_FILES[text]


def draw(text, font, size, color, x, y, *, enable=None, line_spacing=None,
         alpha=None, box=None, shadow=None):
    """Build one drawtext filter chain segment."""
    tf = text_file(text)
    parts = [f"fontfile={font}", f"textfile={tf}"]
    parts.append(f"fontsize={size}")
    parts.append(f"fontcolor={color}")
    parts.append(f"x={x}")
    parts.append(f"y={y}")
    if enable:
        # Not inside quotes, so "," would split the filter chain -> escape it.
        parts.append("enable=" + enable.replace(",", "\\,"))
    if line_spacing is not None:
        parts.append(f"line_spacing={line_spacing}")
    if alpha is not None:
        parts.append("alpha=" + alpha.replace(",", "\\,"))
    if box:
        parts.append("box=" + box)
    if shadow:
        parts.append(f"shadowcolor={shadow[0]}")
        parts.append(f"shadowx={shadow[1]}")
        parts.append(f"shadowy={shadow[2]}")
    return "drawtext=" + ":".join(parts)


def draw_lines(lines, font, size, color, *, enable=None, alpha=None,
               line_gap=None, shadow=None, center=True):
    """Render multiple lines as one filter chain of stacked drawtext calls.

    ffmpeg's drawtext does NOT honour \\n inside text=, so each line needs
    its own drawtext filter. Lines are centred horizontally and stacked
    vertically with a fixed gap.
    """
    gap = line_gap if line_gap is not None else int(size * 1.22)
    out = []
    for i, line in enumerate(lines):
        y = f"{i * gap}"
        if center:
            x = "(w-text_w)/2"
        else:
            x = "0"
        out.append(draw(
            line, font, size, color, x, y,
            enable=enable, alpha=alpha, shadow=shadow,
        ))
    return out


def fit_font(text, font_path, max_width_px, start_size, min_size=28):
    """Pick a font size that keeps `text` within max_width_px.

    Uses PIL with the same TTF so measurement matches rendering.
    """
    from PIL import ImageFont

    size = start_size
    while size > min_size:
        f = ImageFont.truetype(str(font_path), size)
        w = f.getbbox(text)[2] - f.getbbox(text)[0]
        if w <= max_width_px:
            return size
        size -= 2
    return min_size


def wrap(text, font_path, size, max_width_px):
    """Greedy word wrap using real glyph metrics."""
    from PIL import ImageFont

    f = ImageFont.truetype(str(font_path), size)
    words = text.split()
    lines, cur = [], ""
    for word in words:
        trial = f"{cur} {word}".strip()
        w = f.getbbox(trial)[2] - f.getbbox(trial)[0]
        if w <= max_width_px or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def build_kenburns(src, out, seconds, *, zoom_in=True, fps=FPS,
                   focus=None):
    """Render a still into a vertical clip with a slow Ken Burns move.

    Performance: ffmpeg's `zoompan` is pathologically slow on this 2-core
    box (2m40s for a 4s clip). Instead we pre-render the pan as a frame
    sequence with PIL (cheap: pure resize/crop per frame) and let ffmpeg
    encode that sequence directly. Same visual result, ~40x faster.

    `focus` is an optional (fx, fy) pair in 0..1 source-image
    coordinates. It moves the crop window's centre, which is what you need
    when a landscape photo has its subject off-centre -- without it, a
    9:16 crop of a wide shot lands on empty background.
    """
    from PIL import Image

    src = str(src)
    out = Path(out)
    frames_dir = out.parent / f"{out.stem}-frames"
    if frames_dir.exists():
        shutil.rmtree(frames_dir)
    frames_dir.mkdir(parents=True, exist_ok=True)

    base = Image.open(src).convert("RGB")
    # Cover the frame at the START zoom so we can crop inward/outward.
    cover = cover_crop_size(base)
    bw, bh = cover
    total = int(seconds * fps)

    start_zoom, end_zoom = (1.0, 1.10) if zoom_in else (1.10, 1.0)

    for i in range(total):
        t = i / max(1, total - 1)
        z = start_zoom + (end_zoom - start_zoom) * t
        # Crop window in source pixels
        cw = int(bw / z)
        ch = int(bh / z)
        if focus:
            fx, fy = focus
            cx = int(fx * base.size[0] - cw / 2)
            cy = int(fy * base.size[1] - ch / 2)
        else:
            cx = int((bw - cw) / 2)
            cy = int((bh - ch) / 2)
        # Clamp so we never sample outside the source image.
        cx = max(0, min(cx, base.size[0] - cw))
        cy = max(0, min(cy, base.size[1] - ch))
        frame = base.crop((cx, cy, cx + cw, cy + ch)).resize((W, H), Image.LANCZOS)
        frame.save(frames_dir / f"f{i:05d}.jpg", quality=88)

    cmd = [
        FFMPEG, "-y",
        "-framerate", str(fps),
        "-i", str(frames_dir / "f%05d.jpg"),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "22",
        "-pix_fmt", "yuv420p", "-r", str(fps),
        out,
    ]
    subprocess.run(cmd, check=True, capture_output=True)
    shutil.rmtree(frames_dir)


def cover_crop_size(img, target_ratio=None):
    """Return (w, h) of the largest sub-rect of img with the target ratio."""
    ratio = target_ratio if target_ratio else W / H
    w, h = img.size
    cur = w / h
    if cur > ratio:
        return int(h * ratio), h
    return w, int(w / ratio)


def build_scrim(out, *, top_y=0.22, mid=0.30, strength=0.88):
    """Render a transparent PNG scrim: transparent at top, dark at bottom.

    Keeps text legible over bright photography without washing out the image.

    Two zones:
      * a soft "veil" starting at `top_y` that keeps the mid band (where the
        rotating caption chips live) readable over bright photos -- a window,
        a white wall, a sky;
      * a deeper bottom gradient that anchors the headline / subhead / CTA
        stack and the watermark.
    """
    from PIL import Image

    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    px = img.load()
    start = int(H * top_y)
    deep = int(H * 0.60)
    span = H - start
    for y in range(start, H):
        t = (y - start) / span
        # ease-out so the scrim deepens quickly then settles
        a = int(255 * strength * (t ** 0.85))
        if y >= deep:
            # extra bite in the lower third where the stacked text sits
            k = (y - deep) / (H - deep)
            a = min(255, int(a + 255 * 0.22 * k))
        # the mid veil alone, so caption chips stay legible on bright frames
        veil = int(255 * mid * min(1.0, (y - start) / max(1, int(H * 0.22))))
        a = max(a, veil)
        for x in range(W):
            px[x, y] = (6, 10, 18, a)
    img.save(out)


def build_gradient(out, seconds, *, top=NAVY, bottom="0x000000", fps=FPS):
    """Render a vertical gradient background clip."""
    cmd = [
        FFMPEG, "-y",
        "-f", "lavfi",
        "-i", f"gradients=s={W}x{H}:c0={top}:c1={bottom}:x0=0:y0=0:x1=0:y1={H}:d={int(seconds*fps)}:r={fps}",
        "-c:v", "libx264", "-preset", "medium", "-crf", "20",
        "-pix_fmt", "yuv420p", "-r", str(fps),
        str(out),
    ]
    subprocess.run(cmd, check=True, capture_output=True)


def build_reel(spec, index):
    """Compose one reel: base visual -> gradient scrim -> animated captions -> CTA."""
    reel_id = spec["id"]
    slug = spec["slug"]
    duration = spec.get("duration", 12)
    headline = spec["headline"]
    sub = spec.get("subhead")
    cta = spec.get("cta")
    visual = ROOT / spec["image"]

    print(f"[{index}] {reel_id} — {slug} ({duration}s)")

    if not visual.exists():
        print(f"    ! missing source image: {visual}")
        return False
    for f in (SERIF, SERIF_SEMI, SANS, SANS_BOLD, SANS_REG):
        if not f.exists():
            print(f"    ! missing font: {f}")
            return False

    BUILD.mkdir(parents=True, exist_ok=True)
    base = BUILD / f"{reel_id}-base.mp4"
    out_dir = BUILD / reel_id
    out_dir.mkdir(parents=True, exist_ok=True)

    # 1. Base visual
    build_kenburns(
        visual, base, duration,
        zoom_in=spec.get("zoom_in", True),
        focus=spec.get("focus"),
    )

    # 2. Caption timing — each caption appears then fades
    caps = spec.get("captions", [])
    text_max_w = int(W * (1 - 2 * SAFE_SIDE))
    filters = []

    # Cinematic bottom scrim so text stays legible over any photo.
    # Built as a vertical gradient overlay (fast) rather than a per-pixel
    # geq expression, which is orders of magnitude slower.
    scrim = BUILD / f"{reel_id}-scrim.png"
    build_scrim(scrim)

    # --- Layout stack (bottom-up, so nothing overlaps) -------------------
    #   bottom  ->  CTA pill
    #             subhead
    #             headline
    #   middle  ->  rotating caption chips
    #   top     ->  (breathing room for the platform UI)
    #
    # The bottom of the stack is anchored to the platform safe area, so
    # nothing important hides behind Instagram/TikTok chrome.

    cta_size = fit_font(cta, SANS_BOLD, int(text_max_w * 0.78), 40, 24) if cta else 0
    cta_block = (cta_size + 74) if cta else 0

    hl_size = fit_font(headline, SERIF, text_max_w, 82, 44)
    hl_lines = wrap(headline, SERIF, hl_size, text_max_w)
    hl_gap = int(hl_size * 1.20)
    hl_h = (len(hl_lines) - 1) * hl_gap + hl_size

    sub_size = 0
    sub_lines = []
    sub_gap = 0
    sub_h = 0
    if sub:
        sub_size = fit_font(sub, SANS, text_max_w, 42, 26)
        sub_lines = wrap(sub, SANS, sub_size, text_max_w)
        sub_gap = int(sub_size * 1.38)
        sub_h = (len(sub_lines) - 1) * sub_gap + sub_size

    stack_bottom = int(H * (1 - SAFE_BOTTOM))

    # CTA pill sits at the very bottom of the stack
    cta_y = stack_bottom - cta_size - 34

    # Subhead sits above the CTA
    sub_y = cta_y - 34 - sub_h

    # Headline sits above the subhead
    hl_y = sub_y - 30 - hl_h

    # Headline (Playfair) — appears at 0.4s
    for i, line in enumerate(hl_lines):
        filters.append(draw(
            line, SERIF, hl_size, CHAMPAGNE,
            f"(w-text_w)/2", hl_y + i * hl_gap,
            enable="between(t,0.4,%.2f)" % (duration - 0.6),
            shadow=("black@0.55", 0, 3),
        ))

    # Subhead (Inter) — appears at 2.2s
    for i, line in enumerate(sub_lines):
        filters.append(draw(
            line, SANS, sub_size, GOLD,
            f"(w-text_w)/2", sub_y + i * sub_gap,
            enable="between(t,2.2,%.2f)" % (duration - 0.6),
            shadow=("black@0.5", 0, 2),
        ))

    # Rotating caption chips (one at a time) — the "one idea" beat
    for i, cap in enumerate(caps):
        start = spec.get("caption_start", 3.0) + i * spec.get("caption_gap", 2.0)
        end = start + spec.get("caption_dur", 1.9)
        if end > duration - 0.4:
            break
        cap_max_w = int(text_max_w * 0.92)
        cap_size = fit_font(cap, SANS_BOLD, cap_max_w, 46, 26)
        cap_lines = wrap(cap, SANS_BOLD, cap_size, cap_max_w)
        cap_gap = int(cap_size * 1.34)
        cap_h = (len(cap_lines) - 1) * cap_gap + cap_size
        # Centre the chip in the open band between the top safe area and
        # the headline stack.
        band_top = int(H * SAFE_TOP)
        band_bottom = hl_y - 40
        cap_y = band_top + max(0, (band_bottom - band_top - cap_h) // 2)

        fade = ("if(lt(t,%.2f), (t-%.2f)/0.25, if(lt(t,%.2f), 1, (%.2f-t)/0.25))"
                % (start, start, start, end))
        enable = "between(t,%.2f,%.2f)" % (start, end)

        # Gold rule above the chip
        filters.append(draw(
            "—", SERIF_SEMI, 40, GOLD,
            f"(w-text_w)/2", cap_y - 54,
            enable=enable, alpha=fade,
        ))
        for j, line in enumerate(cap_lines):
            filters.append(draw(
                line, SANS_BOLD, cap_size, CHAMPAGNE,
                f"(w-text_w)/2", cap_y + j * cap_gap,
                enable=enable, alpha=fade,
                shadow=("black@0.6", 0, 2),
            ))

    # CTA button — appears late, stays
    if cta:
        cta_t = duration - 3.2
        # Gold pill behind the text. drawbox draws a filled rect at an
        # absolute position -- far more predictable than a drawtext whose
        # "text" is a single space with a box border.
        from PIL import ImageFont as _IF
        _f = _IF.truetype(str(SANS_BOLD), cta_size)
        _tw = _f.getbbox(cta)[2] - _f.getbbox(cta)[0]
        _pill_w = _tw + 80
        _pill_h = cta_size + 40
        _pill_x = (W - _pill_w) // 2
        _pill_y = cta_y - 20
        filters.append(
            f"drawbox=x={_pill_x}:y={_pill_y}:w={_pill_w}:h={_pill_h}:"
            f"color={GOLD}@1.0:t=fill:"
            f"enable=between(t\\,{cta_t}\\,{duration})"
        )
        filters.append(draw(
            cta, SANS_BOLD, cta_size, NAVY,
            f"(w-text_w)/2", cta_y,
            enable="between(t,%.2f,%.2f)" % (cta_t, duration),
            alpha="if(lt(t,%.2f), (t-%.2f)/0.3, 1)" % (cta_t, cta_t),
        ))

    # Brand watermark — always on, bottom-left, subtle
    filters.append(draw(
        "CEREMONYVERSE", SANS_BOLD, 22, "0xFFFFFF@0.72",
        f"(w-text_w)/2", int(H * 0.955),
        alpha="0.75",
    ))

    # Assemble the graph only now — every caption filter has been appended.
    # [0]=base clip, [1]=scrim PNG, then the text chain -> [v]
    vf = (
        f"[1:v]scale={W}:{H}[scrim];"
        f"[0:v][scrim]overlay=0:0:format=auto[bg];"
        f"[bg]{','.join(filters)}[v]"
    )
    final = out_dir / "final.mp4"
    cmd = [
        FFMPEG, "-y", "-i", str(base), "-loop", "1", "-i", str(scrim),
        "-filter_complex", vf,
        "-map", "[v]",
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "21",
        "-pix_fmt", "yuv420p", "-r", str(FPS),
        "-t", str(duration),
        "-movflags", "+faststart",
        str(final),
    ]
    subprocess.run(cmd, check=True, capture_output=True)

    # 3. Publish mp4 + a poster frame for the feed thumbnail
    PUBLIC.mkdir(parents=True, exist_ok=True)
    mp4_out = PUBLIC / f"{slug}.mp4"
    shutil.copy(final, mp4_out)

    poster = PUBLIC / f"{slug}-cover.jpg"
    subprocess.run([
        FFMPEG, "-y", "-ss", str(min(3.0, duration - 0.5)), "-i", str(final),
        "-frames:v", "1", "-q:v", "3", str(poster),
    ], check=True, capture_output=True)

    size_mb = mp4_out.stat().st_size / 1_000_000
    print(f"    -> {mp4_out.relative_to(ROOT)} ({size_mb:.1f} MB)")
    print(f"    -> {poster.relative_to(ROOT)}")
    return True


def main():
    spec_path = Path(__file__).parent / "reels.json"
    specs = json.loads(spec_path.read_text())

    wanted = sys.argv[1:]
    if wanted:
        specs = [s for s in specs if s["id"] in wanted or s["slug"] in wanted]

    if not shutil.which(FFMPEG) and not Path(FFMPEG).exists():
        print(f"ffmpeg not found at {FFMPEG}")
        sys.exit(1)

    BUILD.mkdir(parents=True, exist_ok=True)
    ok = 0
    for i, spec in enumerate(specs, 1):
        try:
            if build_reel(spec, i):
                ok += 1
        except subprocess.CalledProcessError as e:
            print(f"    ! ffmpeg failed: {e.stderr.decode()[-400:] if e.stderr else e}")
    print(f"\nBuilt {ok}/{len(specs)} reels -> {PUBLIC.relative_to(ROOT)}/")


if __name__ == "__main__":
    main()
