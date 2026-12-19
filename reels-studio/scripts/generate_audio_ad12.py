"""Generate expressive per-scene ElevenLabs voiceover for Ad 12 (Deepfake Director ₹10.70 Cr Verification) with BGM, SFX, and timeline JSON."""

from __future__ import annotations

import json
import math
import os
import subprocess
import sys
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
TEMP_DIR = ROOT / "temp_audio_ad12"
AUDIO_DIR = ROOT / "public" / "audio"
TIMELINE_PATH = ROOT / "src" / "data" / "ad12-timeline.json"


def w(text: str, serif: bool = False) -> dict[str, Any]:
    return {"text": text, "serif": serif}


SCENES: list[dict[str, Any]] = [
    {
        "id": "s01_hook",
        "mood": "shock",
        "tts": "Reports के मुताबिक Sky Gold की एक subsidiary ने दस पॉइंट सात करोड़ रुपये गवाए, जब deepfake से एक director की नकल की गई!",
        "voice_settings": {"stability": 0.36, "similarity_boost": 0.78, "style": 0.56, "use_speaker_boost": True, "speed": 1.13},
        "pre_pad_ms": 30,
        "post_pad_ms": 55,
        "lines": [
            {"share": 0.56, "words": [w("Reports ke mutabik: Sky Gold subsidiary"), w("₹10.70 Crore lost!", True)]},
            {"share": 0.44, "words": [w("Wajah:"), w("Director deepfake!", True)]},
        ],
        "sfx": [{"frac": 0.10, "kind": "key"}, {"frac": 0.48, "kind": "stamp_heavy"}],
    },
    {
        "id": "s02_problem",
        "mood": "shock",
        "tts": "आवाज़ और चेहरा बिल्कुल असली लगता है। इसलिए सिर्फ video या voice पर भरोसा काफी नहीं!",
        "voice_settings": {"stability": 0.38, "similarity_boost": 0.78, "style": 0.54, "use_speaker_boost": True, "speed": 1.12},
        "pre_pad_ms": 30,
        "post_pad_ms": 55,
        "lines": [
            {"share": 0.46, "words": [w("Awaaz aur chehra"), w("asli lagta hai,", True)]},
            {"share": 0.54, "words": [w("sirf video ya voice"), w("kaafi nahi!", True)]},
        ],
        "sfx": [{"frac": 0.08, "kind": "whoosh"}, {"frac": 0.56, "kind": "pop"}],
    },
    {
        "id": "s03_fix1",
        "mood": "smart",
        "tts": "Update one: पैसा या bank detail बदलने से पहले, पहले से registered number पर callback!",
        "voice_settings": {"stability": 0.38, "similarity_boost": 0.78, "style": 0.52, "use_speaker_boost": True, "speed": 1.13},
        "pre_pad_ms": 30,
        "post_pad_ms": 50,
        "lines": [
            {"share": 1.0, "words": [w("Bank detail change se pehle,"), w("registered number par callback!", True)]},
        ],
        "sfx": [{"frac": 0.06, "kind": "whoosh"}, {"frac": 0.58, "kind": "chime_soft"}],
    },
    {
        "id": "s04_fix2",
        "mood": "excited",
        "tts": "और approval हमेशा अलग channel से!",
        "voice_settings": {"stability": 0.40, "similarity_boost": 0.78, "style": 0.50, "use_speaker_boost": True, "speed": 1.12},
        "pre_pad_ms": 30,
        "post_pad_ms": 50,
        "lines": [
            {"share": 1.0, "words": [w("Approval hamesha"), w("alag channel se!", True)]},
        ],
        "sfx": [{"frac": 0.08, "kind": "sparkle"}],
    },
    {
        "id": "s05_fix3",
        "mood": "proud",
        "tts": "साथ ही हर callback और approval का पक्का record!",
        "voice_settings": {"stability": 0.42, "similarity_boost": 0.78, "style": 0.48, "use_speaker_boost": True, "speed": 1.12},
        "pre_pad_ms": 30,
        "post_pad_ms": 55,
        "lines": [
            {"share": 1.0, "words": [w("Callback aur approval ka"), w("pakka record!", True)]},
        ],
        "sfx": [{"frac": 0.06, "kind": "whoosh"}, {"frac": 0.55, "kind": "pop"}],
    },
    {
        "id": "s06_payoff",
        "mood": "proud",
        "tts": "चेहरा असली लगे, तब भी verify करो!",
        "voice_settings": {"stability": 0.36, "similarity_boost": 0.80, "style": 0.58, "use_speaker_boost": True, "speed": 1.12},
        "pre_pad_ms": 30,
        "post_pad_ms": 60,
        "lines": [
            {"share": 1.0, "words": [w("Chehra asli lage,"), w("tab bhi verify karo!", True)]},
        ],
        "sfx": [{"frac": 0.10, "kind": "stamp_good"}, {"frac": 0.58, "kind": "sparkle"}],
    },
    {
        "id": "s07_cta",
        "mood": "cta",
        "tts": "अपना verification flow देखना है? Comment करो VERIFY!",
        "voice_settings": {"stability": 0.36, "similarity_boost": 0.80, "style": 0.58, "use_speaker_boost": True, "speed": 1.14},
        "pre_pad_ms": 30,
        "post_pad_ms": 1450,
        "lines": [
            {"share": 0.56, "words": [w("Verification flow"), w("dekhna hai?", True)]},
            {"share": 0.44, "words": [w("Comment karo"), w("VERIFY!", True)]},
        ],
        "sfx": [{"frac": 0.05, "kind": "whoosh"}],
    },
]


