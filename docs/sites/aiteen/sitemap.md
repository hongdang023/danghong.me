---
id: aiteen-sitemap
type: sitemap
site: aiteen
title: aiteen.danghong.me Sitemap
description: "Sitemap dự kiến của aiteen.danghong.me: các trang chính và CTA dẫn về Sư Tử Con. Bản nháp, chưa có route thật."
description_en: "Planned sitemap for aiteen.danghong.me: main pages and the CTA that leads to Sư Tử Con. Draft, no live routes."
owner: hong
status: active
version: 0.1
last_reviewed: 2026-10-23
ai_readable: true
---

# aiteen.danghong.me Sitemap

```text
/ ................ Trang chủ theo bố cục danghong.me: hero + tường ảnh các em, About Hồng, CTA, 4 thẻ dẫn vào AI Teen
├── /lop-hoc/ .... Lớp AI Teen: số liệu, phương pháp, CTA học thử
├── /anh-lop/ .... Gương mặt AI Teen (6 em) + album Lớp AI Teen 2026, Buổi học AI trực tiếp, Lớp Ngữ văn
├── /san-pham/ ... Thẻ 5 em Website Challenge + các bạn khác
│   └── /san-pham/<slug>/  Trang từng em: website, nhận xét, video, Khoảnh khắc / Sản phẩm / Phản tư 4F
├── /video/ ...... Phim hành trình 2026 (6 em) · Trong buổi học AI Teen · Hồng kể · Phụ huynh · Học sinh (YouTube)
├── /about/ ...... #journey · #beliefs · #education · #media (chép từ danghong.me)
├── /masters/ .... #organizations · #life-mentors; /masters/<id>/ (từ masters.json)
└── /products-hub/ ?cat=education | operations | gems | life (products.json + chuỗi game Ngữ văn ở src/lib/story-games.ts, chép từ website)
```

Mega menu giống danghong.me; mục AI Teen dẫn tới 4 trang con (`/lop-hoc`, `/anh-lop`, `/san-pham`, `/video`). 4 mục: **AI Teen**, **About**, **Masters**, **Products**. Nút phải: "Newsletter" (bản tin Sư Tử Con, https://sutuconschool.substack.com) và "Học thử (Zalo)". Thanh Page Navigation đi theo thứ tự: Lớp AI Teen → Ảnh lớp học → Sản phẩm học sinh → Video → Journey → Core Beliefs → Education → Media → Organizations → Life Mentors → Products → AI Assistants.

Footer: dải "Một phần của danghong.me" ([Core](../../ecosystem/design-system/core.md) §5).
