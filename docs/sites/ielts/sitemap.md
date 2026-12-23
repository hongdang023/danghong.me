---
id: ielts-sitemap
type: sitemap
site: ielts
title: ielts.danghong.me Sitemap
description: "Sitemap của ielts.danghong.me: Landing, About Hồng, Teaching Method, Resources, Students, Newsletter; mega-menu theo kiểu danghong.me."
description_en: "Sitemap for ielts.danghong.me: Landing, About Hồng, Teaching Method, Resources, Students, Newsletter; danghong.me-style mega-menu."
owner: hong
status: active
version: 1.0
last_reviewed: 2026-12-23
ai_readable: true
---

# ielts.danghong.me Sitemap

Cấu trúc do Hồng chốt 2026-11-11, thay cho cấu trúc theo mục tiêu (xét tuyển, du học, ra trường) ở bản 0.2. Mục đích của site là **xây niềm tin cho Hồng**; mục tiêu của người đọc (xét tuyển, du học, ra trường) chỉ là cách mở đầu ở Landing, không còn là trang riêng.

Các route dưới đây **đã có trong mã nguồn và đang chạy** (2026-11-12). Route cũ được chuyển bằng `ielts/public/_redirects`. Từ 2026-12-23 có năm toolkit dưới `/resources/`, cùng `sitemap.xml`, `robots.txt`, trang 404, icon và ảnh chia sẻ; thêm trang mới thì thêm vào `src/app/sitemap.ts`. Chưa có `/newsletter/<slug>/` vì chưa có bài viết.

```text
/ ..................... Lời chào, chọn vai trò và mục tiêu; cô là ai, cô dạy thế nào, ảnh lớp, công cụ, liên hệ
├── /about/ ........... Chân dung và lời giới thiệu, bốn thẻ vào trang con
│   ├── /about/journey/ ....... Bốn chặng và vì sao chọn giáo dục
│   ├── /about/beliefs/ ....... Năm niềm tin
│   ├── /about/education/ ..... Phiếu điểm IELTS và trường học
│   └── /about/hobbies/ ....... Improv, phim, vẽ, viết
├── /teaching-method/ . Thông điệp và bốn thẻ vào trang con
│   ├── /teaching-method/philosophy/ ... Ba nguyên tắc, cơ sở competency-based và inquiry-based
│   ├── /teaching-method/cycle/ ........ Learning Cycle tương tác, có ví dụ
│   ├── /teaching-method/descriptors/ .. Bốn tiêu chí Speaking, sub-skills (#subskills)
│   ├── /teaching-method/stories/ ...... Bốn chuyện lớp học
│   │   └── speaking/ reading/ listening/ writing/ ... Mỗi chuyện một trang
│   └── /teaching-method/sources/ ...... Danh sách nguồn, đích của mọi số [n]
├── /resources/ ....... Năm công cụ và các website học IELTS
│   ├── /resources/tinh-diem/ .... Tính Overall, khoảng cách tới mục tiêu, số câu đúng sang band
│   ├── /resources/dem-nguoc/ .... Tính ngược ngày thi từ hạn nộp, kiểm phiếu cũ còn trong 2 năm
│   ├── /resources/ky-thi/ ....... Cấu trúc bốn phần thi, cách chấm, hiệu lực, thi lại một kỹ năng
│   ├── /resources/chon-noi-hoc/ . 5 câu hỏi chọn nơi học
│   └── /resources/tra-cuu/ ...... Điểm cần đạt: danh sách trường và bốn bước tự tìm quy chế
├── /students/ ........ Ảnh, video lớp học (chỉ hiện khi có đồng ý), lời học viên
│   └── /students/reflect/ ....... Phần tự tổng kết của một học viên
└── /newsletter/ ...... Chuyện lớp học và bài trên Substack
    └── /newsletter/<slug>/ ... Một bài viết (chưa có)

/hoi-dap/ , /quyen-rieng-tu/ .... Chỉ ở footer
```

## Mega-menu (kiểu danghong.me)

Rê chuột hoặc focus bằng bàn phím mở một hàng mục con (icon, tên, một dòng phụ). Rút gọn 2026-12-23: không chia nhóm, không thẻ nổi bật; Students và Newsletter là link thẳng vì mỗi trang chỉ có hai phần. **Mỗi mục con là một trang riêng** (Hồng yêu cầu 2026-12-23), không còn là một đoạn trong trang dài. Link cũ dạng `/about/#beliefs` được `OldAnchors` chuyển sang trang mới. Trên điện thoại, mỗi mục cấp 1 mở ra các mục con. Cuối mỗi trang trong menu có Trang trước và Trang sau (`PageNav`), theo thứ tự menu. Cuối thanh: nút **Hỏi cô Hồng** (viền).

| Cấp 1 | Mục con |
| :--- | :--- |
| **About Hồng** | My Journey · Core Beliefs · Education · Hobbies |
| **Teaching Method** | Triết lý · Learning Cycle · Band Descriptors · Chuyện lớp học |
| **Resources** | Điểm cần đạt · Tính điểm · Đếm ngược · Kỳ thi IELTS · Chọn nơi học |
| **Students** | Không có |
| **Newsletter** | Không có |

## Mỗi trang giải quyết nghi ngờ nào

| Trang | Nghi ngờ về Hồng mà nó xoá | Bằng chứng chính |
| :--- | :--- | :--- |
| Landing | "Người này giúp được việc mình cần không?" | Ảnh thật, một lời hứa theo mục tiêu, nơi dạy |
| About Hồng | "Người này là ai, giỏi thật không?" | Hành trình, niềm tin, học vấn, điểm IELTS thật |
| Teaching Method | "Dạy khác chỗ khác ở điểm nào?" | Triết lý, sub-skills, Band Descriptors, câu chuyện thật |
| Resources | "Hồng có thật sự giúp mình tự học không?" | Công cụ dùng được ngay |
| Students | "Học viên khác nghĩ gì?" | Ảnh, lời nói, ảnh chụp phản hồi (có đồng ý) |
| Newsletter | "Hồng hiểu sâu đến đâu, có nói có nguồn không?" | Bài viết có trích nguồn uy tín |

Footer chỉ một dòng: Hỏi đáp · Quyền riêng tư. Hồng yêu cầu bỏ dòng "Một phần của danghong.me" ngày 2026-12-23, là ngoại lệ của [Core](../../ecosystem/design-system/core.md) §5.

## Việc còn mở

| # | Việc |
| :--- | :--- |
| SM2 | Newsletter lưu trên site (D1, qua media admin) hay chỉ link sang Substack: xem [brief](brief.md) IE7. |