def run_cmd(args: list[str]) -> str:
    proc = subprocess.run(args, capture_output=True, text=True, check=True)
    return proc.stdout.strip()


def probe_duration_s(path: Path) -> float:
    out = run_cmd(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ]
    )
    return float(out)


def synth_eleven_scene(
    api_key: str,
    voice_id: str,
    model_id: str,
    text: str,
    voice_settings: dict[str, Any],
    prev_text: str | None,
    next_text: str | None,
    raw_mp3: Path,
) -> None:
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}?output_format=mp3_44100_128"
    body: dict[str, Any] = {
        "text": text,
        "model_id": model_id,
        "voice_settings": voice_settings,
    }
    if prev_text:
        body["previous_text"] = prev_text
    if next_text:
        body["next_text"] = next_text

    resp = requests.post(
        url,
        headers={"xi-api-key": api_key, "Content-Type": "application/json", "Accept": "audio/mpeg"},
        json=body,
        timeout=60,
    )
    if not resp.ok:
        raise RuntimeError(f"ElevenLabs error {resp.status_code}: {resp.text[:400]}")
    raw_mp3.write_bytes(resp.content)


def compress_internal_pauses(
    in_wav: Path,
    out_wav: Path,
    threshold_db: float = -35.0,
    min_detect_ms: int = 145,
    target_pause_ms: int = 110,
    fade_ms: int = 15,
) -> None:
    """Shorten long mid-sentence silences while preserving smooth crossfades."""
    with wave.open(str(in_wav), "rb") as wf:
        channels = wf.getnchannels()
        sr = wf.getframerate()
        raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float64) / 32767.0
    audio = raw.reshape(-1, channels)
    total_samples = len(audio)
    hop = max(1, int(sr * 0.010))
    n_blocks = total_samples // hop
    if n_blocks < 10:
        write_wav_stereo(out_wav, audio)
        return

    amp_thresh = 10.0 ** (threshold_db / 20.0)
    blocks = audio[: n_blocks * hop].reshape(n_blocks, hop, channels)
    block_rms = np.sqrt(np.mean(blocks ** 2, axis=(1, 2)))
    silent = block_rms < amp_thresh

    fade_n = max(1, int(sr * (fade_ms / 1000.0)))
    keep_total = int(sr * (target_pause_ms / 1000.0)) + fade_n
    keep_pre = keep_total // 2
    keep_post = keep_total - keep_pre
    min_blocks = max(1, math.ceil(min_detect_ms / 10.0))

    lead_trim = 0
    tail_trim = total_samples
    long_runs: list[tuple[int, int]] = []
    idx = 0
    while idx < n_blocks:
        if not silent[idx]:
            idx += 1
            continue
        end = idx
        while end < n_blocks and silent[end]:
            end += 1
        s_samp = idx * hop
        e_samp = end * hop
        if idx == 0 and end < n_blocks and (e_samp - s_samp) > keep_post:
            lead_trim = e_samp - keep_post
        elif end == n_blocks and idx > 0 and (e_samp - s_samp) > keep_pre:
            tail_trim = s_samp + keep_pre
        elif idx > 0 and end < n_blocks and (end - idx) >= min_blocks:
            if (e_samp - s_samp) > (keep_pre + keep_post):
                long_runs.append((s_samp, e_samp))
        idx = end

    if not long_runs and lead_trim == 0 and tail_trim == total_samples:
        write_wav_stereo(out_wav, audio)
        return

    chunks: list[np.ndarray] = []
    cursor = lead_trim
    for s_samp, e_samp in long_runs:
        if s_samp + keep_pre > cursor and (e_samp - keep_post) <= tail_trim:
            chunks.append(audio[cursor : s_samp + keep_pre])
            cursor = e_samp - keep_post
    chunks.append(audio[cursor:tail_trim])

    out = chunks[0]
    for nxt in chunks[1:]:
        n = min(fade_n, len(out), len(nxt))
        if n > 0:
            fo = np.linspace(1.0, 0.0, n)[:, None]
            fi = 1.0 - fo
            overlap = out[-n:] * fo + nxt[:n] * fi
            out = np.vstack([out[:-n], overlap, nxt[n:]])
        else:
            out = np.vstack([out, nxt])

    write_wav_stereo(out_wav, out)


