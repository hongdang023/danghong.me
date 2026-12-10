#!/usr/bin/env python3
"""Build one episode of "Chuyển sinh Ngữ văn 6": voices (ElevenLabs) -> timing -> HyperFrames
composition -> render -> audio mix -> exports (9:16, 4:5, thumbnails, SRT, meta).

Usage: python3 build.py <episode-id> [--steps voice,compose,render,mix,export] [--snap t1,t2,...]
Reads ELEVENLABS_API_KEY from the environment. Everything is cached, re-runs are cheap.
"""
import base64, hashlib, html, json, os, re, shutil, subprocess, sys, time
import urllib.error, urllib.request

ENGINE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(ENGINE)
sys.path.insert(0, ENGINE)
import chars  # noqa: E402

CAST = json.load(open(os.path.join(ENGINE, "cast.json"), encoding="utf-8"))
HF = "hyperframes@0.9.69"
FPS = 30


# ----------------------------------------------------------------------------- helpers
def sh(cmd, **kw):
    return subprocess.run(cmd, shell=isinstance(cmd, str), check=True, **kw)


def dur(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]).strip())


def load_episode(eid):
    d = os.path.join(ROOT, "episodes", eid)
    ep = json.load(open(os.path.join(d, "episode.json"), encoding="utf-8"))
    ep["_dir"] = d
    ep["_timeline"] = open(os.path.join(d, "timeline.js"), encoding="utf-8").read()
    if ep.get("bg") in ("winter", "sea") or ep.get("use_head"):
        ep["_timeline"] = open(os.path.join(ENGINE, "hf_template", "head.js"), encoding="utf-8").read() + ep["_timeline"]
    return ep


# ----------------------------------------------------------------------------- voices (ElevenLabs text-to-dialogue)
def api_post(path, body, retries=4):
    req = urllib.request.Request("https://api.elevenlabs.io" + path, data=json.dumps(body).encode(), method="POST",
                                 headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
    for attempt in range(retries):
        try:
            with urllib.request.urlopen(req, timeout=600) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:400]
            if e.code in (429, 500, 502, 503) and attempt < retries - 1:
                time.sleep(4 * (attempt + 1)); continue
            raise SystemExit(f"ElevenLabs error {e.code} on {path}: {msg}")


def tagged(ln):
    return (f"[{ln['tag']}] " if ln.get("tag") else "") + ln["text"]


def words_from_range(al, a, b):
    """Words (without [audio tags]) from alignment characters a..b."""
    chs, st, en = al["characters"][a:b], al["character_start_times_seconds"][a:b], al["character_end_times_seconds"][a:b]
    words, cur, ws, we, depth = [], "", None, None, 0
    for c, s, e in zip(chs, st, en):
        if c == "[": depth += 1; continue
        if c == "]": depth = max(0, depth - 1); continue
        if depth: continue
        if c.isspace():
            if cur: words.append((cur, ws, we)); cur, ws = "", None
            continue
        if ws is None: ws = s
        cur += c; we = e
    if cur: words.append((cur, ws, we))
    return words


def lufs(path):
    out = subprocess.run(f'ffmpeg -hide_banner -i "{path}" -af ebur128 -f null - 2>&1', shell=True, capture_output=True, text=True).stdout
    m = re.findall(r"I:\s+(-?[\d.]+) LUFS", out)
    return float(m[-1]) if m else -23.0


