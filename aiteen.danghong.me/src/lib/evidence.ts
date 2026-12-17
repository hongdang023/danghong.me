// Bằng chứng về lớp AI Teen. Chỉ ghi dữ liệu có nguồn; ghi nguồn cạnh từng khối.
// `null` / mảng rỗng = chưa có dữ liệu: trang hiện ô "Đang cập nhật", không tự điền.

export const SUTUCON_URL = "https://sutucon.com";
export const CHALLENGE_URL = "https://challenge.sutucon.com";
export const YOUTUBE_URL = "https://www.youtube.com/@sutuconvn";
// Kênh liên hệ duy nhất sutucon.com đưa ra (đối chiếu 2026-12-17).
export const ZALO_URL = "https://zalo.me/0985679417";

// Theo Hồng (2026-12-17): Mentor AI Teen, hiện dạy học sinh cấp 1, 2, 3.
export const ROLE = "Mentor AI Teen tại Sư Tử Con";
export const LEVELS = "Học sinh cấp 1, 2, 3";

// Nguồn: https://sutucon.com (đối chiếu 2026-12-17).
export const METHOD = {
  tagline: "Trường học năng lực tương lai",
  slogan: "Con học để tạo ra điều có ích.",
  summary:
    "Học AI, tư duy phản biện và kỹ năng giải quyết vấn đề qua dự án và sản phẩm thực tế, có mentor đồng hành.",
};

export type Stat = { label: string; value: string | null };
export const stats: Stat[] = [
  { label: "Cấp học đang dạy", value: "Cấp 1 · 2 · 3" },
  { label: "Học sinh hoàn thành Website Challenge", value: "5" }, // challenge.sutucon.com: 3 Top 3 + 2 Finisher
  { label: "Học sinh đã học", value: null }, // TODO(Hồng)
  { label: "Khoá / lớp đã dạy", value: null }, // TODO(Hồng)
];

// Nguồn: https://dolphin.nemo12.com/albums/album-sutucon-ai-teen ("Lớp AI Teen 2026"), tải về public/photos.
export const photos = Array.from({ length: 22 }, (_, i) => `/photos/lop-${String(i + 1).padStart(2, "0")}.jpg`);

// Nguồn: https://challenge.sutucon.com (My Personal Website Challenge), đối chiếu 2026-12-17.
export type StudentWork = {
  name: string;
  grade: string;
  award?: string;
  summary: string;
  website: string;
  feedback: string;
  video?: string; // YouTube ID
};
export const studentWorks: StudentWork[] = [
  {
    name: "Anh Tú",
    grade: "Lớp 6 · THCS Thái Thịnh, Hà Nội",
    award: "Best Website Experience",
    summary: "Website giới thiệu bản thân kèm Arcade Zone 6 mini-game, đã thử trên điện thoại với 2 người dùng thật.",
    website: "https://about-tu.tudam04022015.workers.dev/",
    feedback: `${CHALLENGE_URL}/#/feedback?student=anh-tu`,
    video: "TXSk6XmaCTE",
  },
  {
    name: "Hạnh Chi",
    grade: "Lớp 8 · THCS Tân Định, Hà Nội",
    award: "Best Website Story",
    summary: "Câu chuyện cá nhân mạch lạc, nối 3 sở thích: luật hình sự (game có anti-cheat), karate và làm bánh.",
    website: "https://hanh-chi-portfolio.pages.dev/",
    feedback: `${CHALLENGE_URL}/#/feedback?student=hanh-chi`,
    video: "GLCWyj3yNd0",
  },
  {
    name: "Phúc Khánh",
    grade: "Lớp 8 · THCS Linh Đàm, Hà Nội",
    award: "Best Reflection",
    summary: "Bài phản tư 4F quan sát người dùng thật gặp khó trên điện thoại, rồi lập kế hoạch sửa giao diện.",
    website: "https://phuc-khanh-portfolio.pages.dev/",
    feedback: `${CHALLENGE_URL}/#/feedback?student=phuc-khanh`,
    video: "qESO-np6MxI",
  },
  {
    name: "Minh Khang",
    grade: "Lớp 7 · THCS Nhân Chính, Hà Nội",
    summary: "Website giúp người khác hiểu hơn về bản thân em; em còn tự làm game nhiều người chơi có server.",
    website: "https://minhkhan21.khang201473.workers.dev/",
    feedback: `${CHALLENGE_URL}/#/feedback?student=minh-khang`,
    video: "87UEG4zndFM",
  },
  {
    name: "Trí Minh",
    grade: "Lớp 7 · THCS Marie Curie, Hà Nội",
    summary: "Kết hợp thông tin cá nhân với trò chơi tương tác; website giúp mẹ thư giãn sau giờ làm.",
    website: "https://broken-violet-064c.triminhnguyencanh.workers.dev/",
    feedback: `${CHALLENGE_URL}/#/feedback?student=tri-minh`,
    video: "XIfGhjbYynE",
  },
];

// Nguồn: kênh YouTube @sutuconvn (đối chiếu 2026-12-17).
export type Clip = { id: string; title: string };
export const mentorClips: Clip[] = [
  { id: "r9NS_bRb41o", title: "Từ nhờ AI viết hộ đến tự viết suy nghĩ thật của mình | Cô Hồng kể về Khánh Linh" },
];
export const parentClips: Clip[] = [
  { id: "Wil_AqMHtLA", title: "Thay đổi lớn nhất của con sau khi học AI: tự tin hơn | Chị Loan, mẹ Minh Khang" },
  { id: "fPgq-9iMggs", title: "“Con happy hơn đã là một thành công” – Chị Hạnh, bác của Minh Khang" },
  { id: "FMbSPYoj_eI", title: "Từ lo lắng đến tự tin: con biết khi nào nên dùng AI | Chị Kim Huế, mẹ Khánh Linh" },
];
export const studentClips: Clip[] = [
  { id: "eJd3MSnQjGc", title: "“Tự làm mà được điểm cao thì con vui hơn” – Khánh Linh, lớp 7" },
];
