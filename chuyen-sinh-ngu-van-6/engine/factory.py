#!/usr/bin/env python3
"""Tạo episode.json + timeline.js từ một kịch bản gọn (scripts/eNN.json).
Chạy: python3 engine/factory.py scripts/e10.json
Nhà máy lo: hook (cảnh báo), nhiệm vụ, nhép miệng, bài học, câu hỏi, 'tập sau', nhạc kho, SFX chuẩn.
Kịch bản chỉ cần: nhân vật, lời thoại, các động tác riêng (beats, viết bằng JS ngắn) và nội dung bài học/câu hỏi."""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = "/Users/danghong/Documents/Game/Con Rong Chau Tien/public/music/"
TRACK = {k: M + k + ".mp3" for k in "intro plain theme farewell water mountain dragon festival birth creator fairy finale".split()}
BASE = json.load(open(os.path.join(ROOT, "episodes", "e01", "episode.json"), encoding="utf-8"))

def line(i, who, text, gap=None):
    d = {"id": i, "who": who, "text": text}
    if gap is not None: d["gap"] = gap
    return d

def build(sp):
    e = dict(BASE)
    hero = dict(sp["hero"]); hero.update(id="hero", show=False)
    chars = [{"id": "tron", "type": "tron", "x": 540, "y": 900, "scale": 0.62}, hero] + sp.get("chars", [])
    e.update(id=sp["id"], n=sp["n"], slug=sp["slug"], chip=f"Tập {sp['n']} · {sp['chip']}", bg=sp.get("bg", "meadow"), use_head=True,
             title=sp["title"],
             description=f"Hoạt hình ngắn về {sp['work']} (Ngữ văn {sp['grade']}), nhìn từ {sp['pov']}. Có câu hỏi kiểm tra nhanh cuối video. Một số lời thoại được dựng lại cho hoạt hình. Giọng đọc và nhạc được tạo bằng AI. Thêm bài chia sẻ tại nguvan12.com",
             hashtags=["#ngữvăn", "#" + sp["tag"], f"#ngữvăn{sp['grade']}", "#họcvăn"],
             pinned=f"Đáp án: {sp['quiz']['answer']}. {sp['answer_note']} Bạn chọn đáp án nào? Thêm bài chia sẻ tại nguvan12.com")
    if sp.get("props_svg"): e["props_svg"] = sp["props_svg"]
    e["chars"] = chars
    e["meter"] = {"id": "k", "label": sp["meter"]["label"], "color": sp["meter"].get("color", "#ff8e5a")}
    a, q, ls = sp["alert"], sp["quest"], sp["lesson"]
    e["panels"] = [
        {"id": "alert", "kind": "alert", "header": "CẢNH BÁO HỆ THỐNG", "h": 300, "lines": [{"t": "Bạn vừa trùng sinh thành", "s": 42, "dy": 125}, {"t": a["name"], "s": a.get("size", 84), "dy": 215, "c": "#ffd84d"}, {"t": a["sub"], "s": 34, "dy": 272, "c": "#ff9a9a"}]},
        {"id": "quest", "kind": "quest", "header": "NHIỆM VỤ MỚI", "h": 250, "lines": [{"t": q["title"], "s": q.get("size", 76), "dy": 150}, {"t": q["sub"], "s": 36, "dy": 215, "c": "#ff9a9a"}]},
        {"id": "lesson", "kind": "info", "header": "BÀI HỌC", "h": 300, "lines": [{"id": "l1", "t": ls[0], "s": 80, "dy": 150, "c": "#ffd84d"}, {"id": "l2", "t": ls[1], "s": 54, "dy": 218}, {"id": "l3", "t": ls[2], "s": 54, "dy": 280, "c": "#ff9a9a"}]}]
    e["quiz"] = {"q": sp["quiz"]["q"], "opts": sp["quiz"]["opts"], "answer": sp["quiz"]["answer"]}
    e["next"] = sp["next"]
    S = sp.get("sys", "SYS2")
    L = [line("H1", S, f"Cảnh báo! Bạn là {sp['alert']['say']}. {sp['alert']['say2']}", 0.35), line("H2", S, f"Nhiệm vụ: {q['say']}", 0.4)]
    L += [line(x["id"], x["who"], x["text"], x.get("gap")) for x in sp["story"]]
    L += [line("L", S, "Bài học: " + sp["lesson_say"], 0.5), line("Q", S, "Câu hỏi nhanh: " + sp["quiz"]["say"], 0.25)]
    for k, o in zip("ABC", sp["quiz"]["opts_say"]): L.append(line("Q" + k, S, f"{k}: {o}", 0.2 if k != "C" else 0.45))
    L.append(line("X", S, f"Đáp án ở bình luận ghim. {sp['next_say']}"))
    e["lines"] = L
    # music from store: boot, one track per story segment, lesson, quiz, outro
    secs, kho, prev = [{"name": "boot", "to": "H2@1.0"}], [{"file": TRACK["intro"]}], "H2@1.0"
    for m in sp["music"]:
        secs.append({"name": m["name"], "to": m["to"]}); kho.append({"file": TRACK[m["track"]], "ss": m.get("ss", 0)})
    secs += [{"name": "lesson", "to": "Q"}, {"name": "quiz", "to": "X"}, {"name": "outro", "to": "end"}]
    kho += [{"file": TRACK["water"], "ss": 30}, {"file": TRACK["intro"], "ss": 30}, {"file": TRACK["farewell"], "ss": 50}]
    for s in secs: s["styles"] = []; s["neg"] = []
    e["score"] = {"volume": 0.5, "sections": secs, "kho": kho}
    first = sp["story"][0]["id"]
    e["sfx"] = [["system_alert", "H1", 0, 0.5], ["ui_panel", "H2", -0.05, 0.5], ["pop", "H1@1.0", 0.55, 0.5], ["ui_panel", "L", -0.05, 0.5], ["quiz_ding", "Q", -0.2, 0.6], ["follow_pop", "X@1.0", -0.9, 0.7]] + sp.get("sfx", [])
    e["thumb_at"] = sp.get("thumb", first + "@0.5")
    # timeline
    talkers = [x for x in sp["story"] if x["who"] not in ("SYS2", "SYS")]
    js = [f'    const morph = MORPH("H1", {sp["hero"]["scale"]});', '    S("#m-k-fill", { attr: { width: 20 } }, 0);',
          '    pin("quest", T.H2 - 0.05); fade("#m-k", T.H2 + 0.15); pout("quest", at("H2", 1) + 0.9);']
    for x in talkers:
        cid = x.get("char", "hero")
        js.append(f'    st("{cid}", "eo", "ms", T.{x["id"]} - 0.1); talk("{cid}", T.{x["id"]}, at("{x["id"]}", 1), "mo", "ms");')
    for c in sp.get("chars", []):
        if c.get("enter"):
            ln_, x_, y_ = c["enter"]; js.append(f'    tl.to("#{c["id"]}", {{ x: {x_}, y: {y_}, duration: 1.0, ease: "power1.out" }}, T.{ln_} - 0.3);')
        if c.get("exit"):
            js.append(f'    tl.to("#{c["id"]}", {{ opacity: 0, duration: 0.4 }}, T.{c["exit"]});')
    for ln_, pct in sp.get("meter_steps", []): js.append(f'    meter("k", {pct}, T.{ln_}, 0.8);')
    pk = sp.get("peak")
    if pk:
        js.append(f'    cam(1.12, T.{pk} - 1.6, 1.6, "power1.in"); tl.to("#flash", {{ opacity: 0.9, duration: 0.06 }}, T.{pk}); tl.to("#flash", {{ opacity: 0, duration: 0.6 }}, T.{pk} + 0.06); shake("#art", T.{pk}, 14, 16); cam(1.0, T.{pk} + 0.1, 0.8, "power2.out"); meter("k", 100, T.{pk}, 0.8, "#ff3b3b"); tl.to("#rage", {{ opacity: 0.3, duration: 0.08, yoyo: true, repeat: 3 }}, T.{pk});')
    js.append(sp.get("beats", ""))
    k = sp["lesson_keys"]
    js += [f'    pin("lesson", T.L - 0.05); fade("#p-lesson-l1", wt("L", "{k[0]}"), 1, 0.2); fade("#p-lesson-l2", wt("L", "{k[1]}"), 1, 0.2); fade("#p-lesson-l3", wt("L", "{k[2]}"), 1, 0.2);',
           '    pout("lesson", at("L", 1) + 0.05); fade("#m-k", at("L", 1), 0, 0.3);',
           '    QUIZ("Q", "QA", "QB", "QC");', f'    NEXT("X", "{sp["next_key"]}", "#hero");']
    d = os.path.join(ROOT, "episodes", sp["id"]); os.makedirs(d, exist_ok=True)
    json.dump(e, open(os.path.join(d, "episode.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    open(os.path.join(d, "timeline.js"), "w", encoding="utf-8").write("\n".join(js) + "\n")
    print("factory:", sp["id"], len(L), "lines")

if __name__ == "__main__":
    for f in sys.argv[1:]: build(json.load(open(f, encoding="utf-8")))
