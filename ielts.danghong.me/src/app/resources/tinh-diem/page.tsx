import type { Metadata } from "next";
import { BandCalculator, RawMarks } from "@/components/BandCalculator";
import Sources from "@/components/Sources";
import { PageHead, Wrap } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Tính điểm IELTS Overall và khoảng cách tới mục tiêu",
  description: "Nhập điểm bốn kỹ năng để tính Overall theo cách làm tròn chính thức, và xem còn thiếu bao nhiêu so với yêu cầu của trường.",
};

export default function ScorePage() {
  return (
    <>
      <PageHead title="Bạn còn cách mục tiêu bao xa?" lead="Nhập điểm bốn kỹ năng và mức trường yêu cầu. Bạn thấy ngay Overall và kỹ năng cần kéo lên." />
      <Wrap className="pb-16">
        <BandCalculator />
        <p className="mt-4 max-w-3xl text-muted">Trung bình bốn kỹ năng, làm tròn đến nửa band; lẻ .25 và .75 thì làm tròn lên.</p>
        <h2 className="mt-14 text-[28px]">Đúng chừng này câu thì được band mấy?</h2>
        <p className="mb-5 mt-1 text-muted">Số trung bình; mỗi đề lệch nhau một chút.</p>
        <RawMarks />
        <Sources keys={["scoring"]} />
      </Wrap>
    </>
  );
}
