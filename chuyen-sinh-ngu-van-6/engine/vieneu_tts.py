#!/usr/bin/env python3
"""Chạy trong venv VieNeu: python vieneu_tts.py jobs.json
jobs = [{"text":..., "voice":"Thiện Minh", "shift":0, "out":"/path/x.mp3"}]. Cao độ đổi bằng ffmpeg, giữ tốc độ (giống bản của game)."""
import json, subprocess, sys, tempfile, os
from vieneu import Vieneu

jobs = json.load(open(sys.argv[1], encoding="utf-8"))
tts = Vieneu()
for j in jobs:
    audio = tts.infer(j["text"], voice=j["voice"])
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, "a.wav"); tts.save(audio, wav)
        chain = "aresample=44100"
        s = j.get("shift", 0)
        if s:
            r = 2 ** (s / 12)
            chain = f"aresample=44100,asetrate={round(44100 * r)},aresample=44100,atempo={1 / r:.4f}"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", chain, "-ar", "44100", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "160k", j["out"]], check=True)
    print("ok", j["out"], flush=True)
