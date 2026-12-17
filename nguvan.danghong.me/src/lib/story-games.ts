// Chuỗi game "trùng sinh vào nhân vật sách giáo khoa" của Hồng.
// Nguồn: https://gdd.danghong.me (bảng "Các game", chỉ lấy game đã ra mắt). Cập nhật khi gdd thêm game.
export type StoryGame = {
  slug: string;
  title: string;
  work: string; // tác phẩm trong SGK
  level: "Tiểu học" | "THCS" | "THPT";
  grade: number;
  genre: string;
  href: string;
};

export const GDD_URL = "https://gdd.danghong.me";
export const STORY_LEVELS = ["Tiểu học", "THCS", "THPT"] as const;

export const STORY_GAMES: StoryGame[] = [
  { slug: "rongtien", title: "Chuyển sinh: Con Rồng Cháu Tiên", work: "Sự tích con Rồng cháu Tiên", level: "Tiểu học", grade: 4, genre: "Phiêu lưu, khám phá, đối thoại, giải đố", href: "https://rongtien.danghong.me/" },
  { slug: "phepla", title: "Nếu chúng mình có phép lạ", work: "Nếu chúng mình có phép lạ", level: "Tiểu học", grade: 4, genre: "Action-adventure", href: "https://phepla.danghong.me/" },
  { slug: "tuoingua", title: "Tuổi Ngựa – Bước vào trang sách", work: "Tuổi Ngựa", level: "Tiểu học", grade: 4, genre: "", href: "https://tuoingua.danghong.me/" },
  { slug: "tranhlangho", title: "Chiếu Tranh Ngày Tết", work: "Tranh làng Hồ", level: "Tiểu học", grade: 5, genre: "Puzzle, Pretend Play, Collection", href: "https://tranhlangho.danghong.me/" },
  { slug: "cobebandiem", title: "Cô Bé Bán Diêm", work: "Cô bé bán diêm", level: "THCS", grade: 6, genre: "Action-adventure, Educational, Pretend Play", href: "https://cobebandiem.danghong.me/" },
  { slug: "demen", title: "Dế Mèn Tái Sinh", work: "Bài học đường đời đầu tiên", level: "THCS", grade: 6, genre: "", href: "https://demen.danghong.me/" },
  { slug: "ech", title: "Ếch Ra Khỏi Giếng", work: "Ếch ngồi đáy giếng", level: "THCS", grade: 7, genre: "Platformer, Educational", href: "https://ech.danghong.me/" },
  { slug: "nguoithay", title: "Người thầy đầu tiên", work: "Người thầy đầu tiên", level: "THCS", grade: 7, genre: "Educational + Mystery", href: "https://nguoithay.danghong.me/" },
  { slug: "dongchi", title: "Đồng Chí: Tay Nắm Lấy Bàn Tay", work: "Đồng chí", level: "THCS", grade: 8, genre: "Puzzle-Platformer, Educational", href: "https://dongchi.danghong.me/" },
  { slug: "hichtuongsi", title: "Hịch tướng sĩ: Trùng sinh", work: "Hịch tướng sĩ", level: "THCS", grade: 8, genre: "Educational + Action-adventure", href: "https://hichtuongsi.danghong.me/" },
  { slug: "laohac", title: "Lão Hạc Tái Sinh", work: "Lão Hạc", level: "THCS", grade: 8, genre: "Action-adventure nhịp chậm, Educational", href: "https://laohac.danghong.me/" },
  { slug: "langlesapa", title: "Lặng lẽ Sa Pa", work: "Lặng lẽ Sa Pa", level: "THCS", grade: 8, genre: "Pretend Play, Collection", href: "https://langlesapa.danghong.me/" },
  { slug: "tiengviet", title: "Nói Tiếp", work: "Tiếng Việt", level: "THCS", grade: 9, genre: "Action-adventure khám phá, Collection", href: "https://tiengviet.danghong.me/" },
  { slug: "vunuong", title: "Vũ Nương: Giải Oan", work: "Chuyện người con gái Nam Xương", level: "THCS", grade: 9, genre: "Action-adventure nhịp chậm, Mystery, Educational", href: "https://vunuong.danghong.me/" },
  { slug: "huancao", title: "Huấn Cao Tái Sinh", work: "Chữ người tử tù", level: "THPT", grade: 10, genre: "Action-adventure nhịp chậm, Pretend Play, Educational", href: "https://huancao.danghong.me/" },
  { slug: "binhngo", title: "Lời Cáo Thành Quân", work: "Bình Ngô đại cáo", level: "THPT", grade: 10, genre: "Adventure khám phá, Rhythm, Educational", href: "https://binhngo.danghong.me/" },
  { slug: "chipheo", title: "Chí Phèo Tái Sinh", work: "Chí Phèo", level: "THPT", grade: 11, genre: "Action-adventure thế giới mở nhỏ, Pretend Play, Educational", href: "https://chipheo.danghong.me/" },
  { slug: "nangkieu", title: "Nàng Kiều Tái Sinh", work: "Trao duyên (trích Truyện Kiều)", level: "THPT", grade: 11, genre: "Pretend Play, Puzzle kể chuyện, Educational", href: "https://nangkieu.danghong.me/" },
  { slug: "songhuong", title: "Người Đi Hỏi Tên Sông", work: "Ai đã đặt tên cho dòng sông?", level: "THPT", grade: 11, genre: "Action-adventure khám phá nhịp chậm, Collection", href: "https://songhuong.danghong.me/" },
  { slug: "tranggiang", title: "Tràng Giang", work: "Tràng giang", level: "THPT", grade: 11, genre: "Action-adventure nhịp chậm, Collection", href: "https://tranggiang.danghong.me/" },
  { slug: "tuyenngon", title: "Tái sinh về Quảng Trường Ba Đình", work: "Tuyên ngôn Độc lập", level: "THPT", grade: 12, genre: "Strategy, Educational", href: "https://tuyenngon.danghong.me/" },
  { slug: "taytien", title: "Tây Tiến: Đi cùng đoàn binh", work: "Tây Tiến", level: "THPT", grade: 12, genre: "Action-adventure nhịp chậm, Educational", href: "https://taytien.danghong.me/" },
  { slug: "xuantocdo", title: "Xuân Tóc Đỏ cứu quốc", work: "Số đỏ (đoạn Xuân tóc đỏ cứu quốc)", level: "THPT", grade: 12, genre: "Arcade thể thao", href: "https://xuantocdo.danghong.me/" },
];
