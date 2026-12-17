// Mọi bằng chứng về lớp AI Teen. Chỉ ghi dữ liệu Hồng đã xác nhận.
// `null` = CHƯA CÓ DỮ LIỆU: trang hiển thị ô "Đang cập nhật", không bao giờ tự điền.
// Danh sách thông tin còn thiếu: docs/sites/aiteen/content.md, mục "Việc còn mở".

export const SUTUCON_URL = "https://sutucon.com";
export const QUIZ_URL = "https://sutucon.pages.dev";
// TODO(Hồng): link đăng ký học thử chính thức của Sư Tử Con.
export const TRIAL_URL: string | null = null;

export type Stat = { label: string; value: string | null };
export const stats: Stat[] = [
  { label: "Năm làm mentor AI Teen", value: null }, // TODO: từ năm nào
  { label: "Khoá / lớp đã dạy", value: null }, // TODO
  { label: "Học sinh đã học", value: null }, // TODO
  { label: "Sản phẩm học sinh làm ra", value: null }, // TODO
];

export type ClassItem = { name: string; period: string; grade: string; note: string };
export const classes: ClassItem[] = []; // TODO: tên khoá, thời gian, khối lớp, Hồng làm gì

export type Product = { title: string; student: string; description: string; url?: string; image?: string };
export const products: Product[] = []; // TODO: sản phẩm học sinh (có đồng ý công khai của phụ huynh)

export type Testimonial = { quote: string; author: string; role: string };
export const testimonials: Testimonial[] = []; // TODO: nhận xét thật, có đồng ý trích dẫn

export type Press = { title: string; outlet: string; url: string; date: string };
// Nguồn: docs/sites/aiteen/content.md (D1 links, nhóm Báo chí).
export const press: Press[] = [
  {
    title: "Trí tuệ nhân tạo (AI) vào trường học: thầy và trò phải thay đổi ra sao?",
    outlet: "An Ninh Thủ Đô",
    url: "https://anninhthudo.vn/tri-tue-nhan-tao-ai-vao-truong-hoc-thay-va-tro-phai-thay-doi-ra-sao-post671418.antd",
    date: "09/10/2026",
  },
  // TODO: thêm bài báo, bài đăng khác nói về lớp
];
