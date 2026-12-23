// Shared constants and navigation data for ielts.danghong.me (sitemap: docs/sites/ielts/sitemap.md).

export const SITE_URL = "https://ielts.danghong.me";
export const MEDIA = "https://media.danghong.me";
export const CONTACT_URL = "https://www.facebook.com/danghong.harunoyuki";
export const NEWSLETTER_URL = "https://harureboot.substack.com/";
export const PARENT_SITE = "https://danghong.me";

export type IconName =
  | "compass" | "star" | "cap" | "heart" | "clock" | "check" | "search" | "cycle" | "layers" | "book" | "users"
  | "target" | "checkbox" | "globe" | "camera" | "quote" | "image" | "calendar" | "trend" | "list" | "film" | "pen" | "chat" | "headphones";

export interface NavItem { icon: IconName; title: string; sub: string; href: string }
export interface Menu { key: string; label: string; href: string; items: NavItem[] }

export const MENUS: Menu[] = [
  {
    key: "about", label: "About Hồng", href: "/about/",
    items: [
      { icon: "compass", title: "My Journey", sub: "Từ Chuyên Ngữ đến giáo dục", href: "/about/#journey" },
      { icon: "star", title: "Core Beliefs", sub: "Năm niềm tin cốt lõi", href: "/about/#beliefs" },
      { icon: "cap", title: "Education", sub: "Trường học và điểm IELTS", href: "/about/#education" },
      { icon: "heart", title: "Hobbies", sub: "Phim, Improv, vẽ, viết", href: "/about/#hobbies" },
    ],
  },
  {
    key: "teaching", label: "Teaching Method", href: "/teaching-method/",
    items: [
      { icon: "layers", title: "Triết lý", sub: "Kỹ năng trước, dạng bài sau", href: "/teaching-method/#philosophy" },
      { icon: "cycle", title: "Learning Cycle", sub: "Một buổi học diễn ra thế nào", href: "/teaching-method/#cycle" },
      { icon: "book", title: "Band Descriptors", sub: "Tiêu chí chấm", href: "/teaching-method/#descriptors" },
      { icon: "chat", title: "Chuyện lớp học", sub: "Bốn kỹ năng, bốn câu chuyện", href: "/teaching-method/#stories" },
    ],
  },
  {
    key: "resources", label: "Resources", href: "/resources/",
    items: [
      { icon: "target", title: "Điểm cần đạt", sub: "Chuẩn đầu ra theo trường", href: "/resources/tra-cuu/" },
      { icon: "trend", title: "Tính điểm", sub: "Overall và khoảng cách", href: "/resources/tinh-diem/" },
      { icon: "clock", title: "Đếm ngược", sub: "Nên thi trước ngày nào", href: "/resources/dem-nguoc/" },
      { icon: "list", title: "Kỳ thi IELTS", sub: "Cấu trúc và cách chấm", href: "/resources/ky-thi/" },
      { icon: "checkbox", title: "Chọn nơi học", sub: "5 câu hỏi cho phụ huynh", href: "/resources/chon-noi-hoc/" },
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
