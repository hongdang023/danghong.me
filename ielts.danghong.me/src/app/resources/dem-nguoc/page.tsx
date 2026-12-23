import type { Metadata } from "next";
import Countdown from "@/components/Countdown";
import Sources from "@/components/Sources";
import { PageHead, Wrap } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Đếm ngược: nên thi IELTS ngày nào?",
  description: "Nhập hạn nộp hồ sơ để tính ngày thi IELTS muộn nhất, ngày nên thi lần đầu, và phiếu điểm cũ còn trong 2 năm hay không.",
};

export default function CountdownPage() {
  return (
    <>
      <PageHead title="Tính ngược từ hạn nộp hồ sơ" lead="Nhập hạn nộp. Công cụ trừ đi thời gian làm giấy tờ, chờ kết quả và một lần thi dự phòng." />
      <Wrap className="pb-16">
        <Countdown />
        <ul className="mt-6 max-w-3xl list-disc space-y-1.5 pl-5 text-muted">
          <li>Thi trên máy có kết quả sau 1 đến 5 ngày; công cụ tính theo 5 ngày.</li>
          <li>IELTS khuyến nghị xem kết quả là có giá trị trong 2 năm. Nơi nhận hồ sơ có thể quy định khác.</li>
          <li>Ngày thi còn phụ thuộc lịch của điểm thi, nên hãy xem lịch trước khi chốt.</li>
        </ul>
        <Sources keys={["results", "scoring"]} />
      </Wrap>
    </>
  );
}
