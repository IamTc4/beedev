"""Generate single-take ElevenLabs Hinglish voiceover with character-level sync, BGM, SFX, and Remotion timeline JSON."""

from __future__ import annotations

import base64
import json
import math
import os
import subprocess
import wave
from pathlib import Path
from typing import Any

import numpy as np
import requests
from dotenv import load_dotenv
from scipy import signal

FPS = 30
SAMPLE_RATE = 44100

ROOT = Path(__file__).resolve().parent.parent
TEMP_DIR = ROOT / "temp_audio"
AUDIO_DIR = ROOT / "public" / "audio"
TIMELINE_PATH = ROOT / "src" / "data" / "r01-timeline.json"


def w(text: str, serif: bool = False) -> dict[str, Any]:
    return {"text": text, "serif": serif}


SCENES: list[dict[str, Any]] = [
    {
        "id": "s01_hook",
        "tts": "क्लाइंट ने पूछा — रात eleven forty-two PM पे WhatsApp leads के लिए, 24 by 7 sales team का bill कितना आएगा?",
        "lines": [
            {"share": 0.30, "words": [w("Client"), w("ne"), w("pucha:")]},
            {
                "share": 0.70,
                "words": [
                    w("raat"),
                    w("11:42 PM", True),
                    w("ke"),
                    w("WhatsApp leads"),
                    w("ka"),
                    w("bill", True),
                    w("kitna"),
                    w("aayega?"),
                ],
            },
        ],
        "sfx": [
            {"frac": 0.08, "kind": "pop"},
            {"frac": 0.45, "kind": "pop"},
            {"frac": 0.72, "kind": "stamp_heavy"},
        ],
    },
    {
        "id": "s02_zero",
        "tts": "हमने कहा — extra staff, zero rupees!",
        "lines": [
            {"share": 1.0, "words": [w("Humne"), w("kaha:"), w("extra staff"), w("₹0.", True)]}
        ],
        "sfx": [
            {"frac": 0.05, "kind": "tick_down"},
            {"frac": 0.55, "kind": "stamp_good"},
        ],
    },
    {
        "id": "s03_scale",
        "tts": "दस हज़ार leads तक — सिर्फ़ one forty milliseconds में reply.",
        "lines": [
            {
                "share": 1.0,
                "words": [
                    w("10,000", True),
                    w("leads tak —"),
                    w("sirf"),
                    w("140 ms", True),
                    w("mein reply."),
                ],
            }
        ],
        "sfx": [
            {"frac": 0.08, "kind": "sparkle"},
            {"frac": 0.65, "kind": "chime_soft"},
        ],
    },
    {
        "id": "s04_proof",
        "tts": "DeveloperBee ने अभी एक CRM AI agent ऐसे ही लाइव किया.",
        "lines": [
            {
                "share": 1.0,
                "words": [
                    w("DeveloperBee", True),
                    w("ne abhi ek"),
                    w("CRM AI agent"),
                    w("aise hi"),
                    w("live", True),
                    w("kiya."),
                ],
            }
        ],
        "sfx": [{"frac": 0.04, "kind": "whoosh"}, {"frac": 0.55, "kind": "pop"}],
    },
    {
        "id": "s05_receipt",
        "tts": "Stack नोट कर लो!",
        "lines": [
            {"share": 1.0, "words": [w("Stack", True), w("note"), w("kar"), w("lo.")]}
        ],
        "sfx": [{"frac": 0.05, "kind": "paper"}, {"frac": 0.45, "kind": "pop"}],
    },
    {
        "id": "s06_trigger",
        "tts": "Lead capture के लिए WhatsApp Cloud API — 24 by 7 instant trigger.",
        "lines": [
            {
                "share": 1.0,
                "words": [
                    w("Lead capture:"),
                    w("WhatsApp Cloud API,", True),
                    w("24/7 instant trigger."),
                ],
            }
        ],
        "sfx": [{"frac": 0.04, "kind": "whoosh"}, {"frac": 0.42, "kind": "pop"}],
    },
    {
        "id": "s07_mcp",
        "tts": "Inventory और pricing: Scoped CRM MCP — zero wrong quotes.",
        "lines": [
            {
                "share": 1.0,
                "words": [
                    w("Inventory & pricing:"),
                    w("Scoped CRM MCP,", True),
                    w("zero wrong quotes."),
                ],
            }
        ],
        "sfx": [
            {"frac": 0.04, "kind": "whoosh"},
            {"frac": 0.55, "kind": "chime_soft"},
        ],
    },
    {
        "id": "s08_shield",
        "tts": "Security के लिए DPDP Shield और Human approval gate.",
        "lines": [
            {
                "share": 1.0,
                "words": [
                    w("Security:"),
                    w("DPDP PII Shield", True),
                    w("+ Human approval gate."),
                ],
            }
        ],
        "sfx": [{"frac": 0.04, "kind": "whoosh"}, {"frac": 0.55, "kind": "pop"}],
    },
    {
        "id": "s09_booking",
        "tts": "और site visit auto-book — Cal.com पे slot confirm, और closer को instant alert.",
        "lines": [
            {
                "share": 1.0,
                "words": [
                    w("Site visit:"),
                    w("Cal.com", True),
                    w("auto-books slot"),
                    w("+ closer alert."),
                ],
            }
        ],
        "sfx": [
            {"frac": 0.04, "kind": "whoosh"},
            {"frac": 0.60, "kind": "chime_soft"},
        ],
    },
    {
        "id": "s10_roi",
        "tts": "मतलब 62,000 रुपये का manual burn ख़त्म — सिर्फ़ 7 हफ़्तों में पूरा ROI payback.",
        "lines": [
            {
                "share": 1.0,
                "words": [
                    w("₹62,000", True),
                    w("burn khatam —"),
                    w("7 hafton mein", True),
                    w("poora ROI payback."),
                ],
            }
        ],
        "sfx": [
            {"frac": 0.05, "kind": "paper"},
            {"frac": 0.45, "kind": "sparkle"},
        ],
    },
    {
        "id": "s11_cta",
        "tts": "पूरा WhatsApp AI agent blueprint चाहिए? Comment करो — LEAD!",
        "lines": [
            {
                "share": 0.58,
                "words": [w("Poora"), w("AI Agent"), w("blueprint", True), w("chahiye?")],
            },
            {
                "share": 0.42,
                "words": [w("Comment"), w("karo"), w("LEAD.", True)],
            },
        ],
        "sfx": [{"frac": 0.05, "kind": "whoosh"}],
    },
]


