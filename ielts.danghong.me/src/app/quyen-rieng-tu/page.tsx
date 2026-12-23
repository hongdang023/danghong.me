import type { Metadata } from "next";
import { CONTACT_URL } from "@/lib/site";
import { Page } from "@/components/Ui";

export const metadata: Metadata = { title: "Quyền riêng tư" };

export default function Privacy() {
  return (
    <Page title="Quyền riêng tư" lead="Trang này dành cho cả học sinh dưới 18 tuổi, nên cô giữ mọi thứ càng ít càng tốt.">
      <ul className="list-disc space-y-2 pl-5 leading-relaxed">
        <li>Vai trò và mục tiêu bạn chọn ở trang chủ được lưu trong trình duyệt của bạn để lần sau khỏi chọn lại. Bấm &ldquo;Đổi lựa chọn&rdquo; là xoá.</li>
        <li>Điểm và ngày bạn nhập vào Tính điểm, Đếm ngược chỉ được tính ngay trên máy bạn, không gửi đi và mất khi bạn đóng trang.</li>
        <li>Khi bạn bấm &ldquo;Hỏi cô Hồng&rdquo;, bạn sang một dịch vụ khác (hiện là Facebook) và dịch vụ đó có chính sách riêng.</li>
        <li>Học sinh dưới 18 tuổi nên liên hệ cùng phụ huynh.</li>
        <li>
          Điểm, nhận xét hay ảnh học viên chỉ được đăng khi có sự đồng ý, và luôn ẩn danh nếu chưa được phép nêu tên.
        </li>
      </ul>
      <p>
        Thắc mắc: <a href={CONTACT_URL} className="text-accent underline">liên hệ cô Hồng</a>.
      </p>
    </Page>
  );
}
