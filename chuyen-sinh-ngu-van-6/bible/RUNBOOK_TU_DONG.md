# Runbook cho tác vụ tự chạy (dựng + hẹn lịch)

Thư mục: /Users/danghong/Documents/danghong.me/chuyen-sinh-ngu-van-6
- Lịch tập: `bible/KE_HOACH_21-12_DEN_28-2.md` (e19–e88, 20:00 GMT+7 mỗi ngày).
- Trạng thái: `bible/TRANG_THAI_DANG.json` — mỗi tập có built, fb_bome, fb_cap2, fb_cohong, youtube, pinned. **Cập nhật ngay sau mỗi bước thành công**, để lần chạy sau làm tiếp, không trùng.
- Nhật ký: thêm dòng vào cuối `PROGRESS.md`.

## A. Dựng một tập
1. Đọc `bible/STANDARDS.md`, `bible/VOICE_BIBLE.md`, `scripts/gen_specs.py` (mẫu hàm mk/Q/A/QU/ST) và một kịch bản mẫu `scripts/e18.json`.
2. Viết `scripts/eNN.json` (id, n, slug ascii, chip, grade, tag = hashtag không dấu #, work, pov, title "Tỉnh dậy, tôi thành …: …?", story 4–6 câu, peak, lesson, quiz 3 lựa chọn, answer_note). Lời thoại dựng lại, không chép nguyên văn sách; chỉ dùng chi tiết chắc chắn có trong tác phẩm.
3. Nhân vật mới: thêm hàm vẽ SVG vào `engine/chars.py` theo phong cách các hàm có sẵn (hoặc dùng `_variant` đổi màu nhân vật gần giống), đăng kí type. Giọng: chọn vai trong `engine/cast.json` (SYS2, HERO, VUA, ONG, GIAN, ME, NU, NHE, TRE), mỗi nhân vật giữ một giọng cố định cả series.
4. Chạy `./run_ep.sh eNN` (chạy nền nếu lâu). Kiểm: có `out/eNN/*_9x16_v1.mp4` và `_thumb.jpg`; thời lượng ≤ 60 s (`ffprobe`); độ ồn khoảng −14 đến −16 LUFS; xem ảnh thumb và 3 khung hình (ffmpeg trích) để chắc nhân vật hiển thị đúng, chữ không tràn. Lỗi thì sửa rồi dựng lại.
5. Thêm chú thích vào `out/captions_social.json` key eNN, đúng khuôn của e18: tiêu đề, xuống 2 dòng, 1–2 câu thân bài cho bố mẹ, rồi 2 đoạn cố định ("NGUVAN12 mong giúp…" và "Một số lời thoại…nguvan12.com"), rồi hashtag `#ngữvăn #<Tag> #ngữvăn<lớp> #họcvăn`.
6. Đánh dấu built=true.

## B. Hẹn Facebook (Claude in Chrome, nạp tools bằng một ToolSearch)
Ba Trang: "NGỮ VĂN - Bố mẹ đồng hành" (fb_bome), "NGỮ VĂN Cấp 2" (fb_cap2), "Cô Hồng dạy Văn" (fb_cohong; Business Suite asset_id=1421764324353876).
- Đổi danh tính: avatar góc phải trên → "Xem tất cả trang cá nhân" → chọn Trang. Mở https://www.facebook.com/reels/create; xác nhận placeholder ô mô tả là "<Tên Trang> ơi, bạn đang nghĩ gì thế?" **trước mỗi tập** (tab có thể tự đổi danh tính).
- Mỗi tập: find "file input" → file_upload mp4 → chờ 6 s → bấm ô mô tả, gõ chú thích → bấm ô ảnh bìa → find file-input trong hộp "Chọn hình thu nhỏ" → upload thumb → chờ 5 s → Tiếp → chờ 6 s → Lên lịch → chờ 3 s → mở ô Ngày, chọn ngày → triple_click ô Thời gian, gõ 20:00, Enter → Xong → zoom thanh dưới, phải thấy "<ngày> Tháng <tháng> lúc 20:00" → bấm "Lên lịch đăng bài" → chờ 10 s. Luôn chụp màn hình trước khi bấm tọa độ (tọa độ đổi theo cỡ cửa sổ, tháng có số hàng khác nhau).
- Sau cả lô: mở lịch tháng trên Business Suite (content_calendar?calendar_type=MONTH, chọn đúng Trang) xác nhận mỗi ngày đúng 1 bài 20:00, không trùng. Có trùng thì xoá bản thừa (bản mới hơn).

## C. Hẹn YouTube @nguvan12
Studio: https://studio.youtube.com/channel/UCoW17a7YrNDh_ouc_QAAorw/videos/upload?d=ud. Một tập mỗi lượt. Trước khi upload, xem /videos/short để chắc chưa có. Tiêu đề = title; mô tả = chú thích bỏ dòng tiêu đề đầu; "No, it's not made for kids"; Visibility → Schedule, ngày đăng, 8:00 PM, (GMT+0700). Nếu gặp "Daily upload limit reached": đóng hộp thoại, không bấm Verify, dừng YouTube cho hôm nay (lần chạy sau làm tiếp).

## D. Bình luận ghim đáp án
Sau 20:00 ngày đăng: trên mỗi kênh, bình luận nội dung `pinned` trong `out/eNN/meta.json` dưới video của tập, rồi ghim (Facebook: bình luận bằng danh tính Trang, menu … → Ghim; YouTube: Studio → Comments hoặc trang Short → ⋮ → Pin). Đánh dấu pinned=true.

## Giới hạn và an toàn
- Không đăng ngay, chỉ hẹn lịch. Không đổi cài đặt kênh/Trang. Không bấm xác minh tài khoản. Không xoá gì ngoài bài trùng do chính tác vụ tạo.
- Chrome mất kết nối: ghi trạng thái, dừng; lần sau làm tiếp.
