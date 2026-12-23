---
id: theme-nemo-sea
type: theme
site: ecosystem
title: Theme Nemo Sea
description: "Theme Nemo Sea của ielts.danghong.me: màu, chữ và sóng biển lấy từ video lớp học Nemo12, luật tối giản Nemo12, nét bút chữa bài của Hồng."
description_en: "Nemo Sea theme for ielts.danghong.me: colours, type and waves from the Nemo12 class videos, Nemo12 minimalism, and Hồng's correction pen."
summary_en: >-
  Nemo Sea is the theme of ielts.danghong.me since 2026-12-23. It follows the look of the edited Nemo12 class videos: pale sea
  ground, deep blue rounded headings (Baloo 2), Nunito body, coral for the word being spoken, white-framed pictures, timeline
  dots and a three-layer wave at the foot. It replaces Warm Reef.
owner: hong
status: active
version: 1.0
last_reviewed: 2026-12-23
ai_readable: true
---

# Theme Nemo Sea

Dùng cho ielts.danghong.me. Hồng yêu cầu 2026-12-23: giao diện site đi theo khung hình của video lớp học Nemo12 ([ADR-005](../../../decisions/adr-005-nemo-sea-theme-for-ielts.md)). Thay cho [Warm Reef](warm-reef.md). Định vị thương hiệu ở [Warm Reef](warm-reef.md) §1 vẫn giữ.

**Nguồn:** bộ màu và chữ `nemo12` trong bộ dựng video của Nemo12 (content-factory). Token trong code: `ielts.danghong.me/src/app/globals.css`.

## 1. Màu

| Token | Giá trị | Dùng cho |
| :--- | :--- | :--- |
| `--background` | `#F7FBFC` | Nền trang |
| `--foreground` | `#0D181C` | Chữ thân |
| `--muted` | `#48606C` | Chữ phụ |
| `--band-deep` | `#003151` | Tiêu đề, viền nút, lớp sóng dưới cùng, bảng kết quả công cụ |
| `--secondary` | `#DFF0F6` | Dải nền bằng chứng, nhãn, lớp sóng trên cùng |
| `--tag-ink` | `#003151` | Chữ trên `--secondary` |
| `--border` | `#CFE4EC` | Đường kẻ |
| `--card` | `#FFFFFF` | Thẻ |
| `--accent-bright` | `#F45B32` | San hô của video: gạch chân, chấm mốc, cột cần nhấn. **Không dùng cho chữ nhỏ** (3.3:1 trên trắng) |
| `--accent` | `#C43A16` | San hô đậm cho chữ và nút: 5.3:1 trên trắng, 4.5:1 trên `--secondary` |
| `--highlight` | `#FF8A3C` | Mốc đã qua; chỉ đi với chữ tối hoặc trên nền xanh đậm |
| Sóng giữa | `#9FCFE2` | Chỉ trang trí |

`--accent` là giá trị riêng của site, vì san hô gốc của video chưa đủ tương phản cho chữ.

## 2. Chữ

- Tiêu đề: **Baloo 2** 700, màu xanh đậm, dòng cao 1.25. Logo chữ "Hồng Đặng" dùng 800.
- Thân: **Nunito**, nút và nhãn 700 đến 800.
- Viết tay: Patrick Hand (có đủ dấu tiếng Việt; Caveat không có nên bị lỗi dấu), chỉ cho ghi chú nét bút trên biểu đồ và phần học viên tự viết.

## 3. Hình khối lấy từ video

| Trong video | Trên site |
| :--- | :--- |
| Từ đang nói: màu san hô, gạch chân | `.said`: một cụm trong tiêu đề lớn, tối đa một lần mỗi trang |
| Khung camera viền trắng, bóng nhẹ | `.frame`: ảnh chân dung, ảnh lớp, video |
| Trục mốc ngày với các chấm | `.dot`: hai bước chọn ở Landing, My Journey |
| Nhãn tên bo tròn | Nút bo tròn hoàn toàn, cao 44px |
| Ba lớp sóng ở đáy | `Wave`: chân mọi trang, chân trang nằm trên lớp sóng đậm |

Thẻ và khung bo 20px; phần tử nhỏ bên trong bo 12px.

## 4. Giữ nguyên

- [Luật tối giản của Nemo12](nemo12.md) §5; mỗi màn tối đa một nút san hô.
- Nét bút chữa bài là dấu riêng của Hồng, tối đa một ghi chú mỗi hình.
- Không dùng logo cá và linh vật Nemo12: đây là site của Hồng, không phải trang của Nemo12.
- Đỏ chỉ cho lỗi hệ thống. Tương phản chữ thường 4.5:1.

## Việc còn mở

| # | Việc |
| :--- | :--- |
| TS1 | Nemo12 đồng ý việc dùng lại màu và khung hình của họ (việc IE3 của ielts). |
