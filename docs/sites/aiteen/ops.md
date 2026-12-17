---
id: aiteen-ops
type: ops
site: aiteen
title: aiteen.danghong.me Ops
description: "Vận hành của aiteen.danghong.me: mã nguồn aiteen.danghong.me/ (Next.js static export), chưa có Pages project hay DNS."
description_en: "Operations for aiteen.danghong.me: source in aiteen.danghong.me/ (Next.js static export); no Pages project or DNS yet."
owner: hong
status: draft
version: 0.1
last_reviewed: 2026-12-17
ai_readable: true
---

# aiteen.danghong.me Ops

**Trạng thái (2026-12-17):** có mã nguồn `aiteen.danghong.me/` (lint, build qua; job CI `aiteen`). **Chưa deploy:** chưa có Pages project, chưa có CNAME. Thay cho kế hoạch `ai.danghong.me` cũ (Hồng quyết định 2026-12-17).

## Stack

Giống [nguvan](../nguvan/ops.md): Next.js 16 (App Router, `output: "export"`), TypeScript, Tailwind CSS 4. **Build cần mạng:** `/masters` và `/products-hub` đọc `https://media.danghong.me/api/website/*.json` lúc build như `website/` (`src/lib/content.ts`, đổi nguồn bằng `CONTENT_API_URL`). Sửa Masters/Products ở admin media thì phải build lại aiteen. Bằng chứng AI Teen nằm ở `src/lib/evidence.ts`, ảnh lớp ở `public/photos/`.

```bash
cd aiteen.danghong.me && npm ci && npm run dev    # :3000
npm run lint && npm run build                     # static export ra out/
```

## Các bước deploy

1. Tạo Pages project `danghong-aiteen` bằng **Connect to Git** (repo `hongdang023/danghong.me`, nhánh `main`, Root directory `aiteen.danghong.me`, build `npm run build`, output `out`, `NODE_VERSION=22`), theo [Deployment](../../ecosystem/deployment.md) §2.1. Không tạo bằng `wrangler pages project create`: project Direct Upload không nối Git được.
2. Tạo CNAME `aiteen` (proxied) trong zone `danghong.me` trỏ `danghong-aiteen.pages.dev` ([Infrastructure](../../ecosystem/infrastructure.md) §2).
3. Cập nhật bảng thành phần trong [Infrastructure](../../ecosystem/infrastructure.md), trang này, và đổi `status` các trang của site sang `active`.

## Việc còn mở

- Deploy theo các bước trên (cần Hồng đồng ý).
- Điền bằng chứng thật: xem [Content](content.md) mục "Việc còn mở".