def trim_and_pad(raw_mp3: Path, padded_wav: Path, pre_ms: int, post_ms: int) -> tuple[float, float]:
    trimmed_wav = raw_mp3.with_suffix(".trimmed.wav")
    tight_wav = raw_mp3.with_suffix(".tight.wav")
    run_cmd(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(raw_mp3),
            "-af",
            "silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.03,"
            "areverse,silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.04,areverse",
            "-ar",
            str(SAMPLE_RATE),
            "-ac",
            "2",
            str(trimmed_wav),
        ]
    )
    compress_internal_pauses(trimmed_wav, tight_wav)
    speech_dur_s = probe_duration_s(tight_wav)
    pre_s = pre_ms / 1000.0
    post_s = post_ms / 1000.0
    total_dur_s = pre_s + speech_dur_s + post_s
    frames = max(15, round(total_dur_s * FPS))
    exact_dur_s = frames / FPS
    actual_post_s = max(0.05, exact_dur_s - pre_s - speech_dur_s)
    fade_out_st = max(0.0, speech_dur_s - 0.012)

    run_cmd(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(tight_wav),
            "-af",
            f"afade=t=in:st=0:d=0.012,afade=t=out:st={fade_out_st:.4f}:d=0.012,"
            f"adelay={pre_ms}|{pre_ms},apad=pad_dur={actual_post_s:.4f}",
            "-t",
            f"{exact_dur_s:.4f}",
            "-ar",
            str(SAMPLE_RATE),
            "-ac",
            "2",
            str(padded_wav),
        ]
    )
    return speech_dur_s, exact_dur_s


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

    bpm = 116.0
    step_s = 60.0 / bpm / 2.0
    chords = [
        [57, 60, 64, 69, 72, 69, 64, 60],
        [53, 57, 60, 64, 69, 64, 60, 57],
        [60, 64, 67, 71, 76, 71, 67, 64],
        [55, 59, 62, 67, 71, 67, 62, 59],
    ]
    bass_notes = [45, 41, 48, 43]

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

        dur = min(int(0.36 * SAMPLE_RATE), n_samples - start)
        if dur > 0:
            lt = np.arange(dur, dtype=np.float64) / SAMPLE_RATE
            env = (1.0 - np.exp(-lt / 0.004)) * np.exp(-lt / 0.11)
            tone = (
                0.78 * np.sin(2 * math.pi * freq * lt)
                + 0.18 * np.sin(2 * math.pi * (freq * 2.0) * lt) * np.exp(-lt / 0.04)
                + 0.05 * np.sin(2 * math.pi * (freq * 4.0) * lt) * np.exp(-lt / 0.02)
            ) * env * 0.21
            pan = 0.44 if (in_bar % 2 == 0) else 0.56
            left[start : start + dur] += tone * math.cos(pan * math.pi / 2)
            right[start : start + dur] += tone * math.sin(pan * math.pi / 2)

        if in_bar in (0, 4):
            b_midi = bass_notes[bar_idx]
            b_freq = 440.0 * (2.0 ** ((b_midi - 69) / 12.0))
            b_dur = min(int(0.88 * SAMPLE_RATE), n_samples - start)
            if b_dur > 0:
                bt = np.arange(b_dur, dtype=np.float64) / SAMPLE_RATE
                b_env = (1.0 - np.exp(-bt / 0.015)) * np.exp(-bt / 0.40)
                b_sig = np.sin(2 * math.pi * b_freq * bt) * b_env * 0.15
                left[start : start + b_dur] += b_sig
                right[start : start + b_dur] += b_sig

        if in_bar in (2, 6):
            k_dur = min(int(0.045 * SAMPLE_RATE), n_samples - start)
            if k_dur > 0:
                kt = np.arange(k_dur, dtype=np.float64) / SAMPLE_RATE
                rng = np.random.default_rng(step_idx + 1200)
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

    wav_tmp = TEMP_DIR / "ad12_bgm_raw.wav"
    write_wav_stereo(wav_tmp, np.column_stack([left, right]))
    encode_mp3(wav_tmp, out_mp3)


