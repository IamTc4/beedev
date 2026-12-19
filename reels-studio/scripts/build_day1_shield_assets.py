"""Generate silent audio track, SRT captions, cues.json, README.md, and 2x4 storyboard.png for Day 1: SHIELD."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageFont

FPS = 30
TOTAL_FRAMES = 810
TOTAL_SECONDS = 27.0

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
OUT_DIR = ROOT / "out"
PREVIEW_DIR = OUT_DIR / "preview_frames_day1"

SCENES: list[dict[str, Any]] = [
    {
        "scene": 1,
        "id": "s01_paste_alert",
        "startSec": 0.0,
        "endSec": 3.0,
        "startFrame": 0,
        "endFrame": 90,
        "label": None,
        "dramatization": True,
        "sfxCutMarker": "cut_01_alert_alarm",
        "caption": "Client ka PAN... free AI mein?!",
        "previewFile": "s01_f0.png",
        "previewFrame": 0,
    },
    {
        "scene": 2,
        "id": "s02_bee_shield",
        "startSec": 3.0,
        "endSec": 6.0,
        "startFrame": 90,
        "endFrame": 180,
        "label": None,
        "dramatization": True,
        "sfxCutMarker": "cut_02_buzz_zoom",
        "caption": "Ruko ruko ruko! Ye kya kar rahe ho?",
        "previewFile": "s02_f135.png",
        "previewFrame": 135,
    },
    {
        "scene": 3,
        "id": "s03_samsung_news",
        "startSec": 6.0,
        "endSec": 11.0,
        "startFrame": 180,
        "endFrame": 330,
        "label": None,
        "dramatization": False,
        "sfxCutMarker": "cut_03_whoosh_card",
        "caption": "Samsung ke employees ne bhi aise hi code AI mein paste kiya tha. Company ko ChatGPT ban karna pada.",
        "previewFile": "s03_f255.png",
        "previewFrame": 255,
    },
    {
        "scene": 4,
        "id": "s04_tip1_audit",
        "startSec": 11.0,
        "endSec": 14.0,
        "startFrame": 330,
        "endFrame": 420,
        "label": "TIP 1",
        "dramatization": False,
        "sfxCutMarker": "cut_04_pop_tip1",
        "caption": "Aaj ka Bee Tip. Ek: poochho, team kaun se AI tools use karti hai?",
        "previewFile": "s04_f375.png",
        "previewFrame": 375,
    },
    {
        "scene": 5,
        "id": "s05_tip2_rule",
        "startSec": 14.0,
        "endSec": 18.0,
        "startFrame": 420,
        "endFrame": 540,
        "label": "TIP 2",
        "dramatization": True,
        "sfxCutMarker": "cut_05_stick_tick",
        "caption": "Do: ek page ka rule. Client data free AI mein nahi.",
        "previewFile": "s05_f495.png",
        "previewFrame": 495,
    },
    {
        "scene": 6,
        "id": "s06_mehta_control",
        "startSec": 18.0,
        "endSec": 21.0,
        "startFrame": 540,
        "endFrame": 630,
        "label": None,
        "dramatization": True,
        "sfxCutMarker": "cut_06_chime_glow",
        "caption": "Kaam wahi speed se. Control aapke haath mein.",
        "previewFile": "s06_f585.png",
        "previewFrame": 585,
    },
    {
        "scene": 7,
        "id": "s07_day2_tease",
        "startSec": 21.0,
        "endSec": 24.0,
        "startFrame": 630,
        "endFrame": 720,
        "label": None,
        "dramatization": False,
        "sfxCutMarker": "cut_07_calendar_flip",
        "caption": "Kal Day 2: AI ka bhi login hota hai!",
        "previewFile": "s07_f680.png",
        "previewFrame": 680,
    },
    {
        "scene": 8,
        "id": "s08_cta_shield",
        "startSec": 24.0,
        "endSec": 27.0,
        "startFrame": 720,
        "endFrame": 810,
        "label": None,
        "dramatization": False,
        "sfxCutMarker": "cut_08_cta_pop",
        "caption": "Team ka free AI check chahiye? Comment karo SHIELD.",
        "previewFile": "s08_f765.png",
        "previewFrame": 765,
    },
]


def fmt_srt_time(seconds: float) -> str:
    ms_total = round(seconds * 1000)
    hrs, rem = divmod(ms_total, 3_600_000)
    mins, rem = divmod(rem, 60_000)
    secs, ms = divmod(rem, 1000)
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}"


def build_silent_audio() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    out_mp3 = AUDIO_DIR / "day1-shield-silent.mp3"
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-f",
            "lavfi",
            "-i",
            "anullsrc=r=44100:cl=stereo",
            "-t",
            str(TOTAL_SECONDS),
            "-c:a",
            "libmp3lame",
            "-b:a",
            "128k",
            str(out_mp3),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    print(f"Generated silent track: {out_mp3}")


def build_srt() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    blocks: list[str] = []
    for s in SCENES:
        blocks.append(
            f"{s['scene']}\n"
            f"{fmt_srt_time(s['startSec'])} --> {fmt_srt_time(s['endSec'])}\n"
            f"{s['caption']}\n"
        )
    srt_path = OUT_DIR / "day1_shield.srt"
    srt_path.write_text("\n".join(blocks), encoding="utf-8")
    print(f"Wrote captions: {srt_path}")


def build_cues_json() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    payload = {
        "title": "Day 1: SHIELD",
        "compositionId": "Day1Shield",
        "fps": FPS,
        "width": 1080,
        "height": 1920,
        "totalFrames": TOTAL_FRAMES,
        "durationSeconds": TOTAL_SECONDS,
        "audioTrack": "silent (ready for external voice + SFX mix)",
        "palette": {
            "obsidian": "#010A12",
            "midnight": "#02171F",
            "petrolDark": "#052630",
            "petrol": "#083844",
            "tealMid": "#006F7E",
            "tealSlate": "#2D626B",
            "teal": "#02ABB1",
            "tealAlt": "#00A9AF",
            "aqua": "#59C9C8",
            "bgLight": "#EFFAFA",
        },
        "scenes": [
            {
                "scene": s["scene"],
                "id": s["id"],
                "startSec": s["startSec"],
                "endSec": s["endSec"],
                "startFrame": s["startFrame"],
                "endFrame": s["endFrame"],
                "label": s["label"],
                "dramatization": s["dramatization"],
                "sfxCutMarker": s["sfxCutMarker"],
                "caption": s["caption"],
            }
            for s in SCENES
        ],
    }
    cues_path = OUT_DIR / "cues.json"
    cues_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote cues: {cues_path}")


def build_readme() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    readme_text = """# Day 1: SHIELD — Production & Re-Render Guide

