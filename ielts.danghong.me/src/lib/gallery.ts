// Student photos and videos, published with consent confirmed by Hồng on 2026-12-23 (docs/sites/ielts/content.md §7).
// Files live in media (R2), never in this public repo. No learner names here.
const BASE = "https://media.danghong.me/ielts/students";

export interface Photo { file: string; alt: string; caption: string }
export interface Clip { file: string; who?: string; title: string }

const PHOTOS: Photo[] = [
  { file: "speaking-room", alt: "Cô Hồng và các bạn trong một buổi nói tiếng Anh trực tuyến", caption: "Nemo Speak, trực tuyến" },
  { file: "walk-group", alt: "Cả nhóm chụp trước Nhà thờ Lớn Hà Nội", caption: "Nemo Walk, Hà Nội" },
  { file: "walk-pair", alt: "Cô Hồng và một bạn học viên trên phố", caption: "Nemo Walk, Hà Nội" },
  { file: "class-room", alt: "Cô Hồng ngồi cạnh các bạn đang làm bài trên máy tính", caption: "Lớp Nemo AI, trực tiếp" },
];

const CLIPS: Clip[] = [
  { file: "progress", who: "Sinh viên năm 2", title: "Sở hữu cách, qua ba buổi" },
  { file: "hour", title: "Tự nghĩ ra trường hợp \"hour\"" },
  { file: "listening", title: "Bài nghe band 8, một tuần sau" },
  { file: "speaking", title: "Nói chuyện với bạn nhỏ hơn" },
  { file: "game", title: "Mua thuốc ở London, trong game" },
  { file: "grammar", title: "Câu hỏi hay câu kể?" },
];

export const photos = PHOTOS.map((p) => ({ ...p, src: `${BASE}/${p.file}.jpg` }));
export const clips = CLIPS.map((c) => ({ ...c, src: `${BASE}/${c.file}.mp4`, poster: `${BASE}/${c.file}.jpg` }));