def make_sfx_waveform(kind: str, seed: int) -> np.ndarray:
    rng = np.random.default_rng(seed)
    if kind == "pop":
        n = int(0.11 * SAMPLE_RATE)
        t = np.arange(n) / SAMPLE_RATE
        f = np.linspace(460.0, 920.0, n)
        return np.sin(2 * math.pi * np.cumsum(f) / SAMPLE_RATE) * np.exp(-t / 0.025) * 0.35
    if kind == "stamp_heavy":
        n = int(0.24 * SAMPLE_RATE)
        t = np.arange(n) / SAMPLE_RATE
        f = np.linspace(165.0, 52.0, n)
        thump = np.sin(2 * math.pi * np.cumsum(f) / SAMPLE_RATE) * np.exp(-t / 0.065) * 0.55
        click = rng.standard_normal(n) * np.exp(-t / 0.012) * 0.14
        return thump + click
    if kind == "stamp_good":
        n = int(0.28 * SAMPLE_RATE)
        t = np.arange(n) / SAMPLE_RATE
        thump = np.sin(2 * math.pi * np.cumsum(np.linspace(190.0, 68.0, n)) / SAMPLE_RATE) * np.exp(-t / 0.055) * 0.42
        ding = (np.sin(2 * math.pi * 880 * t) + 0.5 * np.sin(2 * math.pi * 1320 * t)) * np.exp(-t / 0.09) * 0.20
        return thump + ding
    if kind == "sparkle":
        n = int(0.45 * SAMPLE_RATE)
        out = np.zeros(n)
        for i, freq in enumerate([784.0, 987.77, 1174.66, 1567.98]):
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
        return filt * (np.sin(math.pi * (t / 0.22)) ** 1.4) * 0.25
    if kind == "key":
        n = int(0.05 * SAMPLE_RATE)
        t = np.arange(n) / SAMPLE_RATE
        return (np.sin(2 * math.pi * 1650 * t) * 0.35 + rng.standard_normal(n) * 0.25) * np.exp(-t / 0.008) * 0.35
    if kind == "chime_soft":
        n = int(0.36 * SAMPLE_RATE)
        t = np.arange(n) / SAMPLE_RATE
        return (np.sin(2 * math.pi * 1046.5 * t) * 0.20 + np.sin(2 * math.pi * 1318.5 * t) * 0.16) * np.exp(-t / 0.11)
    if kind == "outro_chime":
        n = int(0.90 * SAMPLE_RATE)
        out = np.zeros(n)
        for i, freq in enumerate([523.25, 659.25, 783.99, 1046.5]):
            idx = int(i * 0.08 * SAMPLE_RATE)
            sub_n = n - idx
            st = np.arange(sub_n) / SAMPLE_RATE
            out[idx:] += (np.sin(2 * math.pi * freq * st) + 0.25 * np.sin(2 * math.pi * freq * 2 * st)) * np.exp(-st / 0.26) * 0.18
        return out
    return np.zeros(10)


def generate_sfx_track(total_s: float, events: list[tuple[float, str]], out_mp3: Path) -> None:
    n_samples = int(math.ceil(total_s * SAMPLE_RATE))
    stereo = np.zeros((n_samples, 2), dtype=np.float64)
    for idx, (t_s, kind) in enumerate(events):
        wf = make_sfx_waveform(kind, seed=2200 + idx)
        start = max(0, int(t_s * SAMPLE_RATE))
        if start >= n_samples:
            continue
        end = min(n_samples, start + len(wf))
        seg = wf[: end - start]
        stereo[start:end, 0] += seg
        stereo[start:end, 1] += seg
    wav_tmp = TEMP_DIR / "ad12_sfx_raw.wav"
    write_wav_stereo(wav_tmp, stereo)
    encode_mp3(wav_tmp, out_mp3)


