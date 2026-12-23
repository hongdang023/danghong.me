// Ba lớp Hồng đang dạy, dùng ở trang chủ, /classes và /classes/[id].
// Ảnh và video: `npm run dev` đọc public/classes/ (không lên Git), bản build đọc R2.
// Mỗi lớp chỉ 3 ảnh và 3 video. Mỗi video trả lời một câu hỏi của bố mẹ; thêm cái mới thì bỏ cái cũ.
// Không ghi họ tên, trường, lớp của học sinh trong alt và tiêu đề.
const BASE =
  process.env.NODE_ENV === "development" ? "/classes" : "https://media.danghong.me/website/classes";

export const classMedia = (file: string) => `${BASE}/${file}`;

export interface ClassPhoto {
  file: string;
  alt: string;
  /** Dòng chữ hiện dưới ảnh ở trang lớp. */
  caption?: string;
}
export interface ClassVideo {
  /** Câu hỏi của bố mẹ mà video trả lời. */
  title: string;
  desc: string;
  /** Tên file không đuôi trong thư mục classes: <file>.mp4 và ảnh bìa <file>.webp. */
  file?: string;
  /** Thư mục video cô Hồng trên video.danghong.me. */
  hosted?: string;
  /** ID YouTube, kênh @sutuconvn. */
  youtube?: string;
  vertical?: boolean;
}
/** Nguồn phát và ảnh bìa của một video tự lưu (không phải YouTube). */
export function videoSource(v: ClassVideo) {
  const base = v.hosted
    ? `https://video.danghong.me/media/${v.hosted}/cohong_${v.hosted}_16x9_v2`
    : classMedia(v.file ?? "");
  return { src: `${base}.mp4`, poster: v.hosted ? `${base}_thumb.jpg` : `${base}.webp` };
}

export interface TeachingClass {
  id: "van" | "ielts" | "ai-teen";
  label: string;
  role: string;
  question: string;
  desc: string;
  site: string;
  siteLabel: string;
  cover: ClassPhoto;
  photos: ClassPhoto[];
  videos: ClassVideo[];
}

