---
id: ielts-design
type: design
site: ielts
title: ielts.danghong.me Design
description: "Thiết kế của ielts.danghong.me: theme Nemo Sea (theo video lớp học Nemo12), luật tối giản, chọn vai trò và mục tiêu, lõi chung."
description_en: "ielts.danghong.me design: the Nemo Sea theme (from the Nemo12 class videos), minimalism, role and goal picker, shared core."
owner: hong
status: active
version: 1.0
last_reviewed: 2026-12-23
ai_readable: true
---

# ielts.danghong.me Design

| Tầng | Áp dụng |
| :--- | :--- |
| Theme | [nemo-sea](../../ecosystem/design-system/themes/nemo-sea.md): màu, Baloo 2 + Nunito, khung ảnh trắng, trục chấm mốc và sóng của video lớp học Nemo12. Hồng yêu cầu 2026-12-23 ([ADR-005](../../decisions/adr-005-nemo-sea-theme-for-ielts.md)) |
| Lõi | [Core](../../ecosystem/design-system/core.md): lưới, truy cập, tên token, footer hệ sinh thái |
| Ngoại lệ của site | Ảnh bằng chứng (Hồng, phiếu điểm đã che) bắt buộc là ảnh thật; xem bên dưới |

## Nguyên tắc cho site này

Trang này xây niềm tin cho Hồng, nên giao diện phải **ít chữ, nhiều bằng chứng nhìn thấy được**. Áp dụng luật tối giản của Nemo12 ([theme](../../ecosystem/design-system/themes/nemo12.md) §5):

- Mỗi trang: **một thông điệp, một hình, một nút nhấn chính**. Tối đa 4 đến 6 thẻ.
- Chữ làm nhãn và tiêu đề; đoạn văn dài thay bằng hình dữ liệu (thanh điểm, so sánh trước/sau) hoặc ảnh thật.
- **Một thông tin chỉ ở một nơi** (2026-12-23): trang chủ không chép lại nội dung trang con; bảng số câu đúng chỉ ở Tính điểm; không có nhãn trang phía trên tiêu đề vì menu đã cho biết đang ở đâu.
- Phần đọc sâu (bốn chuyện lớp học, cơ sở lý thuyết, nguồn, mẫu tin nhắn) nằm trong khối mở gập (`Fold`); link có `#id` tự mở khối đó.
- Mỗi màn tối đa một nút san hô; nút "Hỏi Hồng" trên thanh đầu trang là nút viền.

## Chọn vai trò và mục tiêu (đầu Landing)

Màn chọn kiểu nemo12.com: tiêu đề nhỏ, trục hai chấm báo bước, câu hỏi lớn "Bạn là ai?" và ba thẻ lớn (tên + một dòng phụ), rồi "Mục tiêu của bạn?" với các thẻ theo vai trò (có nút quay lại). Chọn xong, Landing thành hero cá nhân hoá: lời hứa, đoạn thấu hiểu, "Cô Hồng làm gì" (3 thẻ), mẫu tin nhắn mở gập. Ở trang khác chỉ có một dải mỏng dưới menu: vai trò, bước nên đi tiếp, và "Đổi". Lựa chọn chỉ lưu trong trình duyệt. Thẻ chọn bo 20px như mọi thẻ.

## Component riêng của site

Đã có trong `ielts/src`: thẻ, nút, khung trang, tra cứu trường (`components/SchoolLookup.tsx`, bỏ dấu khi tìm). Cấu trúc trang đang được thiết kế lại theo hướng niềm tin (xem [brief](brief.md)); component mới ghi vào đây khi dựng.

| Component | Việc |
| :--- | :--- |
| Mega-menu | Một hàng mục con (icon, tên, một dòng phụ), mở khi rê chuột hoặc focus. Nút "Hỏi cô Hồng" là nút viền |
| Chuyện lớp học | Bốn khối mở gập trên Teaching Method: chuyện, điều đang xảy ra, cô dạy thế nào, nguồn; số [n] trỏ về danh sách Nguồn |
| Nét bút chữa bài | Khoanh, gạch chân, ghi chú viết tay ngắn trên biểu đồ (dấu riêng của Hồng); tối đa một ghi chú mỗi hình |
| Learning Cycle tương tác | Sơ đồ vòng các giai đoạn, bấm để xem mô tả; chuyển giữa "một buổi học" và "cả đơn vị" (Teaching Method) |
| Phiếu điểm | Ảnh phiếu IELTS đã che thông tin nhận dạng, kèm bảng điểm dạng chữ để đọc được bằng trình đọc màn hình |
| Thanh điểm | Bốn kỹ năng của Hồng; Speaking 6.0 được nêu rõ chứ không giấu |
| Mentor card | Khuôn chung trang Mentor ([sitemap](sitemap.md)) |
| Tính điểm (`BandCalculator`) | Chọn điểm bốn kỹ năng và yêu cầu; thanh điểm trên khối xanh đậm, vạch trắng là mức tối thiểu, kỹ năng dưới mức tô cam |
| Đếm ngược (`Countdown`) | Nhập hạn nộp, ra bốn mốc trên một trục dọc; tính trong trình duyệt |
| Mở gập (`FaqList`, `Fold`) | `details` thuần HTML; `Fold` thêm việc tự mở theo `#id` |
| Thư viện lớp học (`lib/gallery.ts`) | Ảnh và video dọc 9:16 ở Students; video chỉ tải khi bấm phát |
| Sóng (`Wave`) | Ba lớp sóng ở chân mọi trang, chân trang nằm trên lớp đậm; chỉ trang trí |
| Liên hệ cuối trang (`ContactCta`) | Một câu, một nút san hô; không đặt ở trang công cụ |
| Tra cứu trường | Ô tìm và bộ lọc chạy trên trình duyệt; mỗi kết quả có link quy chế và ngày kiểm chứng |

## Ảnh

Nemo12 có bộ hình riêng (N12Art, linh vật); site này **không dùng linh vật**. Hình trang trí của Nemo12 dùng được nếu Nemo12 cung cấp (TN3 ở [theme](../../ecosystem/design-system/themes/nemo12.md)). Hình dùng làm bằng chứng phải là ảnh thật, không minh hoạ; học sinh xuất hiện trong ảnh phải có sự đồng ý của phụ huynh.

## Việc còn mở

| # | Việc |
| :--- | :--- |
| ID1 | Code `ielts/` đã theo bản thiết kế (Claude Design). Khác biệt có chủ ý: Learning Cycle chỉ có cấp một buổi học; chưa có phần Testimonials ảnh chụp. |
