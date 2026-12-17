---
id: nguvan-ops
type: ops
site: nguvan
title: nguvan.danghong.me Ops
description: "Vận hành của nguvan.danghong.me: static export Next.js trên Cloudflare Pages (danghong-nguvan), CNAME nguvan.danghong.me."
description_en: "Operations for nguvan.danghong.me: Next.js static export deployed on Cloudflare Pages (danghong-nguvan)."
owner: hong
status: active
version: 1.0
last_reviewed: 2026-12-10
ai_readable: true
---

# nguvan.danghong.me Ops

**Trạng thái (2026-11-11):** có mã nguồn `nguvan/` (lint, build qua; job CI `nguvan`). Đã deploy: Pages project `danghong-nguvan` (Connect to Git, repo `hongdang023/danghong.me`, nhánh `main`, Root directory `nguvan.danghong.me` (đổi từ `nguvan` ngày 2026-12-17), build `npm run build`, output `out`, `NODE_VERSION=22`), tài khoản Cloudflare chứa các Pages project; CNAME `nguvan` (proxied) trong zone `danghong.me` trỏ `danghong-nguvan.pages.dev`. Tạo ngày 2026-11-11 qua Cloudflare API, cấu hình giống `danghong-me`.

## Stack

Giống [ielts](../ielts/ops.md): Next.js (App Router, `output: "export"`), TypeScript, Tailwind CSS 4. Không gọi API, build không cần mạng. Next.js ở bản này khác bản quen thuộc: đọc `node_modules/next/dist/docs/`.

```bash
cd nguvan && npm ci && npm run dev    # :3000
npm run lint && npm run build         # static export ra out/
```

## Việc còn mở

- Chốt NV1–NV3 trong [brief](brief.md).