def run_cmd(args: list[str]) -> str:
    proc = subprocess.run(args, capture_output=True, text=True, check=True)
    return proc.stdout.strip()


def allocate_word_cues(
    lines: list[dict[str, Any]],
    speech_start_frame: int,
    speech_end_frame: int,
) -> list[dict[str, Any]]:
    speech_frames = max(len(lines) * 3, speech_end_frame - speech_start_frame)
    result_lines: list[dict[str, Any]] = []

    cursor = speech_start_frame
    for idx, line in enumerate(lines):
        if idx == len(lines) - 1:
            line_end = speech_start_frame + speech_frames
        else:
            line_end = cursor + max(3, round(speech_frames * line["share"]))
        line_span = max(len(line["words"]), line_end - cursor)

        words = line["words"]
        weights = [max(2.0, len(item["text"]) + (1.5 if item["serif"] else 0.0)) for item in words]
        total_w = sum(weights)

        word_cues = []
        w_cursor = cursor
        for w_idx, item in enumerate(words):
            if w_idx == len(words) - 1:
                w_end = line_end
            else:
                w_frames = max(2, round(line_span * (weights[w_idx] / total_w)))
                w_end = min(line_end - (len(words) - 1 - w_idx), w_cursor + w_frames)
            word_cues.append(
                {
                    "text": item["text"],
                    "serif": item["serif"],
                    "startFrame": int(w_cursor),
                    "endFrame": int(max(w_cursor + 1, w_end)),
                }
            )
            w_cursor = w_end

        result_lines.append(
            {
                "startFrame": int(cursor),
                "endFrame": int(line_end),
                "words": word_cues,
            }
        )
        cursor = line_end

    return result_lines


