---
id: aiteen-design
type: design
site: aiteen
title: aiteen.danghong.me Design
description: "Thiết kế của aiteen.danghong.me: dùng nguyên theme Sư Tử Con từ brand gốc, lõi design system chung, footer hệ sinh thái."
description_en: "aiteen.danghong.me design: the Sư Tử Con theme as-is from the brand, the shared design core, and the ecosystem footer."
owner: hong
status: active
version: 0.1
last_reviewed: 2026-10-23
ai_readable: true
---

# aiteen.danghong.me Design

| Tầng | Áp dụng |
| :--- | :--- |
| Theme | [sutucon](../../ecosystem/design-system/themes/sutucon.md), lấy nguyên từ [https://sutucon.com/brand] |
| Lõi | [Core](../../ecosystem/design-system/core.md): lưới, truy cập, tên token, footer hệ sinh thái |
| Ngoại lệ của site | Chưa có |

**Hiện trạng (2026-12-17): "Thế giới khối", nền sáng** (Hồng không muốn nền tối). Header có dải cỏ-đất, footer màu đất. Hồng chọn phong cách khối pixel kiểu game xây dựng, lấy cảm hứng từ https://www.tin12.com/student/grade-10. Bố cục và nội dung vẫn chép từ danghong.me (mega menu, About, Masters, Products), nhưng toàn site đổi sang bộ token dưới đây trong `src/app/globals.css`. Theme [sutucon](../../ecosystem/design-system/themes/sutucon.md) chỉ áp cho nội dung brand (tên, slogan, link); sutucon.com/brand chưa công bố token (TS1).

| Token | Giá trị | Dùng cho |
| :--- | :--- | :--- |
| `--background` / `--card` / `--secondary` | `#EAF6FF` / `#FFFFFF` / `#FFF4D6` | Nền trời sáng, khối trắng, khối kem |
| `--foreground` | `#1A1D2B` | Chữ, viền |
| `--accent` (cỏ) | `#5DB33A` | Nút chính, chữ nhấn |
| `--gold` · `--sky` · `--dirt` · `--lava` | `#F2C14E` · `#4A90D9` · `#9A6B3F` · `#F07A3A` | Thanh màu đầu thẻ (`.block-top`), nhãn (`.tag-block`) |
| `--ink` | `#05060B` | Viền khối, bóng cứng |

| Quy tắc | Cách làm |
| :--- | :--- |
| Font | Chỉ `h1`, `h2` dùng VT323 (pixel, có tiếng Việt); `h3`, `h4`, nhãn, nút và thân bài dùng Be Vietnam Pro đậm, cỡ 17px cho dễ đọc |
| Góc | Mọi bo góc về 0 |
| Khối | `.bg-card`: viền 3px `--ink` + bóng cứng 6px; nút `.bg-accent`: **cam `#E8641B`**, chữ trắng đậm, viền 3px, sáng trên-trái, tối dưới-phải |
| Chữ phụ | Chữ mờ (`text-foreground/…`, `opacity-40…60`) ép về `#3A3F52` cho đủ tương phản |
| Ảnh | `.pixel-img`: viền + bóng cứng; lưới `Mosaic` (ảnh đầu 2×2) |
| Ảnh preview link | `public/og.jpg` (1200×630, mặt mentor Hồng, cắt từ `public/images/avatar.webp`), khai báo `openGraph` + `twitter` trong `layout.tsx` cho mọi trang |

| Thành phần | Nguồn |
| :--- | :--- |
| Navbar (mega menu), PageNavigation, OutcomeCard, ProductDetail | Chép từ `website/src/components/` |
| `AiTeen.tsx` (PageHeader, YouTube), `Gallery.tsx` (Mosaic) | Riêng aiteen |
| Ô thiếu dữ liệu | Khung viền đứt `.todo` |
