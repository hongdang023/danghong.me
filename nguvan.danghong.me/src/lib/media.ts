// Ảnh lớp học và video của cô Hồng. File nằm ngoài repo: ảnh và video buổi học ở R2 của media
// (dùng chung với website/src/lib/classes.ts), video chia sẻ ở video.danghong.me.
// Không ghi tên, trường, lớp của học sinh trong alt, tiêu đề và mô tả.
const CLASS_BASE = "https://media.danghong.me/website/classes";

export type ClassPhoto = { src: string; alt: string; caption: string };
export type Video = { slug: string; title: string; text: string; src: string; poster: string };
export type VideoTopic = { id: string; title: string; videos: Video[] };

export const CLASS_PHOTOS: ClassPhoto[] = [
  { src: `${CLASS_BASE}/van-02.webp`, alt: "Cô Hồng và ba bạn nhỏ quanh bàn tròn, trên bàn có sách Ngữ văn và laptop", caption: "Nhóm nhỏ, bạn nào cũng được nói" },
  { src: `${CLASS_BASE}/van-05.webp`, alt: "Một bạn nhỏ nhìn từ phía sau, đang chơi game bước vào tác phẩm văn học", caption: "Vào vai nhân vật trước khi phân tích" },
  { src: `${CLASS_BASE}/van-01.webp`, alt: "Cô Hồng ngồi cùng bàn với một bạn nhỏ đang học trên laptop", caption: "Cô ngồi cùng, em tự đọc và tự trả lời" },
];

export const CLASS_VIDEO: Video = {
  slug: "mot-buoi-hoc",
  title: "Từ “em sợ nhất môn Văn” đến lúc tự viết được",
  text: "Một phút gói lại một buổi học trực tuyến: em kể vì sao sợ Văn, nghe bài hát từ bài thơ Tuổi Ngựa, chơi game rồi tự viết câu của mình.",
  src: `${CLASS_BASE}/video-van-hoc-sinh.mp4`,
  poster: `${CLASS_BASE}/video-van-hoc-sinh.webp`,
};

const talk = (slug: string, title: string, text: string): Video => {
  const base = `https://video.danghong.me/media/${slug}/cohong_${slug}_16x9_v2`;
  return { slug, title, text, src: `${base}.mp4`, poster: `${base}_thumb.jpg` };
};

// Tiêu đề và chủ đề theo video.danghong.me; mô tả tóm từ phụ đề của từng video.
export const VIDEO_TOPICS: VideoTopic[] = [
  {
    id: "dong-hanh",
    title: "Đồng hành cùng con",
    videos: [
      talk("con-bi-3-diem", "Con bị 3 điểm Văn là con kém?", "Điểm thấp có nhiều nguyên nhân. Trước khi mua thêm văn mẫu, hãy tìm xem con đang vướng ở đâu."),
      talk("hoi-con-ve-ngu-van", "Con chép bài văn mẫu từ ChatGPT?", "Bài soạn đầy đủ chưa chắc là con đã hiểu. Vài câu hỏi để bố mẹ nghe con tự kể lại."),
    ],
  },
  {
    id: "rao-can",
    title: "Tâm lý và rào cản",
    videos: [
      talk("con-khoc-sau-gio-hoc", "Con khóc sau giờ học Văn, bố mẹ nên làm gì?", "Đừng vội hỏi con được mấy điểm. Ở lớp, các em được phép viết chưa hay và được nói mình chưa hiểu."),
      talk("phai-co-nang-khieu", "Phải có năng khiếu mới học được Văn?", "Nhiều em không thiếu cảm xúc, chỉ chưa biết cách chuyển cảm xúc thành lời."),
      talk("hoi-lai-5-lan", "Học sinh hỏi lại 5 lần có đáng sợ không?", "Hỏi lại nhiều lần không phải là kém. Đáng lo hơn là không hiểu mà không dám hỏi."),
      talk("so-cam-nhan-ca-nhan", "Học sinh sợ nói cảm nhận của riêng mình", "Mỗi em có thể cảm nhận khác nhau, miễn là lý giải được bằng chi tiết trong tác phẩm."),
    ],
  },
  {
    id: "phuong-phap",
    title: "Cách cô dạy",
    videos: [
      talk("co-can-nang-khieu", "Có cần năng khiếu để học Văn?", "Lấy Dế Mèn làm ví dụ: nghe chuyện và nhìn hình ảnh trước, đọc và phân tích sau."),
      talk("nghe-truoc-khi-doc", "Nghe một tác phẩm trước khi đọc nó thì sao?", "Bài hát, podcast hay một cuộc tranh luận có thể khiến các em muốn khám phá tác phẩm."),
      talk("co-to-cpa", "Học Văn tả cảnh biển mà không hình dung được?", "Với Cô Tô, các em nghe tiếng biển và nhìn khung hình trước, rồi mới bàn về câu chữ của Nguyễn Tuân."),
      talk("lao-hac-cpa", "Thuộc văn mẫu mà gặp đề mới vẫn bí?", "Ba bước với Lão Hạc để các em tự đi đến nhận định, không phải học thuộc nhận định có sẵn."),
    ],
  },
  {
    id: "triet-ly",
    title: "Điều cô tin",
    videos: [
      talk("big-idea", "Học xong một tác phẩm, học sinh mang theo điều gì?", "Từ Bến Quê, cô mong các em rời lớp với một câu hỏi mới cho chính cuộc sống của mình."),
      talk("hoc-nhieu-tac-pham", "Học càng nhiều tác phẩm càng tốt?", "Vì sao cô chọn ít tác phẩm hơn, nhưng quay lại mỗi tác phẩm nhiều lần."),
    ],
  },
];

const FEATURED = ["con-bi-3-diem", "con-khoc-sau-gio-hoc", "co-can-nang-khieu"];
const ALL = VIDEO_TOPICS.flatMap((t) => t.videos);
/** Ba video ở trang chủ. */
export const FEATURED_VIDEOS = FEATURED.flatMap((s) => ALL.filter((v) => v.slug === s));
