# Bộ tiêu chuẩn · Chuyển sinh Ngữ văn 6 (phiên bản 2, 24/11/2026)

Áp dụng cho mọi tập của series "Tỉnh dậy, tôi thành…" (NGUVAN12, Ngữ văn 6, bộ Kết nối tri thức).
Căn cứ: Tập mẫu **Tập 1 · Dế Mèn bản 3 đã được duyệt**, cộng các góp ý của chủ dự án ở bảng truy vết cuối tài liệu. Mỗi quy tắc có mã CS-xx để kiểm.

## A. Nội dung và kiến thức
- CS-01 Bám đúng văn bản trong sách; không bịa tình tiết. Lời trích dẫn từ sách chỉ ngắn (một câu).
- CS-02 Mỗi tập chỉ **một nhân vật** và **một ý bài học** (ý nghĩa nhân vật, chi tiết quan trọng hoặc thông điệp).
- CS-03 Lời thoại do mình dựng lại cho hoạt hình (ví dụ lời hát trêu) phải được ghi trong mô tả là "một số lời thoại được dựng lại".
- CS-04 Giáo viên duyệt kiến thức (nhân vật, ý bài học, lời thoại, câu hỏi và đáp án) **trước khi dựng** từng lô.
- CS-05 Mô tả ghi rõ: giọng đọc và nhạc được tạo bằng AI.

## B. Cấu trúc, thời lượng và kịch tính
- CS-10 Dài **không quá 60 giây** (mục tiêu 50–58 giây); đo trên tệp xuất.
- CS-11 Khung đầu là hook có nội dung ngay (không đen, không chỉ logo); người xem hiểu tình huống và có điều muốn biết trong 2 giây. Hook nên nêu thẳng điều sắp xảy ra (ví dụ "Cuối truyện, Dế Choắt sẽ chết").
- CS-12 Nhịp: hook → nhiệm vụ → diễn biến theo góc nhìn nhân vật → đỉnh kịch tính → khoảng lặng cảm xúc → bài học (một câu) → câu hỏi nhanh → "tập sau" + Follow.
- CS-13 Cốt truyện lớn: học sinh bị "Hệ thống Văn Học" kéo qua từng nhân vật; mỗi tập kết bằng gợi ý nhân vật kế tiếp.
- CS-14 **Mỗi tập có một đỉnh kịch tính** (đoạn then chốt của nhân vật), kéo dài ≥ 8 giây theo trình tự: tích tụ → đòn quyết định → **khoảng lặng 1–1,5 giây** → phản ứng cảm xúc của nhân vật. Dùng cùng lúc ≥ 4 trong các thủ pháp: camera đẩy gần, màn hình rung, lóe trắng/phủ đỏ, nhân vật to dần sát màn hình, nhịp tim, riser kết thúc đúng khoảnh khắc, nhạc dồn rồi cắt, chữ "BỐP!"/hiệu ứng chữ.
- CS-15 Đoạn nhân vật hát hoặc diễn "cao trào" phải thấy được trên hình (nốt nhạc, cử động cơ thể), không chỉ nghe.

## C. Hình ảnh
- CS-20 Dọc 9:16, 1080×1920, 30 fps, H.264; bản Facebook 4:5 (1080×1350, nền mờ hai bên).
- CS-21 Hoạt hình nét nguệch ngoạc, nền kem, không có người thật; mỗi nhân vật có nét vẽ và màu riêng, nhất quán trong cả series.
- CS-22 Chữ **NGUVAN12** góc trên trái suốt video; nhãn "Tập n · Nhân vật" ở giữa trên.
- CS-23 Vùng an toàn: không chữ trong 168 px trên cùng; chữ chính trong 168–1330 px; phụ đề trong 1130–1330 px; chữ không nhỏ hơn 28 px.
- CS-24 Bảng "hệ thống" (cảnh báo, nhiệm vụ, bài học) dùng đúng bộ màu và kiểu chữ của series.
- CS-25 Bé Tròn chỉ xuất hiện bằng hình ở đầu tập (ngủ rồi biến thành nhân vật), **không có giọng nói**; mũi tên "BẠN" nhỏ chỉ người chơi trong vài giây đầu.

