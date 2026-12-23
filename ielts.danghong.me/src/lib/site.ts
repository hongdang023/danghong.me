// Shared constants and navigation data for ielts.danghong.me (sitemap: docs/sites/ielts/sitemap.md).

export const SITE_URL = "https://ielts.danghong.me";
export const MEDIA = "https://media.danghong.me";
export const CONTACT_URL = "https://www.facebook.com/danghong.harunoyuki";
export const NEWSLETTER_URL = "https://harureboot.substack.com/";
export const PARENT_SITE = "https://danghong.me";

export type IconName =
  | "compass" | "star" | "cap" | "heart" | "clock" | "check" | "search" | "cycle" | "layers" | "book" | "users"
  | "target" | "checkbox" | "globe" | "camera" | "quote" | "image" | "calendar" | "trend" | "list" | "film" | "pen" | "chat" | "headphones";

export interface NavItem { icon: IconName; title: string; sub: string; href: string; desc?: string }
export interface Menu { key: string; label: string; href: string; items: NavItem[] }

export const MENUS: Menu[] = [
  {
    key: "about", label: "About Hồng", href: "/about/",
    items: [
      { icon: "compass", title: "My Journey", sub: "Từ Chuyên Ngữ đến giáo dục", href: "/about/journey/", desc: "Từ Chuyên Ngữ, Kinh tế, Marketing, HR đến lớp học. Vì sao cô dừng lại ở giáo dục." },
      { icon: "star", title: "Core Beliefs", sub: "Năm niềm tin cốt lõi", href: "/about/beliefs/", desc: "Năm điều cô tin về việc học, và chúng quyết định cách cô dạy." },
      { icon: "cap", title: "Education", sub: "Trường học và điểm IELTS", href: "/about/education/", desc: "Trường cô đã học, thành tích, và phiếu điểm IELTS có cả kỹ năng thấp nhất." },
      { icon: "heart", title: "Hobbies", sub: "Phim, Improv, vẽ, viết", href: "/about/hobbies/", desc: "Improv bằng tiếng Anh, phim, vẽ và viết: cô ở ngoài lớp học." },
    ],
  },
  {
    key: "teaching", label: "Teaching Method", href: "/teaching-method/",
    items: [
      { icon: "layers", title: "Triết lý", sub: "Chậm mà chắc", href: "/teaching-method/philosophy/", desc: "Vì sao cô dạy kỹ năng trước, dạng bài sau." },
      { icon: "cycle", title: "Learning Cycle", sub: "Một buổi học diễn ra thế nào", href: "/teaching-method/cycle/", desc: "Ba giai đoạn của một buổi học, kèm ví dụ từ buổi Speaking." },
      { icon: "book", title: "Band Descriptors", sub: "Tiêu chí chấm và sub-skills", href: "/teaching-method/descriptors/", desc: "Giám khảo chấm gì, và cô chia mỗi kỹ năng thành phần nhỏ ra sao." },
      { icon: "chat", title: "Chuyện lớp học", sub: "Bốn kỹ năng, bốn câu chuyện", href: "/teaching-method/stories/", desc: "Bốn chuyện thật về Speaking, Reading, Listening và Writing." },
    ],
  },
  {
    key: "resources", label: "Resources", href: "/resources/",
    items: [
      { icon: "target", title: "Điểm cần đạt", sub: "Chuẩn đầu ra theo trường", href: "/resources/tra-cuu/", desc: "Cách tìm quy chế gốc của trường và những dòng cần đọc kỹ." },
      { icon: "trend", title: "Tính điểm", sub: "Overall và khoảng cách", href: "/resources/tinh-diem/", desc: "Nhập điểm bốn kỹ năng, xem Overall và còn thiếu bao nhiêu." },
      { icon: "clock", title: "Đếm ngược", sub: "Nên thi trước ngày nào", href: "/resources/dem-nguoc/", desc: "Nhập hạn nộp hồ sơ, xem nên thi lần đầu trước ngày nào." },
      { icon: "list", title: "Kỳ thi IELTS", sub: "Cấu trúc và cách chấm", href: "/resources/ky-thi/", desc: "Bốn phần thi, thời gian, cách chấm, hiệu lực phiếu và thi lại." },
      { icon: "checkbox", title: "Chọn nơi học", sub: "5 câu hỏi cho phụ huynh", href: "/resources/chon-noi-hoc/", desc: "Năm câu hỏi để bố mẹ kiểm tra bất kỳ nơi học nào, kể cả nơi cô dạy." },
    ],
  },
  {
    key: "students", label: "Students", href: "/students/",
    items: [],
  },
  {
    key: "newsletter", label: "Newsletter", href: "/newsletter/",
    items: [],
  },
];
