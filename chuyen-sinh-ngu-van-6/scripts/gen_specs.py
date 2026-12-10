import json, os
def mk(id, n, slug, chip, grade, tag, work, pov, title, note, hero, chars, meter, alert, quest, lesson, keys, lsay, quiz, nxt, nsay, nkey, story, peak, tracks, beats="", props=None, steps=None):
    ids = [x["id"] for x in story]
    pk = ids.index(peak)
    music = [{"name": "a", "to": ids[max(1, pk - 1)], "track": tracks[0]}, {"name": "peak", "to": ids[min(len(ids) - 1, pk + 1)] if pk + 1 < len(ids) else "L", "track": tracks[1]}, {"name": "end", "to": "L", "track": tracks[2]}]
    if pk == len(ids) - 1: music = [{"name": "a", "to": peak, "track": tracks[0]}, {"name": "peak", "to": "L", "track": tracks[1]}]
    sp = {"id": id, "n": n, "slug": slug, "chip": chip, "grade": grade, "tag": tag, "work": work, "pov": pov, "title": title, "answer_note": note,
          "hero": hero, "chars": chars, "meter": meter, "alert": alert, "quest": quest, "lesson": lesson, "lesson_keys": keys, "lesson_say": lsay, "quiz": quiz,
          "next": nxt, "next_say": nsay, "next_key": nkey, "story": story, "peak": peak, "music": music,
          "sfx": [["riser", peak, -2.2, 0.5], ["impact_boom", peak, 0, 0.5]], "beats": beats}
    if props: sp["props_svg"] = props
    if steps: sp["meter_steps"] = steps
    json.dump(sp, open(f"scripts/{id}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
def Q(q, say, opts, osay, ans="B"): return {"q": q, "say": say, "opts": opts, "opts_say": osay, "answer": ans}
def A(name, sub, say, say2, size=80): return {"name": name, "size": size, "sub": sub, "say": say, "say2": say2}
def QU(t, s, say, sz=70): return {"title": t, "size": sz, "sub": s, "say": say}
def ST(i, who, text, gap=None, char=None):
    d = {"id": i, "who": who, "text": text}
    if gap is not None: d["gap"] = gap
    if char: d["char"] = char
    return d
TRE = '<g id="tre" opacity="0"><g class="ln" style="stroke:#6f9a52" stroke-width="22"><path d="M840 1000 V520"/><path d="M890 1000 V430"/><path d="M940 1000 V560"/></g></g>'
# ---- e11 Ngựa sắt
mk("e11",11,"ngua-sat","Ngựa sắt",6,"ThánhGióng",'truyền thuyết "Thánh Gióng"',"ngựa sắt","Tỉnh dậy, tôi thành ngựa sắt: roi gãy rồi, Gióng làm gì?","Khi roi sắt gãy, Gióng nhổ tre đánh giặc: sức mạnh đến từ cả đất nước và nhân dân.",
 {"type":"ngua","x":420,"y":830,"scale":0.9},[{"id":"gio","type":"giong","x":900,"y":820,"scale":1.0},{"id":"giac1","type":"giac","x":-300,"y":900,"scale":0.45,"enter":["s3",150,900]},{"id":"giac2","type":"giac","x":-500,"y":930,"scale":0.45,"enter":["s3",300,930]}],
 {"label":"SỨC MẠNH"},A("NGỰA SẮT","Bạn mang người anh hùng ra trận","ngựa sắt của Gióng","Bạn mang người anh hùng ra trận."),QU("Chở Gióng ra trận","Giặc Ân đã tới sát","chở Gióng ra trận."),
 ["Sức mạnh","đến từ cả đất nước","và nhân dân."],["sức","đến","và"],"sức mạnh chiến thắng giặc đến từ cả đất nước và nhân dân.",
 Q(["Khi roi sắt gãy, Gióng nhổ tre,","điều đó cho thấy gì?"],"khi roi sắt gãy, Gióng nhổ tre đánh giặc, điều đó cho thấy gì?",["Gióng không có kiếm","Sức mạnh đến từ cả đất nước","Tre rất cứng"],["Gióng không có kiếm.","Sức mạnh đến từ cả đất nước và nhân dân.","Tre rất cứng."]),
 {"type":"tron","label":"Màn 5"},"Hết Màn 4, hẹn gặp ở Màn 5.","hẹn",
 [ST("s1","ONG","Ta là ngựa sắt, vừa rèn xong trong lò lửa. Ta sẽ chở người anh hùng ra trận!"),ST("s2","SYS2","Gióng vươn vai thành tráng sĩ, nhảy lên lưng ngựa.",0.4),ST("s3","ONG","Phi nào! Ta phun lửa, xông thẳng vào giặc Ân!"),ST("s4","SYS2","Ngựa sắt phun lửa, giặc Ân tan tác.",1.8),ST("s5","SYS2","Roi sắt gãy! Gióng nhổ tre bên đường, quật vào giặc.",1.6),ST("s6","ONG","Tre làng cũng thành vũ khí! Sức mạnh đến từ cả đất nước!")],
 "s5",["plain","theme","farewell"],
 beats='    S("#gio-armor", { opacity: 1 }, 0); S("#hero-fire", { opacity: 1 }, T.s3 + 0.4); O("#hero-fire", 0, 100);\n    ["giac1","giac2"].forEach((g,i) => tl.to("#"+g, { x: -500, rotation: -90, y: 700, duration: 0.5, ease: "power2.in" }, T.s4 + 0.3 + i*0.1));\n    tl.to("#tre", { opacity: 1, duration: 0.3 }, T.s5 + 0.3); tl.to("#tre", { rotation: 14, svgOrigin: "900 1000", duration: 0.3, yoyo: true, repeat: 3 }, T.s5 + 0.6);',props=TRE)
# ---- e12 Sơn Tinh
mk("e12",12,"son-tinh","Sơn Tinh",6,"SơnTinh",'truyền thuyết "Sơn Tinh, Thủy Tinh"',"Sơn Tinh","Tỉnh dậy, tôi thành Sơn Tinh: nước dâng cao, bạn nâng đồi cao hơn","Sơn Tinh luôn thắng Thủy Tinh: ước mơ chế ngự thiên tai, chiến thắng lũ lụt của người Việt xưa.",
 {"type":"sontinh","x":380,"y":820,"scale":0.8},[{"id":"vua","type":"vua","x":1500,"y":820,"scale":0.8,"enter":["s1",860,820],"exit":"s3"},{"id":"tt","type":"thuytinh","x":-400,"y":820,"scale":0.8,"enter":["s4",800,820]}],
 {"label":"ĐỒI NÚI"},A("SƠN TINH","Thủy Tinh sắp dâng nước đánh bạn","Sơn Tinh","Thủy Tinh sắp dâng nước đánh bạn."),QU("Giữ núi, giữ dân","Nước sắp dâng cao","giữ núi, giữ dân."),
 ["Ước mơ","chế ngự thiên tai,","chiến thắng lũ lụt."],["người","chế","chiến"],"người Việt xưa mơ ước chế ngự thiên tai, chiến thắng lũ lụt.",
 Q(["Sơn Tinh luôn thắng Thủy Tinh","thể hiện ước mơ gì?"],"việc Sơn Tinh luôn thắng Thủy Tinh thể hiện ước mơ gì?",["Lấy được công chúa","Chiến thắng lũ lụt, thiên tai","Có nhiều của quý"],["Lấy được công chúa.","Chiến thắng lũ lụt, chế ngự thiên tai.","Có nhiều của quý."]),
 {"type":"thuytinh","label":"Thủy Tinh"},"Tập sau: Thủy Tinh.","Tập",
 [ST("s1","VUA","Ai mang sính lễ đến trước, ta gả con gái cho người đó.",None,"vua"),ST("s2","HERO","Ta là Sơn Tinh, chúa vùng núi Tản Viên. Ta mang voi chín ngà, gà chín cựa, ngựa chín hồng mao."),ST("s3","SYS2","Sơn Tinh đến trước, rước công chúa về núi.",0.4),ST("s4","ONG","Ta đến chậm sao? Ta sẽ dâng nước đánh Sơn Tinh!",1.8,"tt"),ST("s5","SYS2","Nước dâng cuồn cuộn. Sơn Tinh bốc từng quả đồi, dựng thành lũy.",1.6),ST("s6","HERO","Nước dâng cao bao nhiêu, ta nâng đồi cao bấy nhiêu!")],
 "s5",["mountain","water","farewell"],steps=[["s2",25],["s4",50]])
# ---- e13 Thủy Tinh
mk("e13",13,"thuy-tinh","Thủy Tinh",6,"ThủyTinh",'truyền thuyết "Sơn Tinh, Thủy Tinh"',"Thủy Tinh","Tỉnh dậy, tôi thành Thủy Tinh: năm nào cũng dâng nước, bạn có thắng được không?","Hình ảnh Thủy Tinh dâng nước hằng năm giải thích hiện tượng lũ lụt hằng năm.",
 {"type":"thuytinh","x":380,"y":820,"scale":0.8},[],{"label":"NƯỚC LŨ"},A("THỦY TINH","Bạn đến muộn, mất cả công chúa","Thủy Tinh","Bạn đến muộn, mất cả công chúa."),QU("Giành lại công chúa","Bạn rất tức giận","giành lại công chúa."),
 ["Thần thoại","giải thích lũ lụt","hằng năm."],["người","giải","hằng"],"người xưa giải thích lũ lụt hằng năm bằng hình ảnh thần thoại.",
 Q(["Thủy Tinh dâng nước hằng năm","giải thích điều gì?"],"hình ảnh Thủy Tinh dâng nước hằng năm giải thích điều gì?",["Triều cường ban đêm","Hiện tượng lũ lụt hằng năm","Núi lở"],["Triều cường ban đêm.","Hiện tượng lũ lụt hằng năm.","Núi lở."]),
 {"type":"vua","label":"Vua Hùng"},"Tập sau: Vua Hùng.","Tập",
 [ST("s1","ONG","Ta là Thủy Tinh, chúa vùng nước thẳm. Ta đến muộn, mất cả công chúa!"),ST("s2","SYS2","Thủy Tinh tức giận, hô mưa gọi gió, dâng nước đánh Sơn Tinh.",1.8),ST("s3","ONG","Dâng lên! Nước ngập đồng ruộng, ngập cả thành!"),ST("s4","SYS2","Nhưng nước dâng cao bao nhiêu, đồi núi cũng cao lên bấy nhiêu.",0.5),ST("s5","ONG","Ta thua rồi... Năm nào ta cũng sẽ quay lại!")],
 "s3",["water","dragon","farewell"],steps=[["s1",25],["s2",55]])
# ---- e14 Vua Hùng
mk("e14",14,"vua-hung","Vua Hùng",6,"VuaHùng",'truyền thuyết "Sơn Tinh, Thủy Tinh"',"Vua Hùng","Tỉnh dậy, tôi thành Vua Hùng: hai vị thần cùng cầu hôn, bạn chọn ai?","Truyện phản ánh công cuộc trị thủy, bảo vệ mùa màng và dựng nước của cha ông.",
 {"type":"vua","x":380,"y":820,"scale":0.8},[],{"label":"ĐÊ ĐIỀU"},A("VUA HÙNG","Hai vị thần cùng cầu hôn","Vua Hùng","Hai vị thần cùng cầu hôn con gái bạn."),QU("Giữ yên bờ cõi","Nước lũ năm nào cũng về","giữ yên bờ cõi."),
 ["Trị thủy","bảo vệ mùa màng","và dựng nước."],["cha","bảo","dựng"],"cha ông trị thủy, bảo vệ mùa màng và dựng nước.",
 Q(["Truyện phản ánh","công cuộc nào của cha ông?"],"truyện phản ánh công cuộc nào của cha ông?",["Mở chợ buôn bán","Trị thủy và dựng nước","Đi buôn xa"],["Mở chợ buôn bán.","Trị thủy, bảo vệ mùa màng và dựng nước.","Đi buôn xa."]),
 {"type":"tron","label":"Màn 6"},"Hết Màn 5, hẹn gặp ở Màn 6.","hẹn",
 [ST("s1","VUA","Ta là Vua Hùng. Con gái ta đến tuổi lấy chồng, hai vị thần cùng cầu hôn."),ST("s2","VUA","Ai mang sính lễ đến trước, ta gả con gái cho người đó."),ST("s3","SYS2","Sơn Tinh đến trước. Thủy Tinh dâng nước đánh, năm nào cũng vậy.",1.8),ST("s4","VUA","Dân ta phải đắp đê, giữ ruộng, giữ làng!",1.6),ST("s5","VUA","Ta cùng dân trị thủy, dựng nước.")],
 "s4",["mountain","water","farewell"],steps=[["s2",30],["s3",60]])
# ---- e15 Thạch Sanh
mk("e15",15,"thach-sanh","Thạch Sanh",6,"ThạchSanh",'truyện cổ tích "Thạch Sanh"',"Thạch Sanh","Tỉnh dậy, tôi thành Thạch Sanh: bạn có dám canh miếu thay anh?","Chiến thắng của Thạch Sanh gửi gắm ước mơ cái thiện thắng cái ác.",
 {"type":"sanh","x":420,"y":830,"scale":0.8},[{"id":"lt","type":"lythong","x":1500,"y":830,"scale":0.8,"enter":["s2",900,830],"exit":"s3"},{"id":"cm","type":"chan","x":1500,"y":830,"scale":1.0,"enter":["s3",900,830]}],
 {"label":"DŨNG KHÍ"},A("THẠCH SANH","Bạn nghèo nhưng hiền lành","Thạch Sanh","Bạn sống dưới gốc đa, nghèo nhưng hiền lành."),QU("Trừ hại cho dân","Chằn tinh đang chờ trong miếu","trừ hại cho dân."),
 ["Ở hiền","gặp lành,","cái thiện thắng cái ác."],["ở","gặp","cái"],"ở hiền gặp lành, cái thiện thắng cái ác.",
 Q(["Chiến thắng của Thạch Sanh","gửi gắm ước mơ gì?"],"chiến thắng của Thạch Sanh gửi gắm ước mơ gì?",["Được làm vua","Cái thiện thắng cái ác","Có nhiều phép thuật"],["Được làm vua.","Cái thiện thắng cái ác.","Có nhiều phép thuật."]),
 {"type":"lythong","label":"Lý Thông"},"Tập sau: Lý Thông.","Tập",
 [ST("s1","HERO","Ta là Thạch Sanh, sống dưới gốc đa. Ta nghèo nhưng hiền lành."),ST("s2","GIAN","Anh Sanh ơi, đi canh miếu thờ thay em nhé!",None,"lt"),ST("s3","SYS2","Trong miếu có chằn tinh ăn thịt người. Thạch Sanh dũng cảm ra tay.",1.8),ST("s4","HERO","Ta không sợ ngươi! Ta sẽ trừ hại cho dân!",1.6),ST("s5","SYS2","Chằn tinh chết. Thạch Sanh còn diệt đại bàng, cứu công chúa."),ST("s6","HERO","Ta sống ngay thẳng, cái thiện sẽ thắng cái ác.")],
 "s4",["fairy","theme","farewell"],steps=[["s2",25],["s3",55]])
# ---- e16 Lý Thông
mk("e16",16,"ly-thong","Lý Thông",6,"LýThông",'truyện cổ tích "Thạch Sanh"',"Lý Thông","Tỉnh dậy, tôi thành Lý Thông: tham lam có được lợi không?","Kết cục của Lý Thông: kẻ gian ác, tham lam sẽ bị trừng phạt.",
 {"type":"lythong","x":420,"y":830,"scale":0.8},[],{"label":"THAM LAM"},A("LÝ THÔNG","Bạn kết nghĩa chỉ để lợi dụng","Lý Thông","Bạn kết nghĩa anh em chỉ để lợi dụng."),QU("Cướp công","Đừng để bị lộ","cướp công mà không bị lộ."),
 ["Gian ác,","tham lam","bị trừng phạt."],["kẻ","tham","bị"],"kẻ gian ác, tham lam sẽ bị trừng phạt.",
 Q(["Kết cục của Lý Thông","cho thấy điều gì?"],"kết cục của Lý Thông cho thấy điều gì?",["Phép lạ có thật","Kẻ gian ác bị trừng phạt","Lý Thông kém may mắn"],["Phép lạ có thật.","Kẻ gian ác, tham lam bị trừng phạt.","Lý Thông kém may mắn."]),
 {"type":"congchua","label":"Công chúa"},"Tập sau: Công chúa.","Tập",
 [ST("s1","GIAN","Ta là Lý Thông. Ta kết nghĩa với Thạch Sanh, chỉ để lợi dụng."),ST("s2","GIAN","Đến lượt ta nộp mạng cho chằn tinh? Ta lừa Thạch Sanh đi thay!"),ST("s3","SYS2","Thạch Sanh giết chằn tinh. Lý Thông cướp công, nhận mình là người diệt chằn tinh.",0.4),ST("s4","GIAN","Công lao này là của ta! Ta sẽ làm quan to!",1.8),ST("s5","SYS2","Sự thật bị phơi bày. Lý Thông bị sét đánh, hóa thành bọ hung.",1.6),ST("s6","GIAN","Ta tham lam, gian ác, nên mới ra nông nỗi này.")],
 "s5",["plain","dragon","farewell"],steps=[["s2",30],["s4",70]])
# ---- e17 Công chúa
mk("e17",17,"cong-chua","Công chúa",6,"ThạchSanh",'truyện cổ tích "Thạch Sanh"',"công chúa","Tỉnh dậy, tôi thành công chúa: bạn bị câm, ai giải oan cho bạn?","Tiếng đàn thần giải oan và chữa câm: công lý và lòng nhân hậu chiến thắng.",
 {"type":"congchua","x":420,"y":830,"scale":0.8},[],{"label":"TIẾNG NÓI"},A("CÔNG CHÚA","Bạn bị câm, không nói được lời nào","công chúa","Bạn bị câm, không nói được lời nào."),QU("Tìm lại tiếng nói","Có tiếng đàn vang lên","tìm lại tiếng nói."),
 ["Tiếng đàn","giải oan,","tượng trưng công lý."],["tiếng","giải","công"],"tiếng đàn thần giải oan, tượng trưng công lý và lòng nhân hậu.",
 Q(["Tiếng đàn thần giải oan,","chữa câm tượng trưng gì?"],"tiếng đàn thần giải oan và chữa câm tượng trưng điều gì?",["Nhạc hay","Công lý và lòng nhân hậu","Công chúa thích đàn"],["Nhạc hay.","Công lý, cái thiện và lòng nhân hậu.","Công chúa thích đàn."]),
 {"type":"chan","label":"Chằn tinh"},"Tập sau: Chằn tinh.","Tập",
 [ST("s1","NU","Ta là công chúa. Ta bị câm, không nói được lời nào."),ST("s2","SYS2","Thạch Sanh gảy đàn thần trong ngục. Tiếng đàn kể lại nỗi oan.",1.8),ST("s3","NU","Tiếng đàn ấy... Ta bỗng nhớ ra tất cả!",1.6),ST("s4","NU","Chàng đã cứu ta khỏi đại bàng! Lý Thông đã lừa dối!"),ST("s5","SYS2","Tiếng đàn giải oan, chữa khỏi bệnh câm cho công chúa.")],
 "s3",["fairy","water","farewell"],steps=[["s1",15],["s2",50]])
# ---- e18 Chằn tinh
mk("e18",18,"chan-tinh","Chằn tinh",6,"ThạchSanh",'truyện cổ tích "Thạch Sanh"',"chằn tinh","Tỉnh dậy, tôi thành chằn tinh: ai cũng sợ bạn, nhưng bạn có thắng được người ngay thẳng?","Niêu cơm thần của Thạch Sanh thể hiện lòng nhân đạo, yêu hòa bình; cái ác bị trừng trị.",
 {"type":"chan","x":420,"y":830,"scale":1.0},[{"id":"ts","type":"sanh","x":1500,"y":830,"scale":0.8,"enter":["s2",900,830]}],{"label":"HUNG DỮ"},A("CHẰN TINH","Ai cũng sợ bạn","chằn tinh","Ai cũng sợ bạn."),QU("Giữ miếu","Chẳng ai dám vào","giữ miếu, ăn thịt người."),
 ["Cái ác","bị trừng trị,","nhân đạo, hòa bình."],["cái","bị","lòng"],"cái ác bị trừng trị, lòng nhân đạo và yêu hòa bình thắng bạo lực.",
 Q(["Niêu cơm thần","thể hiện điều gì?"],"niêu cơm thần của Thạch Sanh thể hiện điều gì?",["Nồi cơm phép lạ","Nhân đạo, yêu hòa bình","Thạch Sanh giàu có"],["Nồi cơm phép lạ.","Lòng nhân đạo, yêu hòa bình.","Thạch Sanh giàu có."]),
 {"type":"tron","label":"Hẹn gặp lại"},"Hết Màn 6. Cảm ơn bạn đã chuyển sinh cùng NGUVAN12.","Cảm",
 [ST("s1","ONG","Ta là chằn tinh, ta ăn thịt người. Ai cũng sợ ta!"),ST("s2","SYS2","Thạch Sanh dũng cảm đánh chằn tinh, cứu dân lành.",1.8),ST("s3","ONG","Ta thua rồi... Cái ác không thắng nổi người ngay thẳng!",1.6),ST("s4","SYS2","Sau này, quân mười tám nước kéo đến. Thạch Sanh không đánh, chỉ đãi họ niêu cơm thần."),ST("s5","SYS2","Ăn mãi không hết, họ xin hàng. Đó là lòng nhân đạo, yêu hòa bình.")],
 "s3",["dragon","theme","farewell"],steps=[["s1",25],["s2",60]])