## D. Giọng đọc
- CS-30 Giọng đọc: ElevenLabs (model v3, tiếng Việt). **Mỗi nhân vật đúng một giọng, cố định trong cả series** (`bible/VOICE_BIBLE.md`, `engine/cast.json`); không đổi giọng giữa các tập, không dùng hai giọng cho cùng một nhân vật. **Mỗi tập tối đa 4 giọng.** Đổi giọng một nhân vật chỉ khi chủ dự án duyệt.
- CS-31 Thân nhân vật chỉ mấp máy khi nói bằng giọng của chính nhân vật đó.
- CS-32 **Lời phải rõ**: nghe rõ từng từ ở tốc độ bình thường trên loa điện thoại. Giọng quá trẻ con, quá nhí nhố hoặc thì thầm làm mờ lời thì loại. Giọng mới phải được nghe thử và duyệt trước khi khóa vào bảng giọng. Câu nào khó nghe thì tạo lại hoặc đổi thẻ cảm xúc.
- CS-33 Diễn xuất: mỗi câu của nhân vật có thẻ cảm xúc nhẹ hợp tính cách (smug, scornful, furious, laughing, sorrowful…); tránh thẻ làm mờ lời (thì thầm, hổn hển). Lời Hệ thống không dùng thẻ làm chậm.
- CS-34 Tạo **từng câu riêng** (không dùng chế độ hội thoại một lượt vì mốc thời gian lệch dần); cân mọi câu về cùng độ to (−19 LUFS); rút ngắn khoảng ngắt dài trong câu; lời dẫn của Hệ thống tăng tốc tối đa 1,15 lần.
- CS-35 **Giọng khớp hình**: mỗi câu bắt đầu và kết thúc sát lời nói (khoảng lặng đầu/cuối ≤ 0,15 giây, kiểm bằng âm thanh thật). Chữ trên màn hình (phụ đề, bảng, đáp án) hiện đúng lúc được đọc, lệch ≤ 0,15 giây.

## E. Nhạc và hiệu ứng
- CS-40 **Mỗi tập một bản nhạc riêng**, soạn theo cấu trúc cảm xúc của chính tập (mở đầu, diễn biến, đỉnh, lặng, bài học, câu hỏi, kết); không ghép nhạc có sẵn.
- CS-41 Tâm trạng nhạc theo tác phẩm: *Bài học đường đời đầu tiên* kịch tính (kiêu hãnh rồi bi kịch, ăn năn); *Cô bé bán diêm* buồn, giá lạnh, nhân ái; *Cô Tô* thanh bình, tươi sáng; *Thánh Gióng* hào hùng, sử thi; *Sơn Tinh – Thủy Tinh* thần thoại hùng tráng; *Thạch Sanh* cổ tích dân gian, phiêu lưu.
- CS-42 Đỉnh kịch tính (CS-14) có đoạn nhạc riêng dồn dập, kết thúc bằng một cú đánh rồi cắt hẳn vào khoảng lặng.
- CS-43 Hiệu ứng lấy từ thư viện series, ít và đúng nhịp hình; riser phải kết thúc đúng khoảnh khắc đòn quyết định.
- CS-44 Nhạc tự hạ khi có giọng (ducking); lời luôn rõ hơn nhạc.
- CS-45 Độ to cuối: **−14 LUFS ±2**, true peak ≤ −1,0 dBTP, stereo 44,1 kHz, không rè, không vỡ tiếng.

## F. Câu hỏi kiểm tra nhanh cuối tập
- CS-50 Mỗi tập có **một câu hỏi** hỏi trực tiếp **ý nghĩa, thông điệp** của tác phẩm (hoặc ý nghĩa của nhân vật/chi tiết đối với thông điệp). Không hỏi chi tiết vụn vặt.
- CS-51 Ba đáp án A/B/C; một đúng; hai đáp án sai hợp lý nhưng sai rõ ràng; mỗi đáp án ≤ 28 ký tự trên màn hình.
- CS-52 Câu hỏi và từng đáp án được **đọc thành các dòng riêng** (câu hỏi, A, B, C), mỗi lựa chọn hiện lên đúng lúc được đọc.
- CS-53 Đáp án đúng và một câu giải thích thông điệp nằm trong **bình luận ghim**; cuối video chỉ nói "Đáp án ở bình luận ghim".
- CS-54 Câu hỏi dài tối đa khoảng 10 giây khi đọc.

## G. Phụ đề
- CS-60 Phụ đề cứng (burned-in), tối đa 4 từ mỗi cụm, khớp mốc thời gian lời nói (CS-35); màu chữ theo người nói; từ khóa tô vàng.
- CS-61 Kèm tệp .srt cho mọi tỉ lệ.

