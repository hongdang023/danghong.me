# Kế hoạch đăng mỗi ngày 1 video, 10/12/2026 đến 28/2/2027 (81 ngày), chờ duyệt

Cổng 1 và 2 gộp làm một: bạn duyệt file này một lần, mình dựng và hẹn lịch liên tục. Mình chỉ dừng lại khi cần giọng mới, hoặc nội dung cần giáo viên kiểm.

## 1. Những điều mình phát hiện khi đọc kho trong thư mục Game
- Kho giọng đã duyệt nằm ở `Game/nguvan-games/packages/audio-kit/voices.json` (17 vai). Kho nhạc ở `music.json`. Giọng trong kho là **VieNeu-TTS chạy trên máy** (miễn phí), không phải ElevenLabs.
- Khóa ElevenLabs hiện **không còn trong máy này** (gọi thử bị từ chối) và kho ghi giọng ElevenLabs là "đã hủy, không tạo lại được". Vì vậy 81 video sau dùng giọng từ kho; không thể tạo thêm giọng ElevenLabs.
- Máy có sẵn `~/ai-tools/vieneu` (giọng) và `~/ai-tools/ACE-Step-1.5` (nhạc, chạy trên máy). Hiệu ứng âm thanh đã tạo từ trước (30 tiếng) dùng lại được.

## 2. Bảng giọng cho video mới (lấy từ kho)
| Vai | Giọng trong kho | Nửa cung |
|---|---|---|
| Hệ thống (dẫn truyện, câu hỏi) | Thiện Minh (`narrator_male_epic`) | 0 |
| Nhân vật nam trưởng thành, anh hùng (Gióng, Sơn Tinh, Thạch Sanh) | Đức Trí (`hero_male`) | 0 |
| Vua, người lớn tuổi (Vua Hùng, ông, thầy) | Minh Đức / Thái Sơn | 0 / −2 |
| Phản diện hoặc kẻ gian (Thủy Tinh, Lý Thông) | Thái Sơn / Xuân Vĩnh | −2 / +2 |
| Mẹ, bà, cô giáo | Mỹ Duyên / Đoan Trang | 0 |
| Chim, thú nhỏ, nữ nhẹ | Kim Thanh | 0 |
| Trẻ em | Mai Anh nâng 3 nửa cung, hoặc mẫu clone `nv3` | +3 / +2 |
Mỗi nhân vật một giọng cố định trong cả series (CS-30). Giọng nào chưa có trong kho thì mình tạo mẫu nghe thử từ các giọng VieNeu khác và gửi bạn chọn.

**Hai điểm cần bạn quyết:**
1. **Hệ thống** ở 8 video cũ là giọng DgNguyen (ElevenLabs), từ nay là Thiện Minh. Hai giọng khác nhau. Mình đề xuất giữ 8 video cũ, từ Tập 9 trở đi dùng Thiện Minh. Muốn đồng nhất thì phải dựng lại giọng 8 tập cũ bằng VieNeu.
2. Giọng VieNeu nghe thử trước (không có thẻ cảm xúc như ElevenLabs, nên kịch tính kém hơn). Mình gửi 1 mẫu mỗi vai trước khi dựng cả lô.

## 3. Lịch nội dung (dự kiến, mỗi tập một nhân vật, giữ bộ tiêu chuẩn v2)
| Ngày | Số tập | Nội dung |
|---|---|---|
| 10/12 | 1 | Tập 8 · Chị Châu Hòa Mãn (đã dựng) |
| 11 đến 13/12 | 3 | Màn 4 · Thánh Gióng (Gióng, Bà mẹ, Ngựa sắt) |
| 14 đến 16/12 | 3 | Màn 5 · Sơn Tinh – Thủy Tinh (Sơn Tinh, Thủy Tinh, Vua Hùng) |
| 17 đến 20/12 | 4 | Màn 6 · Thạch Sanh (Thạch Sanh, Lý Thông, Công chúa, Chằn tinh) |
| 21/12 đến 28/2 | 70 | Các tác phẩm Ngữ văn 6 còn lại (khoảng 9 tác phẩm, 27 tập), rồi Ngữ văn 7 (khoảng 14 tác phẩm, 42 tập), 1 tập ôn tập cuối |

Danh sách tác phẩm cho 70 ngày cuối: mình chưa có mục lục chính thức (các trang soạn bài chỉ cho từng phần). **Giáo viên cần chốt danh sách tác phẩm và nhân vật** cho Ngữ văn 6 và 7 trước khi mình viết kịch bản. Gợi ý sơ bộ, chưa đối chiếu sách: Nếu cậu muốn có một người bạn, Bức tranh của em gái tôi, Gió lạnh đầu mùa, Cây khế, Em bé thông minh, Thầy bói xem voi, Hang Én (Ngữ văn 6); Bầy chim chìa vôi, Ếch ngồi đáy giếng và các văn bản khác (Ngữ văn 7).

## 4. Kênh và giờ đăng
- Facebook: Trang Bố mẹ (đã dùng), Trang Cấp 2 (`nguvan12.cap2`) và Cô Hồng dạy Văn. YouTube: @nguvan12 (không dành cho trẻ em).
- Mỗi ngày 1 video, cùng một giờ trên các kênh. Đề xuất 20:00 (tránh giờ các Short khác của kênh); đối chiếu lịch có sẵn trước khi hẹn (≥ 2 giờ).
- Trang Cấp 2 và Cô Hồng dạy Văn: mình chưa kiểm tra quyền đăng và lịch có sẵn; sẽ kiểm trước khi hẹn.

## 5. Cách chạy
1. Bạn duyệt kế hoạch này và chốt danh sách tác phẩm cùng giáo viên.
2. Mình tạo mẫu giọng cho các vai chưa có, bạn chọn.
3. Mình đổi bộ máy sang VieNeu (giọng) và ACE-Step (nhạc), dựng theo lô tuần (7 tập), tự kiểm tiêu chuẩn, hẹn lịch và cập nhật video.danghong.me.
4. Chỉ dừng khi cần giọng mới hoặc nội dung giáo viên cần kiểm.

## 6. Rủi ro
- 81 video là lượng rất lớn; dựng và hẹn lịch cần nhiều phiên làm việc, không xong trong một lần. Mình sẽ ưu tiên đủ video cho 2 tuần đầu trước.
- Chất lượng giọng VieNeu thấp hơn ElevenLabs ở diễn xuất; có thể phải làm thủ công đoạn kịch tính.
- ACE-Step tạo nhạc chậm trên máy; có thể dùng lại nhạc đã duyệt trong `music.json` khi cần.
