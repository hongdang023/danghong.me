// Student photos and videos. Written consent comes first (docs/sites/ielts/content.md §7).
// Without `url`, an item shows only in `npm run dev`, read from the git-ignored public/local/.
// To publish one: get consent, upload it to media (R2), then set `url` (and `poster`). No learner names in this public repo.
const DEV = process.env.NODE_ENV === "development";

export interface Photo { file: string; alt: string; caption: string; url?: string }
export interface Clip { file: string; who?: string; title: string; url?: string; poster?: string }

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

export const photos = PHOTOS.flatMap((p) => {
  const src = p.url ?? (DEV ? `/local/${p.file}.jpg` : null);
  return src ? [{ ...p, src }] : [];
});
export const clips = CLIPS.flatMap((c) => {
  const src = c.url ?? (DEV ? `/local/${c.file}.mp4` : null);
  return src ? [{ ...c, src, poster: c.poster ?? (DEV ? `/local/${c.file}.jpg` : undefined) }] : [];
});
