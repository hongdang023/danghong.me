import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import Sources from "@/components/Sources";
import { PageHead, Wrap } from "@/components/Ui";
import type { IconName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kỳ thi IELTS Academic: cấu trúc và cách tính điểm",
  description: "Bốn phần thi IELTS Academic, thời gian, cách chấm, số câu đúng ứng với band, hiệu lực phiếu điểm và thi lại một kỹ năng. Nguồn: ielts.org.",
};

const PARTS: { icon: IconName; name: string; time: string; shape: string; points: string[] }[] = [
  { icon: "headphones", name: "Listening", time: "Khoảng 30 phút", shape: "4 phần, 40 câu", points: ["Chỉ được nghe một lần", "Phần 1 và 2: đời sống. Phần 3 và 4: học thuật", "Câu hỏi theo đúng thứ tự bài nghe"] },
  { icon: "book", name: "Reading", time: "60 phút", shape: "3 phần, 40 câu", points: ["Tổng 2150 đến 2750 từ", "Đã gồm thời gian chuyển đáp án", "Mỗi câu đúng được 1 điểm"] },
  { icon: "pen", name: "Writing", time: "60 phút", shape: "2 bài", points: ["Task 1: ít nhất 150 từ, khoảng 20 phút", "Task 2: ít nhất 250 từ, khoảng 40 phút", "Task 2 tính điểm gấp đôi Task 1"] },
  { icon: "chat", name: "Speaking", time: "11 đến 14 phút", shape: "3 phần, nói với giám khảo", points: ["Part 1: hỏi đáp chủ đề quen, 4 đến 5 phút", "Part 2: chuẩn bị 1 phút, nói tối đa 2 phút", "Part 3: thảo luận sâu hơn, 4 đến 5 phút"] },
];

export default function ExamPage() {
  return (
    <>
      <PageHead title="Kỳ thi IELTS Academic trong một trang." />
      <Wrap className="pb-4">
        <p className="max-w-2xl text-lg text-muted">Cả bài khoảng 2 giờ 45 phút. Listening và Speaking giống nhau ở Academic và General Training; Reading và Writing thì khác.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PARTS.map((p) => (
            <div key={p.name} className="card-box p-6">
              <Icon name={p.icon} size={28} />
              <h2 className="mt-3 text-xl">{p.name}</h2>
              <div className="font-bold text-accent">{p.time}</div>
              <div className="text-sm font-semibold">{p.shape}</div>
              <ul className="mt-3 flex flex-col gap-2 border-t border-line pt-3 text-sm text-muted">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </Wrap>
      <Wrap className="pb-16">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card-box p-6"><Icon name="calendar" size={28} /><h2 className="mt-3 text-xl">Hiệu lực 2 năm</h2><p className="mt-2 text-muted">IELTS khuyến nghị xem kết quả là có giá trị trong 2 năm từ ngày thi. Nơi nhận hồ sơ có thể nhận lâu hơn, nên hãy hỏi trực tiếp.</p></div>
          <div id="retake" className="card-box p-6"><Icon name="cycle" size={28} /><h2 className="mt-3 text-xl">Thi lại một kỹ năng</h2><p className="mt-2 text-muted">One Skill Retake chỉ dành cho bài thi trên máy, tại điểm thi có dịch vụ này, một lần cho mỗi bài gốc và trong vòng 60 ngày. Hãy hỏi trước nơi nhận hồ sơ có chấp nhận không.</p></div>
        </div>
        <Link href="/resources/tinh-diem/" className="mt-6 inline-block font-bold text-accent">Bao nhiêu câu đúng thì được band mấy? →</Link>
        <Sources keys={["academic", "listening", "reading", "writing", "speaking", "scoring", "retake"]} />
      </Wrap>
    </>
  );
}