def main() -> None:
    resynth = "--resynth" in sys.argv
    load_dotenv(ROOT / ".env")
    api_key = os.getenv("ELEVENLABS_API_KEY", "").strip()
    voice_id = os.getenv("ELEVENLABS_VOICE_ID", "TX3LPaxmHKxFdv7VOQHJ").strip()
    model_id = os.getenv("ELEVENLABS_MODEL_ID", "eleven_multilingual_v2").strip()

    TEMP_DIR.mkdir(parents=True, exist_ok=True)
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    TIMELINE_PATH.parent.mkdir(parents=True, exist_ok=True)

    padded_wavs: list[Path] = []
    timeline_scenes: list[dict[str, Any]] = []
    sfx_events: list[tuple[float, str]] = []
    frame_cursor = 0
    total_chars = 0

    for i, scene in enumerate(SCENES):
        sid = scene["id"]
        raw_mp3 = TEMP_DIR / f"{sid}.mp3"
        padded_wav = TEMP_DIR / f"{sid}.padded.wav"
        prev_txt = SCENES[i - 1]["tts"] if i > 0 else None
        next_txt = SCENES[i + 1]["tts"] if i + 1 < len(SCENES) else None
        total_chars += len(scene["tts"])

        if raw_mp3.exists() and not resynth:
            print(f"Reusing cached {raw_mp3.name} (0 API credits)...")
        else:
            if not api_key:
                raise RuntimeError("Missing ELEVENLABS_API_KEY in reels-studio/.env")
            print(f"Synthesizing {sid} ({len(scene['tts'])} chars, style={scene['voice_settings']['style']})...")
            synth_eleven_scene(
                api_key=api_key,
                voice_id=voice_id,
                model_id=model_id,
                text=scene["tts"],
                voice_settings=scene["voice_settings"],
                prev_text=prev_txt,
                next_text=next_txt,
                raw_mp3=raw_mp3,
            )

        speech_dur_s, exact_dur_s = trim_and_pad(
            raw_mp3, padded_wav, scene["pre_pad_ms"], scene["post_pad_ms"]
        )
        duration_frames = round(exact_dur_s * FPS)
        speech_start_f = frame_cursor + round((scene["pre_pad_ms"] / 1000.0) * FPS)
        speech_end_f = min(
            frame_cursor + duration_frames,
            max(speech_start_f + 6, round((frame_cursor / FPS + scene["pre_pad_ms"] / 1000.0 + speech_dur_s) * FPS)),
        )

        cued_lines = allocate_word_cues(
            scene["lines"],
            speech_start_frame=speech_start_f,
            speech_end_frame=speech_end_f,
        )

        scene_dur_s = duration_frames / FPS
        scene_start_s = frame_cursor / FPS
        for ev in scene.get("sfx", []):
            sfx_events.append((scene_start_s + ev["frac"] * scene_dur_s, ev["kind"]))

        if sid == "s07_cta":
            outro_frame = frame_cursor + max(68, duration_frames - 40)
            type_start_frame = frame_cursor + max(16, (outro_frame - frame_cursor) - 38)
            for k_idx in range(6):
                sfx_events.append(((type_start_frame + k_idx * 3) / FPS, "key"))
            sfx_events.append((outro_frame / FPS, "outro_chime"))

        timeline_scenes.append(
            {
                "id": sid,
                "mood": scene["mood"],
                "startFrame": frame_cursor,
                "durationInFrames": duration_frames,
                "speechStartFrame": speech_start_f,
                "speechEndFrame": speech_end_f,
                "lines": cued_lines,
            }
        )
        padded_wavs.append(padded_wav)
        frame_cursor += duration_frames

    concat_txt = TEMP_DIR / "concat.txt"
    concat_txt.write_text(
        "\n".join(f"file '{p.resolve().as_posix()}'" for p in padded_wavs),
        encoding="utf-8",
    )
    vo_concat_wav = TEMP_DIR / "ad12_vo_concat.wav"
    run_cmd(
        [
            "ffmpeg",
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(concat_txt),
            "-c",
            "copy",
            str(vo_concat_wav),
        ]
    )

    total_s = frame_cursor / FPS
    vo_mp3 = AUDIO_DIR / "ad12-vo.mp3"
    encode_mp3(
        vo_concat_wav,
        vo_mp3,
        af=(
            "highpass=f=70,"
            "acompressor=threshold=-20dB:ratio=2.3:attack=10:release=120:makeup=1.5,"
            "loudnorm=I=-14:TP=-1.5:LRA=8"
        ),
        duration_s=total_s,
    )

    bgm_mp3 = AUDIO_DIR / "ad12-bgm.mp3"
    sfx_mp3 = AUDIO_DIR / "ad12-sfx.mp3"
    generate_bgm(total_s, bgm_mp3)
    generate_sfx_track(total_s, sfx_events, sfx_mp3)

    timeline = {
        "fps": FPS,
        "totalFrames": frame_cursor,
        "durationSeconds": round(total_s, 3),
        "scenes": timeline_scenes,
    }
    TIMELINE_PATH.write_text(json.dumps(timeline, indent=2, ensure_ascii=False), encoding="utf-8")

    print(f"Total script chars sent: {total_chars}")
    print(f"Done! Total frames: {frame_cursor} ({total_s:.2f}s)")


if __name__ == "__main__":
    main()
