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
const numbered = (prefix: string, n: number) =>
  Array.from({ length: n }, (_, i) => `/photos/${prefix}-${String(i + 1).padStart(2, "0")}.jpg`);
// Đã gỡ lop-14, lop-21: ảnh chụp nhóm chat (2026-12-23).
export const photos = numbered("lop", 22).filter((p) => !/lop-(14|21)\.jpg$/.test(p));
// Nguồn: album "NEMO AI (Offline Class)" và "NGUVAN12" trên dolphin.nemo12.com (2026-12-23), đã bỏ ảnh trùng và metadata.
export const offlinePhotos = numbered("offline", 8);
export const vanPhotos = numbered("van", 7);

// Nguồn: https://challenge.sutucon.com (My Personal Website Challenge), đối chiếu 2026-12-17.
export type StudentWork = {
  slug: string;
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
    slug: "anh-tu",
    name: "Anh Tú",
    grade: "Lớp 6 · THCS Thái Thịnh, Hà Nội",
    award: "Best Website Experience",
    summary: "Website giới thiệu bản thân kèm Arcade Zone 6 mini-game, đã thử trên điện thoại với 2 người dùng thật.",
    website: "https://about-tu.tudam04022015.workers.dev/",
    feedback: `${CHALLENGE_URL}/#/feedback?student=anh-tu`,
    video: "TXSk6XmaCTE",
  },
  {
    slug: "hanh-chi",
    name: "Hạnh Chi",
    grade: "Lớp 8 · THCS Tân Định, Hà Nội",
    award: "Best Website Story",
    summary: "Câu chuyện cá nhân mạch lạc, nối 3 sở thích: luật hình sự (game có anti-cheat), karate và làm bánh.",
    website: "https://hanh-chi-portfolio.pages.dev/",
    feedback: `${CHALLENGE_URL}/#/feedback?student=hanh-chi`,
    video: "GLCWyj3yNd0",
  },
  {
    slug: "phuc-khanh",
    name: "Phúc Khánh",
    grade: "Lớp 8 · THCS Linh Đàm, Hà Nội",
    award: "Best Reflection",
    summary: "Bài phản tư 4F quan sát người dùng thật gặp khó trên điện thoại, rồi lập kế hoạch sửa giao diện.",
    website: "https://phuc-khanh-portfolio.pages.dev/",
    feedback: `${CHALLENGE_URL}/#/feedback?student=phuc-khanh`,
    video: "qESO-np6MxI",
  },
  {
    slug: "minh-khang",
    name: "Minh Khang",
    grade: "Lớp 7 · THCS Nhân Chính, Hà Nội",
    summary: "Website giúp người khác hiểu hơn về bản thân em; em còn tự làm game nhiều người chơi có server.",
    website: "https://minhkhan21.khang201473.workers.dev/",
    feedback: `${CHALLENGE_URL}/#/feedback?student=minh-khang`,
    video: "87UEG4zndFM",
  },
  {
    slug: "tri-minh",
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

// Ảnh riêng của từng em. Nguồn: album "<Tên> (Nemo AI)" trên dolphin.nemo12.com, tải về public/students/<slug>/NN.jpg.
// Hồng đồng ý đăng công khai (2026-12-17). Đã BỎ ảnh chụp tin nhắn, chuyển khoản, trang quản trị.
// faces = ảnh có mặt em; works = ảnh chụp website/sản phẩm, chứng nhận; reflections = bài phản tư 4F.
type StudentAlbum = { faces: string[]; works: string[]; reflections: string[] };
export const studentAlbums: Record<string, StudentAlbum> = {
  "anh-tu": { faces: ["01", "24", "25", "03"], works: ["15", "16", "17", "18", "19", "20", "23", "05", "09"], reflections: ["12", "13", "14", "22"] },
  "hanh-chi": { faces: ["20", "21"], works: ["01", "03", "04", "12", "13", "14", "15", "16", "17", "18", "19", "02"], reflections: ["08", "09", "10", "11"] },
  "phuc-khanh": { faces: ["08"], works: ["04", "05", "06"], reflections: ["01", "02", "03"] },
  "minh-khang": { faces: ["01"], works: ["07", "08"], reflections: ["04", "05", "06"] },
  "tri-minh": { faces: ["01"], works: ["03", "04"], reflections: ["05", "06", "07"] },
  "hoang-bach": { faces: ["01", "04", "02", "03", "05"], works: [], reflections: [] },
};
const toPath = (slug: string) => (n: string) => `/students/${slug}/${n}.jpg`;
export const studentFaces = (slug: string) => (studentAlbums[slug]?.faces ?? []).map(toPath(slug));
export const studentWorkShots = (slug: string) => (studentAlbums[slug]?.works ?? []).map(toPath(slug));
export const studentReflections = (slug: string) => (studentAlbums[slug]?.reflections ?? []).map(toPath(slug));
export const studentPhotos = (slug: string) => [...studentFaces(slug), ...studentWorkShots(slug), ...studentReflections(slug)];

// Học sinh có album ảnh nhưng chưa có trong Website Challenge.
export const otherStudents = [{ slug: "hoang-bach", name: "Hoàng Bách", grade: "Lớp AI Teen · TP.HCM" }];

// Video dựng từ buổi học thật. Nguồn: content-factory/private/video-hoc-vien/mau (mã ghi cạnh từng video).
// Cấp học theo danh sách học viên (đối chiếu 2026-12-23); em nào chưa rõ thì để trống.
// File nằm trên R2 danghong-media (không để trong git), gỡ một video = xoá object + xoá dòng ở đây.
// Hồng xác nhận phụ huynh đồng ý đăng công khai (2026-12-23).
export const CLASS_VIDEO_BASE = "https://media.danghong.me/aiteen/videos";
export type ClassVideo = { file: string; name: string; level?: string; title: string };
// Trang này chỉ đăng video của lớp AI Teen (Hồng, 2026-12-23): không thêm video Ngữ văn, tiếng Anh.
export const classVideos: ClassVideo[] = [
  { file: "ai-tu", name: "Anh Tú", level: "Cấp 2", title: "Xấu thì làm lại: em kể về website tự làm" }, // HV02-16
  { file: "ai-khanh-linh", name: "Khánh Linh", level: "Cấp 2", title: "Từ “có nhiều cái em không biết” đến tự làm website" }, // HV02-01
  { file: "ai-thai-minh", name: "Thái Minh", level: "Cấp 2", title: "Tự chế một bài thơ để thử xem AI có nói sai không" }, // HV02-13
  { file: "ai-hoang-bach", name: "Hoàng Bách", level: "Cấp 2", title: "Làm một app bóng đá mới trong một buổi" }, // HV04-22
];

// Phim hành trình 2026 của 6 học viên. Nguồn: nút "Tải video hành trình" ở 6 trang tổng kết (SuTuCon/*-2026, *-graduation).
export const journeyVideos: ClassVideo[] = [
  { file: "hanh-trinh-anh-tu", name: "Anh Tú", level: "Cấp 2", title: "Hành trình AI Teen 2026" },
  { file: "hanh-trinh-hanh-chi", name: "Hạnh Chi", level: "Cấp 2", title: "Hành trình AI Teen 2026" },
  { file: "hanh-trinh-minh-khang", name: "Minh Khang", level: "Cấp 2", title: "Hành trình AI Teen 2026" },
  { file: "hanh-trinh-khanh-ngan", name: "Khánh Ngân", level: "Cấp 2", title: "Hành trình AI Teen 2026" },
  { file: "hanh-trinh-phuc-khanh", name: "Phúc Khánh", level: "Cấp 2", title: "Hành trình AI Teen 2026" },
  { file: "hanh-trinh-tri-minh", name: "Trí Minh", level: "Cấp 2", title: "Hành trình AI Teen 2026" },
];
