export interface FaqItem { q: string; a: string; link?: { label: string; href: string } }
export interface FaqGroup { title: string; items: FaqItem[] }

export const FAQ: FaqGroup[] = [
  {
    title: "Học với cô",
    items: [
      { q: "Cô dạy ở đâu?", a: "Cô là IELTS Mentor và IELTS Teacher tại Nemo12. Lịch học và học phí do Nemo12 quy định; hãy nhắn cô để được hướng dẫn.", link: { label: "Nemo12", href: "https://nemo12.com" } },
      { q: "Cô có cam kết điểm đầu ra không?", a: "Không. Cô không hứa điểm. Điều bạn nhận được là biết mình đang yếu ở tiêu chí nào và bước tiếp theo là gì.", link: { label: "5 câu hỏi chọn nơi học", href: "/resources/chon-noi-hoc/" } },
      { q: "Speaking của cô 6.0, vậy cô có dạy Speaking được không?", a: "Đó là câu hỏi đúng, nên cô để điểm thật và ngày thi ngay trên trang. Cô chữa bài theo bốn tiêu chí chấm công khai của IELTS, và cô thi lại ngày 25/01/2027 để cập nhật điểm.", link: { label: "Xem điểm của cô", href: "/about/education/" } },
      { q: "Mất gốc thì bắt đầu từ đâu?", a: "Từ kỹ năng nền trước, dạng bài thi sau. Một học viên của cô bắt đầu lại từ bài am, is, are.", link: { label: "Xem phần tự tổng kết", href: "/students/reflect/" } },
    ],
  },
  {
    title: "Về kỳ thi",
    items: [
      { q: "Điểm Overall tính thế nào?", a: "Là trung bình cộng của bốn kỹ năng, làm tròn đến nửa band gần nhất. Trung bình lẻ .25 hoặc .75 thì được làm tròn lên.", link: { label: "Tính điểm của bạn", href: "/resources/tinh-diem/" } },
      { q: "Phiếu điểm có hiệu lực bao lâu?", a: "IELTS khuyến nghị xem kết quả là có giá trị trong 2 năm kể từ ngày thi. Nơi nhận hồ sơ có thể quy định khác, nên hãy hỏi thẳng họ.", link: { label: "Tính ngược từ hạn nộp", href: "/resources/dem-nguoc/" } },
      { q: "Chỉ thiếu một kỹ năng thì có phải thi lại cả bài không?", a: "Chưa chắc. IELTS One Skill Retake cho thi lại một kỹ năng, nếu bài đầu thi trên máy tại điểm thi có dịch vụ này và bạn thi lại trong vòng 60 ngày. Hãy hỏi trước nơi nhận hồ sơ có chấp nhận không.", link: { label: "Xem chi tiết kỳ thi", href: "/resources/ky-thi/#retake" } },
      { q: "Bậc 3 bằng bao nhiêu IELTS?", a: "Các nguồn không thống nhất và mỗi trường tự quy định. Hãy xem quy chế của trường bạn.", link: { label: "Cách tìm quy chế", href: "/resources/tra-cuu/" } },
    ],
  },
  {
    title: "Về trang này",
    items: [
      { q: "Trang có lưu thông tin của tôi không?", a: "Không có gì được gửi đi. Vai trò và mục tiêu bạn chọn chỉ nằm trong trình duyệt của bạn; điểm và ngày bạn nhập vào công cụ thì mất khi đóng trang.", link: { label: "Quyền riêng tư", href: "/quyen-rieng-tu/" } },
      { q: "Số liệu trên trang lấy từ đâu?", a: "Số liệu về kỳ thi lấy từ ielts.org, có link và ngày truy cập. Chỗ nào là kinh nghiệm của cô thì ghi rõ là kinh nghiệm.", link: { label: "Xem nguồn", href: "/resources/ky-thi/#sources" } },
    ],
  },
];
