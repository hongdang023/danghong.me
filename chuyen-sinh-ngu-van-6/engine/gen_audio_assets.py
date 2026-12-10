#!/usr/bin/env python3
"""Generate the series' reusable music beds and sound effects with ElevenLabs.

Reads ELEVENLABS_API_KEY from the environment (never printed). Skips files that already exist,
so it is safe to re-run. Usage: python3 gen_audio_assets.py [music|sfx|all]
"""
import json, os, sys, time, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEY = os.environ.get("ELEVENLABS_API_KEY")
if not KEY:
    sys.exit("ELEVENLABS_API_KEY is not set")

MUSIC = {
    # name: (prompt, seconds)
    "boot_tense": ("Mysterious digital system boot underscore, soft synth pulses and glassy bleeps, low sub drone, tense but not scary, kids educational cartoon, 100 bpm, instrumental, no vocals", 60),
    "playful_quest": ("Light playful comedic underscore for a kids cartoon, pizzicato strings, marimba and ukulele, bouncy walking bass, curious mood, 112 bpm, instrumental, no vocals", 60),
    "dread_build": ("Slowly building suspense cue for a cartoon, low heartbeat drum, rising tremolo strings and a riser, escalating tension that ends on a big impact hit, instrumental, no vocals", 60),
    "sad_piano": ("Gentle melancholic solo piano with a soft string pad, slow and tender, bittersweet and hopeful ending, children's story, 70 bpm, instrumental, no vocals", 60),
    "epic_heroic": ("Heroic epic cue for a family cartoon, taiko drums, brass fanfare and strings, courageous and triumphant, Vietnamese legend feel with subtle bamboo flute, 120 bpm, instrumental, no vocals", 60),
    "outro_upbeat": ("Bright upbeat teaser outro for a short video series, light pizzicato, handclaps and glockenspiel, curious cliffhanger feel, 118 bpm, instrumental, no vocals", 30),
}

# Per-work music palettes (one mood per tác phẩm). Generate a work with: gen_audio_assets.py works m1
WORK_MUSIC = {
    # m1 · Bài học đường đời đầu tiên: kịch tính
    "m1_theme": ("Dramatic yet playful orchestral theme, swaggering brass and mischievous pizzicato strings, an arrogant comedic strut that hints at coming trouble, children's literary cartoon, 105 bpm, instrumental, no vocals", 60),
    "m1_tension": ("Tense dramatic orchestral build, tremolo strings, timpani heartbeat and rising brass stabs, escalating danger, ending on a sharp climax hit, instrumental, no vocals", 45),
    "m1_tragedy": ("Tragic mournful solo cello and violin with slow piano, regret and sorrow, emotional and tender, 60 bpm, instrumental, no vocals", 60),
    "m1_resolve": ("Reflective solemn strings and soft piano resolving gently with a hopeful lesson-learned feeling, 70 bpm, instrumental, no vocals", 45),
    # m2 · Cô bé bán diêm: buồn, giá lạnh
    "m2_theme": ("Lonely winter night, music box and celesta with soft falling-snow piano, fragile and sad, children's tragedy, 66 bpm, instrumental, no vocals", 60),
    "m2_warm": ("Warm glowing vision, gentle harp and strings swelling with tender hope, a dream of comfort, 72 bpm, instrumental, no vocals", 45),
    "m2_sorrow": ("Slow bittersweet piano with a soft choir pad, quiet farewell and compassion, 58 bpm, instrumental, no vocals", 60),
    "m2_resolve": ("Solemn reflective cello and piano, a gentle call for compassion, 64 bpm, instrumental, no vocals", 45),
    # m3 · Cô Tô: thanh bình, tươi sáng
    "m3_theme": ("Serene morning at sea, acoustic guitar and Vietnamese bamboo flute with gentle wave rhythm, bright and peaceful, 84 bpm, instrumental, no vocals", 60),
    "m3_sunrise": ("Sunrise over the ocean, warm strings slowly swelling with glockenspiel sparkle, awe and beauty, 76 bpm, instrumental, no vocals", 60),
    "m3_life": ("Light folk island life, dan tranh zither and soft percussion, cheerful and calm, 96 bpm, instrumental, no vocals", 45),
    "m3_resolve": ("Gentle contented outro, flute and guitar, warm and thankful, 80 bpm, instrumental, no vocals", 45),
    # m4 · Thánh Gióng: hào hùng
    "m4_theme": ("Heroic Vietnamese legend, taiko drums, brass fanfare and bamboo flute with dan tranh, courageous and rising, 110 bpm, instrumental, no vocals", 60),
    "m4_battle": ("Fierce epic battle cue, pounding taiko, brass stabs and driving strings, intense and triumphant, 140 bpm, instrumental, no vocals", 60),
    "m4_ascend": ("Majestic ascension, soaring strings and wordless choir swelling to heaven, noble and moving, 80 bpm, instrumental, no vocals", 60),
    "m4_resolve": ("Proud solemn outro with horns and strings, patriotic and warm, 84 bpm, instrumental, no vocals", 45),
    # m5 · Sơn Tinh, Thủy Tinh: thần thoại hùng tráng
    "m5_mountain": ("Majestic mountain god theme, deep earth drums, low horns and gongs, steadfast and powerful, 90 bpm, instrumental, no vocals", 60),
    "m5_flood": ("Stormy flood god theme, roaring water textures, pounding drums and choir stabs, wrathful and wild, 120 bpm, instrumental, no vocals", 60),
    "m5_resolve": ("Epic mythic resolution, drums fading to calm strings and flute, the eternal struggle against floods, 80 bpm, instrumental, no vocals", 45),
    # m6 · Thạch Sanh: cổ tích phiêu lưu
    "m6_theme": ("Vietnamese folk fairytale adventure, dan bau and bamboo flute with light percussion, warm and hopeful, 100 bpm, instrumental, no vocals", 60),
    "m6_danger": ("Ominous lair cue, low strings, gongs and slow drums, creeping danger of a monster, 70 bpm, instrumental, no vocals", 45),
    "m6_magic": ("Magical healing music, harp glissandi and soft celesta with dan tranh, wonder and kindness, 76 bpm, instrumental, no vocals", 60),
    "m6_resolve": ("Joyful triumphant folk outro, flute, dan bau and drums, the good wins, 108 bpm, instrumental, no vocals", 45),
}