export const CLASSES: TeachingClass[] = [
  {
    id: "van",
    label: "Ngữ văn",
    role: "Cô Hồng dạy Văn",
    question: "Con sợ môn Văn?",
    desc: "Con nghe, đọc và chơi để hiểu tác phẩm trước, rồi mới viết. Không cần có năng khiếu mới học được Văn.",
    site: "https://nguvan.danghong.me",
    siteLabel: "Xem lớp Ngữ văn",
    cover: { file: "van-02.webp", alt: "Cô Hồng và ba bạn nhỏ quanh bàn tròn trong buổi học Văn" },
    photos: [
      { file: "van-05.webp", alt: "Một bạn nhỏ chơi game bước vào tác phẩm văn học", caption: "Vào vai nhân vật để hiểu truyện trước khi phân tích." },
      { file: "van-01.webp", alt: "Cô Hồng ngồi cùng một bạn nhỏ bên laptop", caption: "Cô ngồi cạnh, con tự đọc và tự trả lời." },
      { file: "van-02.webp", alt: "Cô Hồng và ba bạn nhỏ quanh bàn tròn trong buổi học Văn", caption: "Nhóm nhỏ, bạn nào cũng được nói." },
    ],
    videos: [
      { hosted: "con-bi-3-diem", title: "Điểm Văn thấp, có phải con kém?", desc: "Vì sao con được 3, 4 điểm và nên bắt đầu gỡ từ đâu." },
      { hosted: "co-can-nang-khieu", title: "Con không có năng khiếu thì học thế nào?", desc: "Cô Hồng lấy Dế Mèn làm ví dụ: nghe và nhìn trước, đọc và phân tích sau." },
      { file: "video-van-hoc-sinh", title: "Một buổi học diễn ra thế nào?", desc: "Một bạn đi từ lúc bí đến lúc viết được, gói trong một phút.", vertical: true },
    ],
  },
  {
    id: "ielts",
    label: "IELTS & tiếng Anh",
    role: "IELTS/English Mentor",
    question: "Con đang ở A1, A2 hay cần IELTS?",
    desc: "Con học đúng trình độ của mình theo lộ trình CEFR, từ A1, A2 đi dần lên, rồi luyện IELTS khi cần chứng chỉ.",
    site: "https://ielts.danghong.me",
    siteLabel: "Xem lớp IELTS",
    cover: { file: "en-04.webp", alt: "Cô Hồng và ba bạn ngồi học trực tiếp quanh bàn dài" },
    photos: [
      { file: "en-04.webp", alt: "Cô Hồng và ba bạn ngồi học trực tiếp quanh bàn dài", caption: "Học trực tiếp theo nhóm nhỏ, mỗi bạn làm bài đúng trình độ." },
      { file: "walk-05.webp", alt: "Nhóm Nemo Walk trao đổi trên phố", caption: "Nemo Walk: mang tiếng Anh ra phố." },
      { file: "walk-02.webp", alt: "Nhóm Nemo Walk chụp ảnh trước Nhà thờ Lớn Hà Nội", caption: "Cả nhóm trước Nhà thờ Lớn Hà Nội." },
    ],
    videos: [
      { file: "video-en-ng-mh06", title: "Con học tiếng Anh để làm được gì?", desc: "Trong game London, một bạn tự hỏi mua vé và mua thuốc đau đầu." },
      { file: "video-en-ng-mh09", title: "Con làm sai thì sao?", desc: "Bài dễ mà vẫn sai, một bạn tự tìm ra lý do." },
      { file: "video-en-hoc-sinh", title: "Con sẽ khác đi thế nào?", desc: "Từ lượt nói đầu tiên đến những lượt sau của cùng một bạn." },
    ],
  },
  {
    id: "ai-teen",
    label: "AI Teen",
    role: "Mentor lớp AI Teen",
    question: "Con dùng AI mỗi ngày?",
    desc: "Con học cách dùng AI vào việc học và tự tay làm ra website của riêng mình.",
    site: "https://aiteen.danghong.me",
    siteLabel: "Xem lớp AI Teen",
    cover: { file: "ai-03.webp", alt: "Cô Hồng đứng lớp AI Teen, các bạn ngồi quanh bàn dài" },
    photos: [
      { file: "ai-03.webp", alt: "Cô Hồng đứng lớp AI Teen, các bạn ngồi quanh bàn dài", caption: "Mỗi bạn một máy, vừa nghe vừa làm." },
      { file: "ai-05.webp", alt: "Một bạn đứng xem bạn mình làm website", caption: "Làm xong thì đưa bạn xem thử." },
      { file: "ai-06.webp", alt: "Hai bạn bắt tay trong hoạt động của lớp", caption: "Có bạn để cùng làm, cùng góp ý." },
    ],
    videos: [
      { youtube: "87UEG4zndFM", title: "Con làm ra được gì?", desc: "Một bạn lớp 7 kể về game nhiều người chơi mà bạn tự làm cả server." },
      { youtube: "eJd3MSnQjGc", title: "Con có để AI làm hộ không?", desc: "Một bạn lớp 7 kể khi nào thì hỏi AI và vì sao chọn tự viết bài." },
      { youtube: "FMbSPYoj_eI", title: "Bố mẹ khác thấy sao?", desc: "Một người mẹ kể vì sao chị chuyển từ lo lắng sang tự tin." },
    ],
  },
];

/** Trang chủ: ba lời hứa ở lời chào, mỗi lời một bằng chứng từ một lớp. */
export const PROOFS = [
  {
    title: "Con tự làm được",
    desc: "Ở AI Teen, con tự tay làm website và game của mình.",
    file: "ai-05.webp",
    alt: "Một bạn làm website, một bạn đứng xem",
    href: "/classes/ai-teen#video",
  },
  {
    title: "Con tự nhìn lại được",
    desc: "Ở lớp tiếng Anh, làm sai thì con tự tìm ra vì sao.",
    file: "en-04.webp",
    alt: "Cô Hồng và ba bạn ngồi học tiếng Anh quanh bàn dài",
    href: "/classes/ielts#video",
  },
  {
    title: "Con thấy mình tiến bộ",
    desc: "Ở lớp Văn, đầu buổi còn bí, cuối buổi con viết được.",
    file: "van-01.webp",
    alt: "Cô Hồng ngồi cùng một bạn nhỏ trong buổi học Văn",
    href: "/classes/van#video",
  },
];
