import type { Metadata } from "next";
import { PageHead } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Core Beliefs",
  description: "Năm niềm tin cốt lõi của cô Hồng về việc học và giáo dục.",
};

const BELIEFS: [string, string][] = [
  ["Phát triển là hạnh phúc", "Con người chỉ thực sự hạnh phúc khi họ không ngừng phát triển. Đây là niềm tin mạnh nhất của cô."],
  ["Giáo dục là chìa khoá", "Giáo dục là cách bền vững nhất để giúp con người phát triển. Đó là lý do cô chọn nghề này."],
  ["Hệ thống hơn cá nhân", "Một hệ thống tốt quan trọng hơn một cá nhân giỏi. Vì vậy cô thích xây rubric và quy trình học."],
  ["Trao quyền", "Người dẫn dắt giỏi là người giúp người khác không còn phụ thuộc vào mình."],
  ["Thành công và tử tế", "Thành công chỉ có ý nghĩa khi đi cùng sự tử tế và tạo ra giá trị thật cho người khác."],
];

export default function Beliefs() {
  return (
    <>
      <PageHead title="Core Beliefs" lead="Năm niềm tin quyết định cách cô dạy và cách cô làm việc với bạn." />
      <div className="mx-auto flex w-full max-w-6xl flex-wrap justify-center gap-5 px-4 pb-16 sm:px-6">
        {BELIEFS.map(([t, s], i) => (
          <div key={t} className="card-box w-full p-8 md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)]">
            <div aria-hidden="true" className="font-head text-5xl font-extrabold leading-none text-[#9FCFE2]">0{i + 1}</div>
            <h2 className="mt-5 text-2xl">{t}</h2>
            <p className="mt-2 leading-relaxed text-muted">{s}</p>
          </div>
        ))}
      </div>
    </>
  );
}