9:16 vertical animated mascot reel (`1080x1920`, `30 fps`, `27.0s` / `810` frames, H.264 MP4 + silent AAC audio track).

## Outputs in This Folder

- `day1_shield.mp4` — rendered 9:16 reel with silent audio track
- `day1_shield.srt` — exact Hinglish captions for all 8 scenes
- `cues.json` — scene timestamps, frame boundaries, exact captions, and cut SFX markers
- `storyboard.png` — 2x4 contact sheet of all 8 scenes (Scene 1 captured at frame `0`)

## Single-Source Config

Edit all timings, captions, SFX markers, palette tokens, and `Dramatization` flags in:

- `src/data/day1-shield-config.ts` (mirrored into `scripts/build_day1_shield_assets.py`)

## Exact Re-Render Commands

Run inside `c:\\work\\2027bee\\reels-studio`:

```powershell
# 1. Regenerate silent MP3, SRT captions, cues.json, and README
npm run prep:day1

# 2. Typecheck
npx tsc --noEmit

# 3. Render 1080x1920 MP4 (27s, silent audio track)
npm run render:day1

# 4. Re-capture all 8 keyframe stills & build storyboard.png
foreach ($pair in @("0:s01_f0","135:s02_f135","255:s03_f255","375:s04_f375","495:s05_f495","585:s06_f585","680:s07_f680","765:s08_f765")) {
  $parts = $pair.Split(":");
  npx remotion still src/index.ts Day1Shield ("out/preview_frames_day1/" + $parts[1] + ".png") --frame=$($parts[0]) --browser-executable="C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
}
npm run storyboard:day1
```

