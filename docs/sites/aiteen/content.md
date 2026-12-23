---
id: aiteen-content
type: content
site: aiteen
title: aiteen.danghong.me Content
description: "Nội dung dự kiến của aiteen.danghong.me: loại nội dung, nguồn dữ liệu, phần nào link sang Sư Tử Con. Bản nháp."
description_en: "Planned content for aiteen.danghong.me: content types, data sources, and what links out to Sư Tử Con. Draft."
owner: hong
status: active
version: 0.1
last_reviewed: 2026-10-23
ai_readable: true
---

# aiteen.danghong.me Content

Nguồn do Hồng chỉ định (2026-12-17). Chỉ đăng dữ liệu có nguồn; ô thiếu hiện "Đang cập nhật".

| Nội dung | Nguồn | Cách lấy | Trạng thái |
| :--- | :--- | :--- | :--- |
| Vai trò | Hồng xác nhận 2026-12-17: Mentor AI Teen, học sinh cấp 1, 2, 3 | `src/lib/evidence.ts` | Có |
| AI Teen, phương pháp | https://sutucon.com (tagline, slogan, câu giới thiệu) | Chép tay vào `evidence.ts` | Có, còn mỏng |
| Ảnh lớp | Album "Lớp AI Teen 2026" trên dolphin.nemo12.com (portal mentor, sau Cloudflare Access) | Tải 22 ảnh về `public/photos/` (4 ảnh lỗi NOT_FOUND bị bỏ), sau đó gỡ 2 ảnh chụp nhóm chat, còn 20 | Có; Hồng đồng ý đăng công khai 2026-12-17 |
| Ảnh buổi học AI trực tiếp | Album "NEMO AI (Offline Class)" trên dolphin; không đăng ảnh lớp Ngữ văn (Hồng, 2026-12-23) | 8 ảnh `public/photos/offline-NN.jpg` (bỏ ảnh trùng, xoá metadata) | Có; Hồng yêu cầu đưa lên 2026-12-23 |
| Ảnh riêng từng em | Album "<Tên> (Nemo AI)" trên dolphin (Anh Tú, Hạnh Chi, Phúc Khánh, Minh Khang, Trí Minh, Hoàng Bách) | Tải về `public/students/<slug>/`; chia `faces` / `works` / `reflections` trong `evidence.ts`. **Đã bỏ** ảnh chụp tin nhắn với phụ huynh, ảnh chuyển khoản, ảnh trang quản trị, ảnh trùng | Có (59 ảnh) |
| Sản phẩm học sinh | https://challenge.sutucon.com (My Personal Website Challenge): Top 3 + 2 Finisher, website, link nhận xét mentor | Chép tay vào `evidence.ts` | Có (5 em) |
| Video | Kênh YouTube @sutuconvn: Hồng kể về học sinh, phụ huynh nói về con, học sinh kể | Nhúng `youtube-nocookie.com` theo ID trong `evidence.ts` | Có |
| Video trong buổi học | 4 video dọc của lớp AI Teen đã dựng trong `content-factory`; chỉ đăng lớp AI Teen, không đăng Ngữ văn hay tiếng Anh (Hồng, 2026-12-23) | R2 `danghong-media`, key `aiteen/videos/<tên>.mp4` + `.jpg` (không để trong git để gỡ được); danh sách `classVideos` trong `evidence.ts` | Có; Hồng xác nhận phụ huynh đồng ý 2026-12-23 |
| Phim hành trình 2026 | Nút "Tải video hành trình" ở 6 trang tổng kết (Anh Tú, Hạnh Chi, Minh Khang, Khánh Ngân, Phúc Khánh, Trí Minh) | R2, key `aiteen/videos/hanh-trinh-<slug>.mp4` + `.jpg`; danh sách `journeyVideos` | Có |
| About (Journey, Core Beliefs, Education, Media) | Chép nguyên từ danghong.me `/about` | Mã chép từ `website/` | Có |
| Masters, Life Mentors | JSON API media (`masters.json`, `mentors.json`) | Đọc lúc build như website | Có |
| Sản phẩm AI của Hồng | JSON API media (`products.json`) | Đọc lúc build như website | Có |
| Lịch lớp, học phí | Thuộc Sư Tử Con | Link sang sutucon.com | Link |

Mã About, Masters, Products-hub (kể cả `story-games.ts`, `public/games/`) là **bản chép** từ `website/`: sửa nội dung cứng ở `website/` thì phải chép lại.

## Việc còn mở

| # | Việc |
| :--- | :--- |
| AT2 | Số khoá/lớp đã dạy, tổng số học sinh (ô thống kê đang trống). |
| AT3 | Sản phẩm học sinh ngoài Website Challenge (ảnh, video, reflections khác). |
| AT5 | Nhận xét dạng chữ có đồng ý trích tên (hiện mới có video). |
| AT7 | Mô tả đúng của Quiz Challenge (https://sutucon.pages.dev hiện mang tên "Conan Learning OS"). |
| AT8 | Link đăng ký học thử chính thức; CTA hiện dẫn Zalo 0985 679 417 (liên hệ trên sutucon.com). |
| AT10 | Chi tiết khoá AI Teen (12 buổi, phương pháp) đang nằm ở Substack của Sư Tử Con, chưa đưa lên. |