## H. Tệp xuất
- CS-70 Tên tệp: `nguvan12_cs6-eNN-<slug>_<tỉ-lệ>_vK.mp4` (+ `_thumb.jpg`, `.srt`, `meta.json`); K tăng khi dựng lại.
- CS-71 Mỗi mp4 **≤ 10 MB**; xuất 9:16 và 4:5; chưa làm 16:9 cho series này.
- CS-72 `meta.json` có tiêu đề, mô tả, hashtag, bình luận ghim, câu hỏi và đáp án.

## I. Đăng và lịch
- CS-80 Kênh: Facebook Reels Trang **NGỮ VĂN – Bố mẹ đồng hành (`nguvan12.bome`)**, bản 4:5, có ảnh bìa riêng; YouTube Shorts **`@nguvan12`**, bản 9:16, **không dành cho trẻ em**. Không đăng Instagram, TikTok.
- CS-81 **Một tập mỗi ngày**, hẹn giờ cố định (đề xuất 12:00 giờ Việt Nam), bắt đầu từ ngày chủ dự án chốt (lô 1: **thứ Tư 26/11**); cách bài khác trên cùng kênh ≥ 2 giờ, đối chiếu lịch đã hẹn trước khi đặt.
- CS-82 Tiêu đề, mô tả, hashtag, bình luận ghim lấy từ `meta.json`.
- CS-83 Kiểm trước khi hẹn: đúng Trang/kênh, đúng tên tệp và tỉ lệ, khung đầu có NGUVAN12, ảnh bìa đúng tệp, chỉ đăng bản đã duyệt.
- CS-84 Kiểm sau khi hẹn: tiêu đề không phải tên tệp, mô tả đủ, giờ hẹn đúng, chế độ "không dành cho trẻ em".

## J. Quy trình và các cổng duyệt của chủ dự án
Không dựng gì quá cổng chưa được duyệt.
1. **Cổng 1 · Chọn truyện và nhân vật.** Tôi đưa danh sách ứng viên (nhân vật, thông điệp, lý do, mức khó); chủ dự án chọn tác phẩm, nhân vật, thứ tự, số tập và ngày bắt đầu.
2. **Cổng 2 · Duyệt loạt.** Tên series, cốt truyện lớn, thứ tự đăng, tâm trạng nhạc, **bảng giọng (đã nghe thử)**, bộ tiêu chuẩn này.
3. **Cổng 3 · Duyệt kịch bản và kiến thức của từng lô** (ý bài học, lời thoại, câu hỏi và đáp án) cùng giáo viên.
4. **Cổng 4 · Duyệt video của lô** (xem và nghe) trước khi đăng; tôi tự kiểm toàn bộ tiêu chuẩn trước khi gửi.
5. **Cổng 5 · Duyệt lịch đăng.** Ngày giờ, kênh, tiêu đề/mô tả; sau đó mới hẹn giờ và cập nhật video.danghong.me.

**Danh sách tự kiểm trước khi gửi duyệt** (mỗi tập): ≤ 60 giây · hook nêu rõ điều sắp xảy ra · có đỉnh kịch tính đủ thủ pháp · ≤ 4 giọng, mỗi nhân vật đúng giọng bảng · không giọng nào mờ lời · mốc giọng khớp hình (kiểm bằng âm thanh) · nhạc riêng đúng tâm trạng tác phẩm · câu hỏi hỏi thông điệp, đọc từng dòng, hiện đúng lúc · −14 ±2 LUFS, ≤ 10 MB · bố cục không lỗi · phụ đề đúng.

## K. Truy vết góp ý của chủ dự án → quy tắc
| Góp ý trên tập mẫu | Quy tắc |
|---|---|
| Một nhân vật chỉ một giọng, đừng dùng 10 giọng cùng lúc, đừng đổi giọng | CS-30, CS-31 |
| Giọng Bé Tròn khó nghe, bỏ Bé Tròn cũng được | CS-25, CS-32 |
| Nhạc phải hợp từng tác phẩm (kịch tính, hào hùng…) | CS-40 → CS-42 |
| Câu hỏi cuối phải liên quan trực tiếp thông điệp tác phẩm | CS-50 → CS-54 |
| Đoạn câu hỏi nhanh tiếng không khớp hình | CS-34, CS-35, CS-52 |
| Đoạn Mèn hát và chị Cốc mổ cần kịch tính hơn | CS-14, CS-15, CS-42 |
| Trong quy trình cần có lúc chọn truyện và duyệt loạt video | Mục J |
| Tập dài tối đa 1 phút; Trang Bố mẹ; mỗi ngày một tập; thử một tập duyệt tiêu chuẩn rồi mới làm lô | CS-10, CS-80, CS-81, mục J |