## Direct Remotion CLI Render Command

```powershell
npx remotion render src/index.ts Day1Shield out/day1_shield.mp4 --codec=h264 --pixel-format=yuv420p --browser-executable="C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
```
"""
    readme_path = OUT_DIR / "README.md"
    readme_path.write_text(readme_text, encoding="utf-8")
    print(f"Wrote README: {readme_path}")


def load_font(size: int) -> ImageFont.ImageFont | ImageFont.FreeTypeFont:
    for candidate in [
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        r"C:\Windows\Fonts\calibrib.ttf",
    ]:
        p = Path(candidate)
        if p.exists():
            return ImageFont.truetype(str(p), size=size)
    return ImageFont.load_default()


def build_storyboard() -> None:
    cols, rows = 4, 2
    tile_w, tile_h = 480, 854
    header_h = 68
    pad = 28
    top_banner_h = 92

    sheet_w = pad + cols * (tile_w + pad)
    sheet_h = top_banner_h + rows * (tile_h + header_h + pad) + pad
    sheet = Image.new("RGB", (sheet_w, sheet_h), "#02171F")
    draw = ImageDraw.Draw(sheet)

    title_font = load_font(34)
    sub_font = load_font(20)
    card_font = load_font(21)
    small_font = load_font(16)

    draw.text((pad, 20), "DAY 1: SHIELD — STORYBOARD (8 SCENES · 27s · 1080x1920 @ 30fps)", fill="#EFFAFA", font=title_font)
    draw.text((pad, 60), "Palette sampled from bee.png (#02ABB1 / #052630 / #010A12) · Silent track + cues.json", fill="#59C9C8", font=sub_font)

    for idx, s in enumerate(SCENES):
        r = idx // cols
        c = idx % cols
        x = pad + c * (tile_w + pad)
        y = top_banner_h + r * (tile_h + header_h + pad)

        # Header card above thumbnail
        draw.rounded_rectangle([x, y, x + tile_w, y + header_h - 6], radius=12, fill="#083844", outline="#02ABB1", width=2)
        tag = " · DRAMATIZATION" if s["dramatization"] else ""
        draw.text((x + 14, y + 10), f"S{s['scene']} ({int(s['startSec']):02d}-{int(s['endSec']):02d}s){tag}", fill="#FFFFFF", font=card_font)
        draw.text((x + 14, y + 36), f"SFX: {s['sfxCutMarker']}", fill="#59C9C8", font=small_font)

        frame_path = PREVIEW_DIR / s["previewFile"]
        if not frame_path.exists():
            raise FileNotFoundError(f"Missing preview frame for storyboard: {frame_path}")
        thumb = Image.open(frame_path).convert("RGB").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
        sheet.paste(thumb, (x, y + header_h))
        draw.rectangle([x, y + header_h, x + tile_w, y + header_h + tile_h], outline="#02ABB1", width=2)

    sb_path = OUT_DIR / "storyboard.png"
    sheet.save(sb_path, format="PNG")
    print(f"Wrote storyboard: {sb_path} ({sheet_w}x{sheet_h})")


def main() -> None:
    if "--storyboard" in sys.argv:
        build_storyboard()
        return
    build_silent_audio()
    build_srt()
    build_cues_json()
    build_readme()


if __name__ == "__main__":
    main()