def write_wav_stereo(path: Path, stereo: np.ndarray) -> None:
    clipped = np.clip(stereo, -0.98, 0.98)
    pcm = (clipped * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm.tobytes())


def encode_mp3(in_path: Path, mp3_path: Path, af: str | None = None, duration_s: float | None = None) -> None:
    cmd = ["ffmpeg", "-y", "-i", str(in_path)]
    if af:
        cmd.extend(["-af", af])
    if duration_s is not None:
        cmd.extend(["-t", f"{duration_s:.4f}"])
    cmd.extend(["-codec:a", "libmp3lame", "-b:a", "192k", "-ar", str(SAMPLE_RATE), "-ac", "2", str(mp3_path)])
    run_cmd(cmd)


def generate_bgm(total_s: float, out_mp3: Path) -> None:
    n_samples = int(math.ceil(total_s * SAMPLE_RATE))
    left = np.zeros(n_samples, dtype=np.float64)
    right = np.zeros(n_samples, dtype=np.float64)

    bpm = 114.0
    step_s = 60.0 / bpm / 2.0
    chords = [
        [60, 64, 67, 71, 76, 71, 67, 64],
        [57, 60, 64, 67, 72, 67, 64, 60],
        [53, 57, 60, 64, 69, 64, 60, 57],
        [55, 59, 62, 67, 71, 67, 62, 59],
    ]
    bass_notes = [48, 45, 41, 43]

    step_idx = 0
    while True:
        onset_s = step_idx * step_s
        if onset_s >= total_s:
            break
        start = int(onset_s * SAMPLE_RATE)
        bar_idx = (step_idx // 8) % len(chords)
        in_bar = step_idx % 8
        midi = chords[bar_idx][in_bar]
        freq = 440.0 * (2.0 ** ((midi - 69) / 12.0))

        dur = min(int(0.40 * SAMPLE_RATE), n_samples - start)
        if dur > 0:
            lt = np.arange(dur, dtype=np.float64) / SAMPLE_RATE
            env = (1.0 - np.exp(-lt / 0.004)) * np.exp(-lt / 0.11)
            tone = (
                0.78 * np.sin(2 * math.pi * freq * lt)
                + 0.18 * np.sin(2 * math.pi * (freq * 2.0) * lt) * np.exp(-lt / 0.04)
                + 0.05 * np.sin(2 * math.pi * (freq * 4.0) * lt) * np.exp(-lt / 0.02)
            ) * env * 0.22
            pan = 0.44 if (in_bar % 2 == 0) else 0.56
            left[start : start + dur] += tone * math.cos(pan * math.pi / 2)
            right[start : start + dur] += tone * math.sin(pan * math.pi / 2)

        if in_bar in (0, 4):
            b_midi = bass_notes[bar_idx]
            b_freq = 440.0 * (2.0 ** ((b_midi - 69) / 12.0))
            b_dur = min(int(0.95 * SAMPLE_RATE), n_samples - start)
            if b_dur > 0:
                bt = np.arange(b_dur, dtype=np.float64) / SAMPLE_RATE
                b_env = (1.0 - np.exp(-bt / 0.015)) * np.exp(-bt / 0.45)
                b_sig = np.sin(2 * math.pi * b_freq * bt) * b_env * 0.16
                left[start : start + b_dur] += b_sig
                right[start : start + b_dur] += b_sig

        if in_bar in (2, 6):
            k_dur = min(int(0.045 * SAMPLE_RATE), n_samples - start)
            if k_dur > 0:
                kt = np.arange(k_dur, dtype=np.float64) / SAMPLE_RATE
                rng = np.random.default_rng(step_idx + 100)
                noise = rng.standard_normal(k_dur)
                sos = signal.butter(2, [2800, 7500], btype="bandpass", fs=SAMPLE_RATE, output="sos")
                filtered = signal.sosfilt(sos, noise)
                k_env = np.exp(-kt / 0.012)
                click = filtered * k_env * 0.09
                left[start : start + k_dur] += click
                right[start : start + k_dur] += click

        step_idx += 1

    fade_in_n = min(n_samples, int(0.35 * SAMPLE_RATE))
    fade_out_n = min(n_samples, int(1.30 * SAMPLE_RATE))
    left[:fade_in_n] *= np.linspace(0.0, 1.0, fade_in_n)
    right[:fade_in_n] *= np.linspace(0.0, 1.0, fade_in_n)
    left[-fade_out_n:] *= np.linspace(1.0, 0.0, fade_out_n)
    right[-fade_out_n:] *= np.linspace(1.0, 0.0, fade_out_n)

    wav_tmp = TEMP_DIR / "bgm_raw.wav"
    write_wav_stereo(wav_tmp, np.column_stack([left, right]))
    encode_mp3(wav_tmp, out_mp3)


def make_sfx_waveform(kind: str, seed: int) -> np.ndarray:
    rng = np.random.default_rng(seed)
    if kind == "pop":
        n = int(0.11 * SAMPLE_RATE)
        t = np.arange(n) / SAMPLE_RATE
        f = np.linspace(460.0, 920.0, n)
        phase = 2 * math.pi * np.cumsum(f) / SAMPLE_RATE
        return np.sin(phase) * np.exp(-t / 0.025) * 0.35
    if kind == "stamp_heavy":
        n = int(0.24 * SAMPLE_RATE)
        t = np.arange(n) / SAMPLE_RATE
        f = np.linspace(165.0, 52.0, n)
        phase = 2 * math.pi * np.cumsum(f) / SAMPLE_RATE
        thump = np.sin(phase) * np.exp(-t / 0.065) * 0.55
        click = rng.standard_normal(n) * np.exp(-t / 0.012) * 0.14
        return thump + click
    if kind == "stamp_good":
        n = int(0.28 * SAMPLE_RATE)
        t = np.arange(n) / SAMPLE_RATE
        thump = np.sin(2 * math.pi * np.cumsum(np.linspace(190.0, 68.0, n)) / SAMPLE_RATE) * np.exp(-t / 0.055) * 0.42
        ding = (np.sin(2 * math.pi * 880 * t) + 0.5 * np.sin(2 * math.pi * 1320 * t)) * np.exp(-t / 0.09) * 0.20
        return thump + ding
    if kind == "tick_down":
        n = int(0.32 * SAMPLE_RATE)
        out = np.zeros(n)
        for i in range(6):
            idx = int(i * 0.045 * SAMPLE_RATE)
            sub_n = min(int(0.03 * SAMPLE_RATE), n - idx)
            st = np.arange(sub_n) / SAMPLE_RATE
            freq = 950 - i * 85
            out[idx : idx + sub_n] += np.sin(2 * math.pi * freq * st) * np.exp(-st / 0.009) * 0.18
        return out
    if kind == "sparkle":
        n = int(0.45 * SAMPLE_RATE)
        out = np.zeros(n)
        freqs = [784.0, 987.77, 1174.66, 1567.98]
        for i, freq in enumerate(freqs):
            idx = int(i * 0.075 * SAMPLE_RATE)
            sub_n = min(int(0.18 * SAMPLE_RATE), n - idx)
            st = np.arange(sub_n) / SAMPLE_RATE
            out[idx : idx + sub_n] += np.sin(2 * math.pi * freq * st) * np.exp(-st / 0.055) * 0.22
        return out
    if kind == "whoosh":
        n = int(0.22 * SAMPLE_RATE)
        t = np.arange(n) / SAMPLE_RATE
        noise = rng.standard_normal(n)
        sos = signal.butter(2, [500, 2600], btype="bandpass", fs=SAMPLE_RATE, output="sos")
        filt = signal.sosfilt(sos, noise)
        env = np.sin(math.pi * (t / 0.22)) ** 1.4
        return filt * env * 0.25
    if kind == "paper":
        n = int(0.26 * SAMPLE_RATE)
        t = np.arange(n) / SAMPLE_RATE
        noise = rng.standard_normal(n)
        sos = signal.butter(2, [1800, 6200], btype="bandpass", fs=SAMPLE_RATE, output="sos")
        filt = signal.sosfilt(sos, noise)
        env = np.sin(math.pi * (t / 0.26)) * np.exp(-t / 0.14)
        return filt * env * 0.28
    if kind == "key":
        n = int(0.05 * SAMPLE_RATE)
        t = np.arange(n) / SAMPLE_RATE
        click = (np.sin(2 * math.pi * 1650 * t) * 0.35 + rng.standard_normal(n) * 0.25) * np.exp(-t / 0.008)
        return click * 0.35
    if kind == "chime_soft":
        n = int(0.36 * SAMPLE_RATE)
        t = np.arange(n) / SAMPLE_RATE
        return (
            np.sin(2 * math.pi * 1046.5 * t) * 0.20 + np.sin(2 * math.pi * 1318.5 * t) * 0.16
        ) * np.exp(-t / 0.11)
    if kind == "outro_chime":
        n = int(0.90 * SAMPLE_RATE)
        out = np.zeros(n)
        for i, freq in enumerate([523.25, 659.25, 783.99, 1046.5]):
            idx = int(i * 0.08 * SAMPLE_RATE)
            sub_n = n - idx
            st = np.arange(sub_n) / SAMPLE_RATE
            out[idx:] += (
                np.sin(2 * math.pi * freq * st) + 0.25 * np.sin(2 * math.pi * freq * 2 * st)
            ) * np.exp(-st / 0.26) * 0.18
        return out
    return np.zeros(10)


def generate_sfx_track(total_s: float, events: list[tuple[float, str]], out_mp3: Path) -> None:
    n_samples = int(math.ceil(total_s * SAMPLE_RATE))
    stereo = np.zeros((n_samples, 2), dtype=np.float64)
    for idx, (t_s, kind) in enumerate(events):
        wf = make_sfx_waveform(kind, seed=500 + idx)
        start = max(0, int(t_s * SAMPLE_RATE))
        if start >= n_samples:
            continue
        end = min(n_samples, start + len(wf))
        seg = wf[: end - start]
        stereo[start:end, 0] += seg
        stereo[start:end, 1] += seg
    wav_tmp = TEMP_DIR / "sfx_raw.wav"
    write_wav_stereo(wav_tmp, stereo)
    encode_mp3(wav_tmp, out_mp3)


def main() -> None:
    load_dotenv(ROOT / ".env")
    api_key = os.getenv("ELEVENLABS_API_KEY", "").strip()
    voice_id = os.getenv("ELEVENLABS_VOICE_ID", "TX3LPaxmHKxFdv7VOQHJ").strip()
    model_id = os.getenv("ELEVENLABS_MODEL_ID", "eleven_multilingual_v2").strip()
    if not api_key:
        raise RuntimeError("Missing ELEVENLABS_API_KEY in reels-studio/.env")

    TEMP_DIR.mkdir(parents=True, exist_ok=True)
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    TIMELINE_PATH.parent.mkdir(parents=True, exist_ok=True)

    # Build single continuous script and track exact character spans per scene
    full_parts: list[str] = []
    spans: list[tuple[int, int]] = []
    char_cursor = 0
    for idx, scene in enumerate(SCENES):
        if idx > 0:
            full_parts.append(" ")
            char_cursor += 1
        text = scene["tts"]
        start_c = char_cursor
        end_c = start_c + len(text)
        full_parts.append(text)
        spans.append((start_c, end_c))
        char_cursor = end_c

    full_text = "".join(full_parts)
    print(f"Calling ElevenLabs ({voice_id}, {model_id}) with {len(full_text)} characters...")

    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps?output_format=mp3_44100_128"
    resp = requests.post(
        url,
        headers={"xi-api-key": api_key, "Content-Type": "application/json"},
        json={
            "text": full_text,
            "model_id": model_id,
            "voice_settings": {
                "stability": 0.42,
                "similarity_boost": 0.80,
                "style": 0.35,
                "use_speaker_boost": True,
                "speed": 1.12,
            },
        },
        timeout=90,
    )
    if not resp.ok:
        raise RuntimeError(f"ElevenLabs error {resp.status_code}: {resp.text[:500]}")

    payload = resp.json()
    alignment = payload.get("alignment") or {}
    char_starts: list[float] = alignment.get("character_start_times_seconds") or []
    char_ends: list[float] = alignment.get("character_end_times_seconds") or []
    if len(char_starts) < len(full_text) or len(char_ends) < len(full_text):
        raise RuntimeError(
            f"Incomplete alignment payload: got {len(char_starts)} starts for {len(full_text)} chars"
        )

    raw_mp3 = TEMP_DIR / "eleven_raw.mp3"
    raw_mp3.write_bytes(base64.b64decode(payload["audio_base64"]))

    # Compute exact frame boundaries per scene
    scene_start_frames: list[int] = [0]
    for i in range(1, len(SCENES)):
        c_start = spans[i][0]
        t_s = float(char_starts[c_start])
        f = max(scene_start_frames[-1] + 15, round(t_s * FPS))
        scene_start_frames.append(f)

    last_speech_end_s = float(char_ends[spans[-1][1] - 1])
    total_frames = max(scene_start_frames[-1] + 75, round((last_speech_end_s + 1.65) * FPS))
    total_s = total_frames / FPS

    timeline_scenes: list[dict[str, Any]] = []
    sfx_events: list[tuple[float, str]] = []

    for i, scene in enumerate(SCENES):
        start_f = scene_start_frames[i]
        end_f = scene_start_frames[i + 1] if i + 1 < len(SCENES) else total_frames
        dur_f = end_f - start_f

        speech_start_f = max(start_f, round(float(char_starts[spans[i][0]]) * FPS))
        speech_end_f = min(end_f, max(speech_start_f + 6, round(float(char_ends[spans[i][1] - 1]) * FPS)))

        cued_lines = allocate_word_cues(
            scene["lines"],
            speech_start_frame=speech_start_f,
            speech_end_frame=speech_end_f,
        )

        scene_dur_s = dur_f / FPS
        scene_start_s = start_f / FPS
        for ev in scene.get("sfx", []):
            sfx_events.append((scene_start_s + ev["frac"] * scene_dur_s, ev["kind"]))

        # Align s11_cta typing clicks and outro chime with ScenesPart2.tsx outroStart
        if scene["id"] == "s11_cta":
            outro_frame = start_f + max(60, dur_f - 42)
            type_start_frame = start_f + max(22, (outro_frame - start_f) - 36)
            for k_idx in range(4):
                sfx_events.append(((type_start_frame + k_idx * 5) / FPS, "key"))
            sfx_events.append((outro_frame / FPS, "outro_chime"))

        timeline_scenes.append(
            {
                "id": scene["id"],
                "startFrame": start_f,
                "durationInFrames": dur_f,
                "speechFrames": speech_end_f - start_f,
                "lines": cued_lines,
            }
        )

    # Light broadcast mastering + pad end with silence to exact total_s
    vo_mp3 = AUDIO_DIR / "r01-vo.mp3"
    encode_mp3(
        raw_mp3,
        vo_mp3,
        af=(
            "highpass=f=70,"
            "acompressor=threshold=-20dB:ratio=2.2:attack=10:release=120:makeup=1.5,"
            "loudnorm=I=-14:TP=-1.5:LRA=8,"
            "apad=pad_dur=3.0"
        ),
        duration_s=total_s,
    )

    bgm_mp3 = AUDIO_DIR / "bgm.mp3"
    sfx_mp3 = AUDIO_DIR / "sfx.mp3"
    generate_bgm(total_s, bgm_mp3)
    generate_sfx_track(total_s, sfx_events, sfx_mp3)

    timeline = {
        "fps": FPS,
        "totalFrames": total_frames,
        "durationSeconds": round(total_s, 3),
        "scenes": timeline_scenes,
    }
    TIMELINE_PATH.write_text(json.dumps(timeline, indent=2, ensure_ascii=False), encoding="utf-8")

    # Query remaining subscription credits
    sub_resp = requests.get(
        "https://api.elevenlabs.io/v1/user/subscription",
        headers={"xi-api-key": api_key},
        timeout=15,
    )
    if sub_resp.ok:
        sub = sub_resp.json()
        used = sub.get("character_count", 0)
        limit = sub.get("character_limit", 10000)
        print(f"ElevenLabs credits: {used} / {limit} used ({limit - used} remaining)")

    print(f"Done! Total frames: {total_frames} ({total_s:.2f}s)")


if __name__ == "__main__":
    main()
