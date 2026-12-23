---
id: adr-005
type: adr
site: docs
title: ADR-005 — Nemo Sea theme for ielts
description: "ADR-005: ielts.danghong.me chuyển từ Warm Reef sang Nemo Sea, theo khung hình video lớp học Nemo12; thay thế ADR-004."
description_en: "ADR-005: ielts.danghong.me moves from Warm Reef to Nemo Sea, following the Nemo12 class video frame; supersedes ADR-004."
owner: hong
status: active
version: 1.0
last_reviewed: 2026-12-23
ai_readable: true
---

# ADR-005 — Theme Nemo Sea cho ielts

**Ngày:** 2026-12-23 · **Trạng thái:** active · **Thay thế:** [ADR-004](adr-004-hybrid-theme-for-ielts.md)

## Bối cảnh

Site bắt đầu có video lớp học đã dựng theo nhận diện Nemo12. Đặt trên nền ấm và chữ Inter của Warm Reef, video và trang trông như hai thương hiệu. Hồng gửi một khung hình video và yêu cầu design system của site đi theo khung hình đó.

## Quyết định

- ielts.danghong.me dùng [Nemo Sea](../ecosystem/design-system/themes/nemo-sea.md): màu, chữ và hình khối lấy từ video.
- Giữ luật tối giản, nét bút chữa bài và định vị "người đồng hành ấm áp, có bằng chứng".
- Vẫn là ngoại lệ của [ADR-002](adr-002-brand-themes-from-source.md), chỉ cho ielts: giá trị được ghi trong trang theme.

## Hệ quả

- Khi bộ dựng video đổi màu hoặc chữ, xem lại trang theme.
- Vẫn cần Nemo12 đồng ý (việc IE3).