def step_voice_dialogue(ep):
    eid = ep["id"]
    inputs = [{"text": tagged(ln), "voice_id": CAST["voices"][ln["who"]]["voice_id"]} for ln in ep["lines"]]
    settings = ep.get("voice_settings", CAST["settings"])
    key = hashlib.sha1(json.dumps([inputs, CAST["model"], settings], sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:12]
    out_dir = os.path.join(ROOT, "assets", "voices", eid)
    os.makedirs(out_dir, exist_ok=True)
    mp3, meta = os.path.join(out_dir, f"dialogue.{key}.mp3"), os.path.join(out_dir, f"dialogue.{key}.json")
    if not (os.path.exists(mp3) and os.path.exists(meta)):
        body = {"model_id": CAST["model"], "language_code": "vi", "inputs": inputs, "settings": {"stability": settings.get("stability", 0.5)}}
        data = json.loads(api_post("/v1/text-to-dialogue/with-timestamps?output_format=mp3_44100_128", body))
        open(mp3, "wb").write(base64.b64decode(data["audio_base64"]))
        json.dump({"alignment": data["alignment"], "voice_segments": data["voice_segments"]}, open(meta, "w"))
        for f in os.listdir(out_dir):
            if f.startswith("dialogue.") and not f.startswith(f"dialogue.{key}"): os.remove(os.path.join(out_dir, f))
            if re.match(r"^a\d+\.", f): os.remove(os.path.join(out_dir, f))
    d = json.load(open(meta))
    al, segs = d["alignment"], d["voice_segments"]
    cursor = ep.get("lead", 0.3)
    T, Dd, info = {}, {}, {}
    for i, ln in enumerate(ep["lines"]):
        seg = next(s for s in segs if s["dialogue_input_index"] == i)
        words = words_from_range(al, seg["character_start_index"], seg["character_end_index"])
        fs, le = words[0][1], words[-1][2]
        lead = min(0.05, fs)
        tp = ln.get("tempo", ep.get("tempo", {}).get(ln["who"], ep.get("tempo", {}).get("default", 1.0)))
        cut = os.path.join(out_dir, f"{ln['id']}.{key}.t{int(tp*100)}.mp3")
        if not os.path.exists(cut):
            af = f"-af atempo={tp}" if tp != 1.0 else ""
            sh(f'ffmpeg -y -loglevel error -ss {fs - lead:.3f} -to {le + 0.14:.3f} -i "{mp3}" {af} -ar 44100 -ac 1 -c:a libmp3lame -b:a 160k "{cut}"')
        gain = max(-9.0, min(9.0, ep.get("voice_lufs", -19.0) - lufs(cut)))
        T[ln["id"]] = round(cursor, 3)
        dsp = (le - fs) / tp
        Dd[ln["id"]] = round(dsp, 3)
        info[ln["id"]] = {"file": cut, "fs": lead / tp, "le": dsp + lead / tp, "gain": round(gain, 2),
                          "words": [(w, round(cursor + (s - fs) / tp, 3), round(cursor + (e - fs) / tp, 3)) for w, s, e in words]}
        cursor += dsp + ln.get("gap", ep.get("gap", 0.3))
    total = round(cursor + ep.get("tail", 0.6), 2)
    json.dump({"T": T, "D": Dd, "TOTAL": total, "lines": info}, open(os.path.join(ep["_dir"], "timing.json"), "w"), ensure_ascii=False, indent=1)
    print(f"voice: {len(ep['lines'])} lines (per-line), total {total}s")
    return {"T": T, "D": Dd, "TOTAL": total, "lines": info}


def silences(path, noise=-38, d=0.15):
    out = subprocess.run(f'ffmpeg -hide_banner -i "{path}" -af silencedetect=noise={noise}dB:d={d} -f null - 2>&1', shell=True, capture_output=True, text=True).stdout
    iv, cur = [], None
    for m in re.finditer(r"silence_(start|end): ([\d.]+)", out):
        if m.group(1) == "start": cur = float(m.group(2))
        elif cur is not None: iv.append((cur, float(m.group(2)))); cur = None
    if cur is not None: iv.append((cur, dur(path)))
    return iv


def speech_bounds(path):
    """Speech onset/offset and the long internal pauses (to tighten), from silence detection."""
    d = dur(path); iv = silences(path)
    onset, offset = 0.0, d
    if iv and iv[0][0] < 0.03: onset = iv[0][1]
    if iv and iv[-1][1] >= d - 0.03: offset = iv[-1][0]
    inner = [(a, b) for a, b in iv if a > onset + 0.02 and b < offset - 0.02 and b - a > 0.26]
    return onset, offset, inner


VIENEU_PY = os.path.expanduser("~/ai-tools/vieneu/.venv/bin/python")


def tts_line_vieneu(ln, v, raw, meta, key, out_dir):
    """Giọng từ kho Game (VieNeu chạy trên máy). Không có mốc từ nên chia ký tự đều theo thời lượng lời nói."""
    if not (os.path.exists(raw) and os.path.exists(meta)):
        job = [{"text": ln["text"], "voice": v["vieneu"]["voice"], "shift": v["vieneu"].get("semitones", 0), "out": raw}]
        jf = os.path.join(out_dir, f"_job_{ln['id']}.json"); json.dump(job, open(jf, "w", encoding="utf-8"), ensure_ascii=False)
        sh(f'"{VIENEU_PY}" "{os.path.join(ENGINE, "vieneu_tts.py")}" "{jf}" 2>&1 | tail -2'); os.remove(jf)
        onset, offset, _ = speech_bounds(raw)
        text = ln["text"]; n = len(text)
        step = (offset - onset) / max(1, n)
        json.dump({"characters": list(text), "character_start_times_seconds": [round(onset + i * step, 3) for i in range(n)],
                   "character_end_times_seconds": [round(onset + (i + 1) * step, 3) for i in range(n)]}, open(meta, "w"))
        for f in os.listdir(out_dir):
            if f.startswith(ln["id"] + ".") and f.split(".")[1] != key and not f.startswith("_job"): os.remove(os.path.join(out_dir, f))
    return raw, json.load(open(meta)), key


def tts_line(ln, eid):
    v = CAST["voices"][ln["who"]]
    text = tagged(ln)
    settings = ln.get("voice_settings", CAST["settings"])
    vn = v.get("vieneu")
    key = hashlib.sha1(json.dumps([ln["text"], vn] if vn else [text, v["voice_id"], CAST["model"], settings], sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:10]
    out_dir = os.path.join(ROOT, "assets", "voices", eid); os.makedirs(out_dir, exist_ok=True)
    raw, meta = os.path.join(out_dir, f"{ln['id']}.{key}.raw.mp3"), os.path.join(out_dir, f"{ln['id']}.{key}.json")
    if v.get("vieneu"):
        return tts_line_vieneu(ln, v, raw, meta, key, out_dir)
    if not (os.path.exists(raw) and os.path.exists(meta)):
        body = {"text": text, "model_id": CAST["model"], "language_code": "vi", "voice_settings": settings}
        data = json.loads(api_post(f"/v1/text-to-speech/{v['voice_id']}/with-timestamps?output_format=mp3_44100_128", body))
        open(raw, "wb").write(base64.b64decode(data["audio_base64"]))
        json.dump(data["alignment"], open(meta, "w"))
        for f in os.listdir(out_dir):
            if f.startswith(ln["id"] + ".") and f.split(".")[1] != key: os.remove(os.path.join(out_dir, f))
    return raw, json.load(open(meta)), key


def step_voice(ep):
    """One ElevenLabs call per line (accurate per-line alignment), speech bounds checked against the audio."""
    eid = ep["id"]
    out_dir = os.path.join(ROOT, "assets", "voices", eid); os.makedirs(out_dir, exist_ok=True)
    cursor = ep.get("lead", 0.3)
    T, Dd, info = {}, {}, {}
    for ln in ep["lines"]:
        raw, al, key = tts_line(ln, eid)
        words = words_from_range(al, 0, len(al["characters"]))
        fs_al, le_al = words[0][1], words[-1][2]
        onset, offset, inner = speech_bounds(raw)
        if offset - onset < 0.15: onset, offset, inner = fs_al, le_al, []
        keep = ep.get("pause_keep", 0.14)
        removed = [(a, b, (b - a) - keep) for a, b in inner]          # (start, end, seconds removed)
        def comp(x):                                                   # raw time -> compressed time (relative to onset)
            cut_s = sum(min(max(x - a, 0.0), r_) if x < b else r_ for a, b, r_ in removed)
            return max(0.0, x - onset - cut_s)
        lead = min(0.05, onset)
        tp = ln.get("tempo", ep.get("tempo", {}).get(ln["who"], ep.get("tempo", {}).get("default", 1.0)))
        cut = os.path.join(out_dir, f"{ln['id']}.{key}.t{int(tp*100)}.mp3")
        if not os.path.exists(cut):
            filt = f"silenceremove=stop_periods=-1:stop_duration=0.26:stop_threshold=-38dB:stop_silence={keep}" + (f",atempo={tp}" if tp != 1.0 else "")
            sh(f'ffmpeg -y -loglevel error -ss {onset - lead:.3f} -to {offset + 0.12:.3f} -i "{raw}" -af "{filt}" -ar 44100 -ac 1 -c:a libmp3lame -b:a 160k "{cut}"')
        gain = max(-9.0, min(9.0, ep.get("voice_lufs", -19.0) - lufs(cut)))
        dsp = dur(cut) - lead / tp - 0.12 / tp
        dsp = max(0.2, dsp)
        T[ln["id"]] = round(cursor, 3); Dd[ln["id"]] = round(dsp, 3)
        info[ln["id"]] = {"file": cut, "fs": lead / tp, "le": dsp + lead / tp, "gain": round(gain, 2),
                          "words": [(w, round(cursor + comp(s) / tp, 3), round(cursor + comp(e) / tp, 3)) for w, s, e in words]}
        cursor += dsp + ln.get("gap", ep.get("gap", 0.3))
    total = round(cursor + ep.get("tail", 0.6), 2)
    json.dump({"T": T, "D": Dd, "TOTAL": total, "lines": info}, open(os.path.join(ep["_dir"], "timing.json"), "w"), ensure_ascii=False, indent=1)
    print(f"voice: {len(ep['lines'])} lines (per-line), total {total}s")
    return {"T": T, "D": Dd, "TOTAL": total, "lines": info}


# ----------------------------------------------------------------------------- music (per-episode score from a composition plan)
def step_music(ep):
    sc = ep.get("score")
    if not sc: return
    timing = load_timing(ep)
    total = timing["TOTAL"]
    bounds = [0.0] + [ref(s["to"], timing) for s in sc["sections"]]
    bounds[-1] = total
    sections = []
    for i, s in enumerate(sc["sections"]):
        ms = max(3000, int(round((bounds[i + 1] - bounds[i]) * 1000)))
        sections.append({"section_name": s["name"], "positive_local_styles": s["styles"], "negative_local_styles": s.get("neg", []), "duration_ms": ms, "lines": []})
    if sc.get("kho"):
        return music_from_kho(ep, sc, bounds, total)
    plan = {"positive_global_styles": sc["global"], "negative_global_styles": sc.get("neg", ["vocals"]), "sections": sections}
    body = {"composition_plan": plan, "model_id": "music_v1"}
    key = hashlib.sha1(json.dumps(body, sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:10]
    out = os.path.join(ROOT, "assets", "music", f"{ep['id']}_score.{key}.mp3")
    if not os.path.exists(out):
        data = api_post("/v1/music?output_format=mp3_44100_128", body)
        open(out, "wb").write(data)
        for f in os.listdir(os.path.dirname(out)):
            if f.startswith(f"{ep['id']}_score.") and not f.endswith(f"{key}.mp3"): os.remove(os.path.join(os.path.dirname(out), f))
    json.dump({"file": out, "sections": [(s["name"], round(bounds[i], 2), round(bounds[i + 1], 2)) for i, s in enumerate(sc["sections"])]},
              open(os.path.join(ep["_dir"], "score.json"), "w"), ensure_ascii=False, indent=1)
    print("music: score", os.path.basename(out), round(dur(out), 1), "s for", round(total, 1), "s")


def music_from_kho(ep, sc, bounds, total):
    """Nhạc lấy từ kho đã duyệt (Game/…): mỗi đoạn một bài, cắt theo độ dài đoạn, fade hai đầu rồi nối lại."""
    segs = []
    tmpd = os.path.join(ROOT, "assets", "music", f"{ep['id']}_kho"); os.makedirs(tmpd, exist_ok=True)
    for i, k in enumerate(sc["kho"]):
        d = bounds[i + 1] - bounds[i]
        seg = os.path.join(tmpd, f"s{i}.wav")
        fi, fo = (0.05 if i == 0 else 0.3), (0.05 if i == len(sc["kho"]) - 1 else 0.35)
        sh(f'ffmpeg -y -loglevel error -ss {k.get("ss", 0)} -i "{k["file"]}" -t {d:.3f} -af "afade=t=in:d={fi},afade=t=out:st={max(0, d - fo):.3f}:d={fo},apad=whole_dur={d:.3f}" -ar 44100 -ac 2 "{seg}"')
        segs.append(seg)
    lst = os.path.join(tmpd, "list.txt"); open(lst, "w").write("".join(f"file '{x}'\n" for x in segs))
    out = os.path.join(ROOT, "assets", "music", f"{ep['id']}_score.kho.mp3")
    sh(f'ffmpeg -y -loglevel error -f concat -safe 0 -i "{lst}" -c:a libmp3lame -b:a 160k "{out}"')
    json.dump({"file": out, "sections": [(s_["name"], round(bounds[i], 2), round(bounds[i + 1], 2)) for i, s_ in enumerate(sc["sections"])]}, open(os.path.join(ep["_dir"], "score.json"), "w"), ensure_ascii=False, indent=1)
    print("music (kho):", os.path.basename(out), round(dur(out), 1), "s for", round(total, 1), "s")


def load_timing(ep):
    return json.load(open(os.path.join(ep["_dir"], "timing.json"), encoding="utf-8"))


def ref(spec, timing):
    """'a3', 'a3@0.5', or a plain number -> seconds."""
    if isinstance(spec, (int, float)): return float(spec)
    if "@" in spec:
        k, f = spec.split("@"); f = float(f)
    else:
        k, f = spec, 0.0
    if k == "end": return timing["TOTAL"]
    return timing["T"][k] + timing["D"][k] * f


# ----------------------------------------------------------------------------- composition
PANEL_STYLE = {
    "alert": ("#2a1f2e", "#ff6b6b", "#ff8e8e"), "quest": ("#243049", "#7fe3ff", "#7fe3ff"),
    "ok": ("#1f3a2a", "#7ed957", "#9af07a"), "warn": ("#2a1f2e", "#ffd84d", "#ffd84d"),
    "fail": ("#2a1216", "#ff3b3b", "#ff8e8e"), "info": ("#243049", "#7fe3ff", "#7fe3ff"),
}
PANEL_Y = 300


def panel_svg(p):
    bg, border, head = PANEL_STYLE[p.get("kind", "quest")]
    h = p.get("h", 250)
    out = [f'<g id="p-{p["id"]}" opacity="0" data-layout-allow-overlap>',
           f'<rect x="80" y="{PANEL_Y}" width="920" height="{h}" rx="26" fill="{bg}" stroke="{border}" stroke-width="8"/>',
           f'<text x="130" y="{PANEL_Y+58}" class="ui-head" style="fill:{head}">{html.escape(p["header"])}</text>']
    for i, ln in enumerate(p["lines"]):
        gid = f'p-{p["id"]}-{ln["id"]}' if ln.get("id") else ""
        fill = f' style="fill:{ln["c"]}"' if ln.get("c") else ""
        txt = f'<text x="540" y="{PANEL_Y+ln["dy"]}" text-anchor="middle" class="ui-main" font-size="{ln["s"]}"{fill}>{html.escape(ln["t"])}</text>'
        out.append(f'<g id="{gid}">{txt}</g>' if gid else txt)
    out.append("</g>")
    return "\n".join(out)


def quiz_svg(q):
    x0, y0, w = 70, 330, 940
    qlines = q["q"]
    h = 170 + 66 * len(qlines) + 3 * 112 + 40
    parts = [f'<g id="quiz" opacity="0" data-layout-allow-overlap>',
             f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" rx="30" fill="#243049" stroke="#ffd84d" stroke-width="8"/>',
             f'<rect x="{x0+30}" y="{y0+24}" width="340" height="52" rx="26" fill="#ffd84d"/>',
             f'<text x="{x0+200}" y="{y0+61}" text-anchor="middle" class="ui-main" font-size="30" style="fill:#243049;letter-spacing:3px">CÂU HỎI NHANH</text>']
    y = y0 + 150
    for i, t in enumerate(qlines):
        parts.append(f'<text x="540" y="{y}" text-anchor="middle" class="ui-main" font-size="50">{html.escape(t)}</text>')
        y += 66
    y += 20
    for i, (letter, t) in enumerate(zip("ABC", q["opts"])):
        cy = y + i * 112
        parts.append(f'<g id="q-{letter}" opacity="0"><rect x="{x0+40}" y="{cy}" width="{w-80}" height="92" rx="46" fill="#33415f" stroke="#7fe3ff" stroke-width="5"/>'
                     f'<circle cx="{x0+95}" cy="{cy+46}" r="32" fill="#7fe3ff"/><text x="{x0+95}" y="{cy+59}" text-anchor="middle" class="ui-main" font-size="40" style="fill:#243049">{letter}</text>'
                     f'<text x="{x0+150}" y="{cy+60}" class="ui-main" font-size="38">{html.escape(t)}</text></g>')
    parts.append("</g>")
    return "\n".join(parts), h


def avatar_svg():
    """Bé Tròn's inner-voice window: shown while Bé Tròn speaks from inside another character's body."""
    return (f'<g id="av" opacity="0"><rect x="42" y="930" width="190" height="46" rx="23" fill="#243049" stroke="#7fe3ff" stroke-width="5"/>'
            '<text x="137" y="962" text-anchor="middle" class="ui-main" font-size="26" style="letter-spacing:2px">BÉ TRÒN</text>'
            '<circle cx="137" cy="1052" r="86" fill="#fff7e8" class="ln" stroke-width="7"/>'
            f'<g transform="translate(137 1062) scale(0.37)">{chars.render("tron", "tav")}</g></g>')


def meter_svg(m):
    return (f'<g id="m-{m["id"]}" opacity="0"><rect x="80" y="234" width="920" height="52" rx="26" fill="#2a1f2e" stroke="{m.get("color","#ff6b6b")}" stroke-width="5"/>'
            f'<text x="112" y="270" class="ui-head" style="fill:{m.get("color","#ff8e8e")};font-size:24px;letter-spacing:3px">{html.escape(m["label"])}</text>'
            f'<rect x="420" y="246" width="540" height="28" rx="14" fill="#3b3a45"/><rect id="m-{m["id"]}-fill" x="424" y="250" width="6" height="20" rx="10" style="fill:{m.get("color","#ffb347")}"/>'
            '</g>')


BG_MEADOW = '''
<g id="bg">
  <g class="ln" fill="#ffffff" stroke-width="6">
    <path d="M120 640 q-10 -50 45 -52 q15 -45 70 -20 q55 -15 60 40 q40 5 25 40 h-190 q-30 -2 -10 -8z"/>
    <path d="M780 560 q-8 -40 38 -42 q12 -36 58 -16 q46 -10 50 32 q32 4 20 32 h-160 q-24 -2 -6 -6z"/>
  </g>
  <path d="M0 1000 Q270 950 540 1000 T1080 985 L1080 1920 L0 1920 Z" fill="#bcd69a" stroke="#5b3a24" stroke-width="8" stroke-linejoin="round"/>
  <path d="M0 1130 Q300 1070 600 1130 T1080 1105 L1080 1920 L0 1920 Z" fill="#a5c585" stroke="#5b3a24" stroke-width="8" stroke-linejoin="round"/>
  <g class="ln" style="stroke:#6f9a52" stroke-width="7">
    <path d="M60 995 l-12 -34 M60 995 l0 -44 M60 995 l12 -34"/><path d="M330 985 l-12 -34 M330 985 l0 -44 M330 985 l12 -34"/>
    <path d="M640 990 l-12 -34 M640 990 l0 -44 M640 990 l12 -34"/><path d="M200 1150 l-12 -34 M200 1150 l0 -44 M200 1150 l12 -34"/><path d="M880 1130 l-12 -34 M880 1130 l0 -44 M880 1130 l12 -34"/>
  </g>
  <g class="ln">
    <path d="M120 1560 q-20 -80 0 -160" style="stroke:#6f9a52"/><circle cx="120" cy="1390" r="30" fill="#f4a8a0"/><circle cx="120" cy="1390" r="9" fill="#ffd84d"/>
    <path d="M960 1620 q20 -90 -4 -190" style="stroke:#6f9a52"/><circle cx="956" cy="1420" r="34" fill="#ffd84d"/><circle cx="956" cy="1420" r="10" fill="#f4a8a0"/>
    <path d="M700 1500 q-14 -60 4 -120" style="stroke:#6f9a52"/><circle cx="704" cy="1372" r="24" fill="#cfe3f7"/>
    <path d="M300 1750 q-18 -70 6 -140" style="stroke:#6f9a52"/><circle cx="306" cy="1600" r="28" fill="#f4a8a0"/><circle cx="306" cy="1600" r="8" fill="#ffd84d"/>
  </g>
  <ellipse cx="900" cy="1010" rx="82" ry="30" fill="#4a3320" stroke="#5b3a24" stroke-width="8"/>
  <ellipse cx="170" cy="1022" rx="120" ry="42" fill="#3a2616" stroke="#5b3a24" stroke-width="8"/>
</g>'''

BOP = '''<g transform="translate(860 700)"><g id="bop" opacity="0"><polygon points="0,-150 34,-62 112,-100 78,-30 156,0 78,34 112,100 34,66 0,150 -34,66 -112,100 -78,34 -156,0 -78,-30 -112,-100 -34,-62" fill="#ffd84d" stroke="#5b3a24" stroke-width="8" stroke-linejoin="round"/><text x="0" y="20" text-anchor="middle" class="t-nun" font-size="68" fill="#c4572f" transform="rotate(-8)">BỐP!</text></g></g>'''
NOTES = '''<g id="notes"><g id="n1" opacity="0"><circle cx="0" cy="0" r="16" fill="#c4572f" class="ln" stroke-width="5"/><path d="M16 0 V-62 Q38 -50 34 -30" class="ln" stroke-width="6"/></g><g id="n2" opacity="0"><circle cx="0" cy="0" r="16" fill="#e23b3b" class="ln" stroke-width="5"/><path d="M16 0 V-62 Q38 -50 34 -30" class="ln" stroke-width="6"/></g><g id="n3" opacity="0"><circle cx="0" cy="0" r="16" fill="#c4572f" class="ln" stroke-width="5"/><path d="M16 0 V-62 Q38 -50 34 -30" class="ln" stroke-width="6"/></g></g>'''
import winter, sea
BACKGROUNDS = {"meadow": BG_MEADOW, "winter": winter.BG_WINTER, "sea": sea.BG_SEA}

STORY_TMPL = r'''<template>
  <style>
    #root { position: absolute; inset: 0; background: #f7f0e1; overflow: hidden; font-family: "Nunito", sans-serif; }
    #story-svg { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
    .ln { stroke: #5b3a24; stroke-width: 8; stroke-linecap: round; stroke-linejoin: round; }
    .ln:not([fill]) { fill: none; }
    .ink { fill: #5b3a24; }
    .t-nun { font-family: "Nunito", sans-serif; font-weight: 900; }
    .t-play { font-family: "Playfair Display", serif; font-style: italic; font-weight: 700; }
    .ui-head { font-family: "Nunito", sans-serif; font-weight: 900; font-size: 30px; letter-spacing: 5px; fill: #7fe3ff; }
    .ui-main { font-family: "Nunito", sans-serif; font-weight: 900; fill: #ffffff; }
  </style>
  <div id="root" data-composition-id="story" data-width="1080" data-height="1920">
    <svg id="story-svg" class="clip" data-start="0" data-duration="__TOTAL__" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="w0" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>
        <filter id="w1" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="11"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>
        <filter id="w2" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="29"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>
      </defs>
      <g id="art" filter="url(#w0)">
__BG__
__PROPS__
__CHARS__
      </g>
      <rect id="dim" x="0" y="0" width="1080" height="1920" fill="#1f2a4d" opacity="0"/>
      <rect id="rage" x="0" y="0" width="1080" height="1920" fill="#d81616" opacity="0"/>
      <rect id="flash" x="0" y="0" width="1080" height="1920" fill="#ffffff" opacity="0"/>
      <g id="top-art" filter="url(#w0)">
        <g id="logo"><rect x="36" y="178" width="214" height="46" rx="23" fill="#fff7e8" stroke="#5b3a24" stroke-width="5"/><circle cx="60" cy="201" r="9" fill="#6f9a52" stroke="#5b3a24" stroke-width="3"/>
          <text x="80" y="211" text-anchor="start" class="t-nun" font-size="26" fill="#5b3a24" letter-spacing="2">NGUVAN12</text></g>
        <g id="chip"><rect x="__CHIPX__" y="176" width="__CHIPW__" height="46" rx="23" fill="#fff7e8" stroke="#5b3a24" stroke-width="5"/>
          <text x="__CHIPCX__" y="208" text-anchor="middle" class="t-nun" font-size="27" fill="#5b3a24">__CHIP__</text></g>
__METER__
__AVATAR__
__PANELS__
__QUIZ__
__NEXT__
        <g id="follow-wrap"><g id="follow" opacity="0"><rect x="-200" y="-54" width="400" height="108" rx="54" fill="#6f9a52" stroke="#5b3a24" stroke-width="8"/><text x="0" y="22" text-anchor="middle" class="t-nun" font-size="60" fill="#fff">+ Follow</text></g></g>
      </g>
    </svg>
  </div>
  <script>
    const T = __T__;
    const D = __D__;
    const TOTAL = __TOTAL__;
    const CHARS = __CHARLIST__;
    const W = __W__;
    const tl = gsap.timeline({ paused: true });
    const S = (sel, vars, t = 0) => tl.set(sel, vars, t);
    const O = (sel, x, y) => S(sel, { svgOrigin: `${x} ${y}` }, 0);
    const at = (k, f = 0) => +(T[k] + D[k] * f).toFixed(2);
    const wt = (k, txt, n = 0) => { const m = W[k].filter(w => w[0] === txt); return m[n] ? m[n][1] : T[k]; };
    for (let i = 0; i < TOTAL * 8; i++) S("#art, #top-art", { attr: { filter: `url(#w${i % 3})` } }, i / 8);
    CHARS.forEach(c => { O("#" + c.id, 0, 0); S("#" + c.id, { x: c.x, y: c.y, scale: c.scale || 1, opacity: c.show === false ? 0 : 1 }, 0); });
    const EYES = ["ec", "eo", "eb", "ex"], MOUTHS = ["ms", "mf", "mo", "mg", "md", "mk"];
    const st = (id, e, m, t) => { EYES.forEach(k => S(`#${id}-${k}`, { opacity: k === e ? 1 : 0 }, t)); MOUTHS.forEach(k => S(`#${id}-${k}`, { opacity: k === m ? 1 : 0 }, t)); };
    const talk = (id, t0, t1, open = "mo", rest = "ms") => {
      let i = 0; for (let t = t0; t < t1 - 0.1; t += 0.17, i++) { S(`#${id}-${open}`, { opacity: i % 2 ? 0 : 1 }, t); S(`#${id}-${rest}`, { opacity: i % 2 ? 1 : 0 }, t); }
      S(`#${id}-${open}`, { opacity: 0 }, t1); S(`#${id}-${rest}`, { opacity: 1 }, t1);
    };
    const av = (k, e = "eo", m = "mo") => { fade("#av", T[k] - 0.15, 1, 0.2); st("tav", e, "ms", T[k] - 0.15); talk("tav", T[k], at(k, 1), m, "ms"); fade("#av", at(k, 1) + 0.3, 0, 0.25); };
    const move = (id, x, y, t, d = 0.6, ease = "power2.out") => tl.to("#" + id, { x, y, duration: d, ease }, t);
    const show = (id, t) => S("#" + id, { opacity: 1 }, t);
    const hide = (id, t) => S("#" + id, { opacity: 0 }, t);
    const pop = (sel, t, d = 0.3) => tl.to(sel, { opacity: 1, scale: 1, duration: d, ease: "back.out(2.4)" }, t);
    const fade = (sel, t, to = 1, d = 0.25) => tl.to(sel, { opacity: to, duration: d }, t);
    const shake = (sel, t, amp = 8, n = 9) => tl.to(sel, { x: "+=" + amp, duration: 0.04, yoyo: true, repeat: n }, t);
    const pin = (id, t) => tl.fromTo("#p-" + id, { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.28, ease: "back.out(1.8)", immediateRender: false }, t);
    const pout = (id, t) => tl.to("#p-" + id, { opacity: 0, y: -50, duration: 0.22, ease: "power2.in" }, t);
    const meter = (id, pct, t, d = 0.6, c) => { tl.to(`#m-${id}-fill`, { attr: { width: Math.max(6, 528 * pct / 100) }, duration: d, ease: "power2.out" }, t); if (c) tl.to(`#m-${id}-fill`, { fill: c, duration: d }, t); };
    S("#av", { opacity: 0 }, 0); st("tav", "eo", "ms", 0);
    S("#next", { opacity: 0 }, 0); O("#follow", 0, 0); S("#follow", { x: 785, y: 1098, opacity: 0, scale: 0.3 }, 0);
    S("#quiz", { opacity: 0 }, 0); ["A", "B", "C"].forEach(l => S("#q-" + l, { opacity: 0 }, 0));
    document.querySelectorAll('[id^="p-"]').forEach(e => { if (/^p-[a-z0-9]+$/i.test(e.id)) S("#" + e.id, { opacity: 0, y: -60 }, 0); });
    document.querySelectorAll('[id^="p-"][id*="-"]').forEach(e => { if (/^p-[^-]+-[^-]+$/.test(e.id)) S("#" + e.id, { opacity: 0 }, 0); });
/* ---------- episode timeline ---------- */
__TIMELINE__
    window.__timelines["story"] = tl;
  </script>
</template>
'''


def build_chars(ep):
    svgs, lst = [], []
    for c in ep["chars"]:
        svgs.append(f'<g>{chars.render(c["type"], c["id"])}</g>')
        lst.append({k: c[k] for k in ("id", "x", "y") if k in c} | {"scale": c.get("scale", 1), "show": c.get("show", True)})
    return "\n".join(svgs), lst


def step_compose(ep):
    timing = load_timing(ep)
    d = os.path.join(ep["_dir"], "project")
    os.makedirs(os.path.join(d, "compositions"), exist_ok=True)
    for f in ("hyperframes.json", "package.json"):
        src = os.path.join(ENGINE, "hf_template", f)
        shutil.copy(src, os.path.join(d, f))
    json.dump({"id": ep["id"], "name": ep["id"], "createdAt": "2026-11-24T00:00:00.000Z"}, open(os.path.join(d, "meta.json"), "w"))
    char_svg, char_list = build_chars(ep)
    panels = "\n".join(panel_svg(p) for p in ep.get("panels", []))
    quiz = ""
    if ep.get("quiz"):
        quiz, _ = quiz_svg(ep["quiz"])
    meter = meter_svg(ep["meter"]) if ep.get("meter") else ""
    nxt = ""
    if ep.get("next"):
        n = ep["next"]
        nxt = ('<g id="next" opacity="0"><g class="ln" fill="#fff7e8" stroke-width="16"><circle cx="400" cy="900" r="14"/><circle cx="420" cy="850" r="24"/><circle cx="330" cy="580" r="130"/><circle cx="540" cy="520" r="150"/>'
               '<circle cx="750" cy="580" r="130"/><circle cx="430" cy="690" r="110"/><circle cx="650" cy="690" r="110"/></g>'
               '<g fill="#fff7e8"><circle cx="400" cy="900" r="14"/><circle cx="420" cy="850" r="24"/><circle cx="330" cy="580" r="124"/><circle cx="540" cy="520" r="144"/><circle cx="750" cy="580" r="124"/><circle cx="430" cy="690" r="104"/><circle cx="650" cy="690" r="104"/></g>'
               f'<g transform="translate(470 590) scale(0.6)">{chars.render(n["type"], "nxt")}</g>'
               '<text x="760" y="640" text-anchor="middle" class="t-nun" font-size="190" fill="#c4572f">?</text>'
               f'<rect x="340" y="935" width="400" height="76" rx="38" fill="#fff7e8" stroke="#5b3a24" stroke-width="6"/><text x="540" y="990" text-anchor="middle" class="t-play" font-size="48" fill="#5b3a24">{html.escape(n["label"])}</text></g>')
    chip = ep["chip"]
    chipw = max(300, int(len(chip) * 17 + 70))
    chipx = 540 - chipw // 2 + 120
    story = (STORY_TMPL
             .replace("__TOTAL__", str(timing["TOTAL"]))
             .replace("__BG__", BACKGROUNDS[ep.get("bg", "meadow")])
             .replace("__PROPS__", BOP + NOTES + (winter.PROPS if ep.get("bg") == "winter" else "") + (sea.senses() if ep.get("bg") == "sea" else "") + ep.get("props_svg", ""))
             .replace("__CHARS__", char_svg)
             .replace("__CHIPX__", str(chipx)).replace("__CHIPW__", str(chipw)).replace("__CHIPCX__", str(chipx + chipw // 2)).replace("__CHIP__", html.escape(chip))
             .replace("__AVATAR__", avatar_svg()).replace("__METER__", meter).replace("__PANELS__", panels).replace("__QUIZ__", quiz).replace("__NEXT__", nxt)
             .replace("__T__", json.dumps(timing["T"])).replace("__D__", json.dumps(timing["D"]))
             .replace("__CHARLIST__", json.dumps(char_list))
             .replace("__W__", json.dumps({k: v["words"] for k, v in timing["lines"].items()}, ensure_ascii=False))
             .replace("__TIMELINE__", ep["_timeline"]))
    open(os.path.join(d, "compositions", "story.html"), "w", encoding="utf-8").write(story)
    chunks = caption_chunks(ep, timing)
    open(os.path.join(d, "compositions", "captions.html"), "w", encoding="utf-8").write(captions_html(chunks, timing))
    json.dump(chunks, open(os.path.join(ep["_dir"], "captions.json"), "w", encoding="utf-8"), ensure_ascii=False)
    total = timing["TOTAL"]
    index = f'''<!doctype html>
<html lang="vi"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>*{{margin:0;padding:0;box-sizing:border-box}}html,body{{margin:0;width:1080px;height:1920px;overflow:hidden;background:#f7f0e1}}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-duration="{total}" data-width="1080" data-height="1920">
<div id="story" data-composition-id="story" data-composition-src="compositions/story.html" data-start="0" data-duration="{total}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
<div id="captions" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="{total}" data-track-index="2" data-track-kind="captions" data-width="1080" data-height="1920"></div>
</div><script>window.__timelines = window.__timelines || {{}}; window.__timelines["main"] = gsap.timeline({{ paused: true }});</script></body></html>
'''
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(index)
    print("compose: project written,", len(chunks), "caption chunks")


ACCENT = set("dế mèn choắt cốc kiêu căng chết trùng sinh nhiệm vụ follow bài học đáp án câu hỏi".split())


def caption_chunks(ep, timing):
    chunks = []
    for ln in ep["lines"]:
        info = timing["lines"][ln["id"]]
        cur = []
        def flush():
            nonlocal cur
            if cur:
                chunks.append({"who": ln["who"], "line": ln["id"], "start": cur[0][1], "end": cur[-1][2], "words": [w for w, _, _ in cur]})
                cur = []
        for w, s, e in info["words"]:
            if cur and (len(cur) >= 4 or s - cur[-1][2] > 0.45):
                flush()
            cur.append((w, s, e))
            if re.search(r"[.!?:;]$", w) or (w.endswith(",") and len(cur) >= 2):
                flush()
        flush()
    for i, c in enumerate(chunks):
        nxt = chunks[i + 1]["start"] if i + 1 < len(chunks) else timing["TOTAL"]
        c["end"] = round(min(max(c["end"] + 0.12, c["start"] + 0.35), nxt), 3)
        c["start"] = round(c["start"], 3)
    return chunks


def captions_html(chunks, timing):
    rows, js = [], []
    css = []
    for who, v in CAST["voices"].items():
        css.append(f'.r{who} .cap-in {{ color: {v["color"]}; -webkit-text-stroke-color: {v["stroke"]}; }}')
    for i, c in enumerate(chunks, 1):
        inner = " ".join((f"<b>{html.escape(w)}</b>" if re.sub(r"[^\wÀ-ỹ]", "", w).lower() in ACCENT else html.escape(w)) for w in c["words"])
        rows.append(f'<div id="cg{i}" class="clip cap r{c["who"]}" data-start="{c["start"]:.2f}" data-duration="{c["end"]-c["start"]:.2f}"><span id="cs{i}" class="cap-in">{inner}</span></div>')
        js.append(f'tl.fromTo("#cs{i}", {{ scale: 0.82, opacity: 0, y: 12 }}, {{ scale: 1, opacity: 1, y: 0, duration: 0.14, ease: "back.out(2.2)" }}, {c["start"]:.2f});')
    return f'''<template>
<style>
#root {{ position: absolute; inset: 0; }}
.cap {{ position: absolute; left: 0; right: 0; top: 1130px; height: 200px; display: flex; align-items: center; justify-content: center; text-align: center; padding: 0 70px; }}
.cap-in {{ display: inline-block; font-family: "Nunito", sans-serif; font-weight: 900; font-size: 72px; line-height: 1.12; color: #fff7e8; -webkit-text-stroke: 14px #5b3a24; paint-order: stroke fill; letter-spacing: 0.01em; }}
.cap-in b {{ color: #ffd84d; font-weight: 900; }}
{chr(10).join(css)}
</style>
<div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
{chr(10).join(rows)}
</div>
<script>
const tl = gsap.timeline({{ paused: true }});
{chr(10).join(js)}
window.__timelines["captions"] = tl;
</script>
</template>
'''


# ----------------------------------------------------------------------------- render
def step_render(ep):
    d = os.path.join(ep["_dir"], "project")
    out = os.path.join(ep["_dir"], "raw_video.mp4")
    sh(f'cd "{d}" && npx --yes {HF} render -o "{out}" --skill=hyperframes 2>&1 | grep -E "complete|rror|MB" | tail -4', executable="/bin/zsh")
    print("render:", out, round(dur(out), 2), "s")


def step_snap(ep, times):
    d = os.path.join(ep["_dir"], "project")
    r = subprocess.run(f'cd "{d}" && npx --yes {HF} snapshot --at {times} 2>&1 | grep -E "contact-sheet|rror"', shell=True, capture_output=True, text=True, executable="/bin/zsh")
    print(r.stdout.strip())


def step_check(ep):
    d = os.path.join(ep["_dir"], "project")
    r = subprocess.run(f'cd "{d}" && npx --yes {HF} check --json 2>/dev/null', shell=True, capture_output=True, text=True, executable="/bin/zsh")
    t = r.stdout; j = json.loads(t[t.find("{"):])
    print("check ok:", j["ok"], {k: (j[k].get("errorCount"), j[k].get("warningCount")) for k in ("lint", "runtime", "layout", "contrast", "craft")})
    for k in ("lint", "runtime", "layout"):
        for f in j[k]["findings"]:
            if f["severity"] == "error":
                print("  ERROR", k, f["code"], f.get("time"), f.get("selector"), "|", (f.get("text") or "")[:50])


# ----------------------------------------------------------------------------- audio mix
def step_mix(ep):
    timing = load_timing(ep)
    total = timing["TOTAL"]
    inputs, filters, vlabels, mlabels, slabels = [], [], [], [], []
    n = 0

    def add(path):
        nonlocal n
        inputs.append(f'-i "{path}"'); n += 1
        return n - 1

    for ln in ep["lines"]:
        info = timing["lines"][ln["id"]]
        i = add(info["file"])
        start = max(0.0, info["fs"] - 0.03)
        at_ms = int(max(0, (timing["T"][ln["id"]] - 0.03)) * 1000)
        fx = CAST["voices"][ln["who"]].get("fx", "")
        vol = ln.get("vol", 1.0)
        chain = f"atrim=start={start:.3f},asetpts=PTS-STARTPTS,highpass=f=80" + (f",{fx}" if fx else "") + f",volume={info.get('gain', 0):.2f}dB,volume={vol},adelay={at_ms}|{at_ms}"
        filters.append(f"[{i}:a]{chain}[v{i}]"); vlabels.append(f"[v{i}]")
    if ep.get("score"):
        sj = json.load(open(os.path.join(ep["_dir"], "score.json")))
        i = add(sj["file"])
        mv = ep["score"].get("volume", 0.5)
        filters.append(f"[{i}:a]atrim=0:{total},asetpts=PTS-STARTPTS,afade=t=in:d=0.4,afade=t=out:st={max(0,total-1.2):.2f}:d=1.2,volume={mv}[m{i}]")
        mlabels.append(f"[m{i}]")
    for cue in ep.get("music", []):
        name, a, b, vol, off = cue[0], ref(cue[1], timing), ref(cue[2], timing), cue[3], cue[4] if len(cue) > 4 else 0
        i = add(os.path.join(ROOT, "assets", "music", name + ".mp3"))
        length = max(0.5, b - a)
        fi, fo = (cue[5] if len(cue) > 5 else 0.6), (cue[6] if len(cue) > 6 else 1.0)
        filters.append(f"[{i}:a]atrim=start={off:.2f}:end={off+length:.2f},asetpts=PTS-STARTPTS,afade=t=in:d={fi},afade=t=out:st={max(0,length-fo):.2f}:d={fo},volume={vol},adelay={int(a*1000)}|{int(a*1000)}[m{i}]")
        mlabels.append(f"[m{i}]")
    for sf in ep.get("sfx", []):
        name, t, vol = sf[0], ref(sf[1], timing) + (sf[2] if len(sf) > 2 else 0), sf[3] if len(sf) > 3 else 1.0
        i = add(os.path.join(ROOT, "assets", "sfx", name + ".mp3"))
        filters.append(f"[{i}:a]volume={vol},adelay={int(max(0,t)*1000)}|{int(max(0,t)*1000)}[s{i}]"); slabels.append(f"[s{i}]")
    fc = ";".join(filters)
    fc += f";{''.join(vlabels)}amix=inputs={len(vlabels)}:normalize=0:duration=longest[vbus]"
    fc += ";[vbus]asplit=2[vout][vsc]"
    if mlabels:
        fc += f";{''.join(mlabels)}amix=inputs={len(mlabels)}:normalize=0:duration=longest[mbus]"
        fc += ";[mbus][vsc]sidechaincompress=threshold=0.015:ratio=9:attack=12:release=500:makeup=1[mduck]"
    else:
        fc += ";[vsc]anullsink" if False else ""
    fc += f";{''.join(slabels)}amix=inputs={len(slabels)}:normalize=0:duration=longest[sbus]" if slabels else ""
    mix_in = ["[vout]"] + (["[mduck]"] if mlabels else []) + (["[sbus]"] if slabels else [])
    fc += f";{''.join(mix_in)}amix=inputs={len(mix_in)}:normalize=0:duration=longest,atrim=0:{total},apad=whole_dur={total},alimiter=limit=0.97[out]"
    out = os.path.join(ep["_dir"], "mix.m4a")
    pre = os.path.join(ep["_dir"], "mix_pre.wav")
    fcpath = os.path.join(ep["_dir"], "mix.filter")
    open(fcpath, "w").write(fc)
    sh(f'ffmpeg -y -loglevel error {" ".join(inputs)} -/filter_complex "{fcpath}" -map "[out]" -ar 44100 "{pre}"')
    # two-pass loudness normalisation to -14 LUFS / -1.5 dBTP
    meas = subprocess.run(f'ffmpeg -hide_banner -i "{pre}" -af loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json -f null - 2>&1', shell=True, capture_output=True, text=True).stdout
    j = json.loads(meas[meas.rindex("{"):meas.rindex("}") + 1])
    ln = (f"loudnorm=I=-14:TP=-1.5:LRA=9:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:"
          f"measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    sh(f'ffmpeg -y -loglevel error -i "{pre}" -af "{ln}" -c:a aac -b:a 192k -ar 44100 -ac 2 "{out}"')
    print("mix:", out, round(dur(out), 2), "s")


# ----------------------------------------------------------------------------- exports
def srt_ts(x):
    ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def step_export(ep):
    timing = load_timing(ep)
    chunks = json.load(open(os.path.join(ep["_dir"], "captions.json"), encoding="utf-8"))
    base = f'nguvan12_cs6-{ep["id"]}-{ep["slug"]}'
    out = os.path.join(ROOT, "out", ep["id"]); os.makedirs(out, exist_ok=True)
    raw, mix = os.path.join(ep["_dir"], "raw_video.mp4"), os.path.join(ep["_dir"], "mix.m4a")
    v916 = os.path.join(out, f"{base}_9x16_v1.mp4")
    sh(f'ffmpeg -y -loglevel error -i "{raw}" -i "{mix}" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -movflags +faststart -c:a copy -shortest "{v916}"')
    v45 = os.path.join(out, f"{base}_4x5_v1.mp4")
    sh(f'ffmpeg -y -loglevel error -i "{v916}" -filter_complex "[0:v]split[a][b];[a]scale=1080:1350:force_original_aspect_ratio=increase,crop=1080:1350,boxblur=30:5[bg];[b]scale=-2:1350[fg];[bg][fg]overlay=(W-w)/2:0,format=yuv420p[v]" -map "[v]" -map 0:a -c:v libx264 -preset slow -crf 24 -movflags +faststart -c:a copy "{v45}"')
    t = ref(ep.get("thumb_at", "a2@0.5"), timing)
    sh(f'ffmpeg -y -loglevel error -ss {t:.2f} -i "{v916}" -frames:v 1 -q:v 3 "{os.path.join(out, base + "_9x16_v1_thumb.jpg")}"')
    sh(f'ffmpeg -y -loglevel error -ss {t:.2f} -i "{v45}" -frames:v 1 -q:v 3 "{os.path.join(out, base + "_4x5_v1_thumb.jpg")}"')
    srt = "\n".join(f"{i}\n{srt_ts(c['start'])} --> {srt_ts(c['end'])}\n{' '.join(c['words'])}\n" for i, c in enumerate(chunks, 1))
    for r in ("9x16", "4x5"):
        open(os.path.join(out, f"{base}_{r}_v1.srt"), "w", encoding="utf-8").write(srt)
    meta = {k: ep.get(k) for k in ("id", "n", "slug", "title", "description", "hashtags", "pinned", "chip")}
    meta["quiz"] = ep.get("quiz"); meta["duration"] = round(dur(v916), 2); meta["files"] = sorted(os.listdir(out))
    json.dump(meta, open(os.path.join(out, "meta.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    meas = subprocess.run(f'ffmpeg -hide_banner -i "{v916}" -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "I:|Peak:|LRA:" | tail -3', shell=True, capture_output=True, text=True).stdout
    print("export:", out); print(meas)
    for f in sorted(os.listdir(out)):
        print("  ", f, round(os.path.getsize(os.path.join(out, f)) / 1e6, 2), "MB")


def main():
    args = sys.argv[1:]
    if not args: sys.exit(__doc__)
    ep = load_episode(args[0])
    steps = "voice,music,compose,render,mix,export"
    snap = None
    check = False
    if "--steps" in args: steps = args[args.index("--steps") + 1]
    if "--snap" in args: snap = args[args.index("--snap") + 1]
    if "--check" in args: check = True
    steps = steps.split(",")
    if "voice" in steps: step_voice(ep)
    if "music" in steps: step_music(ep)
    if "compose" in steps: step_compose(ep)
    if check: step_check(ep)
    if snap: step_snap(ep, snap)
    if "render" in steps: step_render(ep)
    if "mix" in steps: step_mix(ep)
    if "export" in steps: step_export(ep)


if __name__ == "__main__":
    main()
