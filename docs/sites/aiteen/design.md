---
id: aiteen-design
type: design
site: aiteen
title: aiteen.danghong.me Design
description: "Thiết kế của aiteen.danghong.me: dùng nguyên theme Sư Tử Con từ brand gốc, lõi design system chung, footer hệ sinh thái."
description_en: "aiteen.danghong.me design: the Sư Tử Con theme as-is from the brand, the shared design core, and the ecosystem footer."
owner: hong
status: draft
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

**Hiện trạng (2026-12-17):** Hồng quyết định lấy nguyên **cách trình bày của danghong.me** (mega menu, thẻ, typography Inter, bảng màu Warm Apple) cho cả site, kể cả trang AI Teen; `globals.css` chép từ `website/`. Theme [sutucon](../../ecosystem/design-system/themes/sutucon.md) chỉ áp cho nội dung brand (tên, slogan, link). Lý do phụ: https://sutucon.com/brand chưa công bố token (TS1).

| Thành phần | Nguồn |
| :--- | :--- |
| Navbar (mega menu), PageNavigation, OutcomeCard, ProductDetail | Chép từ `website/src/components/` |
| Thẻ sản phẩm học sinh, khối video YouTube, lưới ảnh dạng masonry | Riêng aiteen (`src/app/page.tsx`) |
| Ô thiếu dữ liệu | Khung viền đứt `.todo` |