SFX = {
    # name: (prompt, seconds)
    "system_alert": ("Futuristic game system warning alert, two descending digital beeps with a short glitch, clean, no music", 1.8),
    "ui_beep": ("Short soft UI notification blip, two quick high tones, clean game interface sound", 0.8),
    "ui_panel": ("Game UI panel sliding in with a light whoosh and soft click", 1.0),
    "pop": ("Cute cartoon pop sound, bubble pop, short and dry", 0.5),
    "boing": ("Cartoon spring boing, comedic, short", 0.9),
    "whoosh": ("Fast airy whoosh, cartoon movement, no music", 0.8),
    "thud": ("Heavy soft thud impact, cartoon, short low body hit", 0.8),
    "bonk": ("Cartoon bonk hit with a quick comedic wobble, dry, no music", 1.0),
    "peck": ("Sharp bird beak peck impact with a cartoon bonk, loud and punchy", 1.0),
    "cough": ("Weak raspy cough of a sick small person, two short coughs, dry", 1.2),
    "glitch": ("Digital glitch stutter, short, harsh, game error", 1.0),
    "fail_sting": ("Mission failed sting, low descending tone with a dull thud, game over, short", 2.0),
    "success_jingle": ("Mission complete success jingle, short bright ascending chime arpeggio, game reward", 2.0),
    "heartbeat": ("Slow deep heartbeat, two thumps, close and dry", 1.5),
    "riser": ("Tension riser sweeping upward ending abruptly, cinematic, 3 seconds", 3.0),
    "impact_boom": ("Big cinematic impact boom with a low sub drop and short tail", 2.0),
    "fire": ("Short burst of flames, fire whoosh like a dragon breath, cartoon", 1.5),
    "metal_clang": ("Metal sword clang, heroic, short with ringing tail", 1.2),
    "magic_chime": ("Magical shimmering chime sparkle, fairy dust, short", 1.5),
    "tick": ("Soft clock tick, single tick, dry", 0.5),
    "quiz_ding": ("Quiz show question sting, curious two note rising marimba, short", 1.5),
    "follow_pop": ("Bright pop with a tiny sparkle, button tap confirmation", 1.0),
    "rain_loop": ("Soft rain and cold wind ambience, night in a winter street, no music", 6.0),
    "wave": ("Gentle sea waves washing on shore, calm morning ambience, no music", 6.0),
    "wind_cold": ("Cold winter wind howl, lonely, no music", 5.0),
    "water_rush": ("Roaring flood water rushing, powerful, dramatic", 4.0),
    "rumble": ("Deep earth rumble, mountain rising from the ground, dramatic", 3.0),
    "thunder": ("Thunder crack with rolling tail, dramatic", 3.0),
    "eagle": ("Giant eagle screech with wing flaps, cartoon fantasy", 2.0),
    "sparkle_wish": ("Warm magical glow with a soft choir pad, wishful and tender, short", 3.0),
}


def post(path, payload):
    req = urllib.request.Request(
        "https://api.elevenlabs.io" + path, data=json.dumps(payload).encode(),
        headers={"xi-api-key": KEY, "Content-Type": "application/json"}, method="POST")
    with urllib.request.urlopen(req, timeout=300) as r:
        return r.read()


def gen(kind, name, prompt, secs):
    out = os.path.join(ROOT, "assets", kind, f"{name}.mp3")
    if os.path.exists(out) and os.path.getsize(out) > 2000:
        return "skip"
    for attempt in range(3):
        try:
            if kind == "music":
                data = post("/v1/music?output_format=mp3_44100_128",
                            {"prompt": prompt, "music_length_ms": int(secs * 1000), "force_instrumental": True})
            else:
                data = post("/v1/sound-generation?output_format=mp3_44100_128",
                            {"text": prompt, "duration_seconds": secs, "prompt_influence": 0.5})
            open(out, "wb").write(data)
            return f"ok {len(data)//1024} KB"
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:200]
            if e.code in (429, 500, 502, 503):
                time.sleep(4 * (attempt + 1)); continue
            return f"HTTP {e.code} {msg}"
        except Exception as e:
            time.sleep(3)
    return "failed"


if __name__ == "__main__":
    what = sys.argv[1] if len(sys.argv) > 1 else "all"
    if what in ("music", "all"):
        for n, (p, s) in MUSIC.items():
            print("music", n, gen("music", n, p, s), flush=True)
    if what == "works":
        prefix = sys.argv[2] if len(sys.argv) > 2 else ""
        for n, (p, sec) in WORK_MUSIC.items():
            if n.startswith(prefix):
                print("music", n, gen("music", n, p, sec), flush=True)
    if what in ("sfx", "all"):
        for n, (p, s) in SFX.items():
            print("sfx", n, gen("sfx", n, p, s), flush=True)
