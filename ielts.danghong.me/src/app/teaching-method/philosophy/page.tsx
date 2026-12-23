import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHead, Ref, Section } from "@/components/Ui";
import type { IconName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Triết lý dạy học",
  description: "Chậm mà chắc, kỹ năng trước dạng bài sau, học để tự học. Dựa trên competency-based và inquiry-based learning.",
};

const PHILOSOPHY: [IconName, string, string, ReactNode][] = [
  ["clock", "Chậm mà chắc", "Cô đo tiến độ bằng tiêu chí, không bằng số đề đã làm. Nền vững rồi mới tăng tốc.", "Theo kinh nghiệm dạy của cô"],
  ["layers", "Kỹ năng trước, dạng bài sau", "Nói liền mạch, tìm ý chính, viết câu đúng: có nền rồi mới đến mẹo cho từng dạng bài.", <>Competency-based, Building 21<Ref n={2} /><Ref n={5} /></>],
  ["book", "Học để tự học", "Bạn biết vì sao mình sai và tự chữa được, để vẫn tiến bộ khi không còn cô.", <>Tự điều chỉnh việc học, theo reDesign<Ref n={1} /></>],
];

export default function Philosophy() {
  return (
    <>
      <PageHead title="Triết lý dạy học" lead="Ba nguyên tắc cô giữ trong mọi buổi học, và cơ sở của chúng." />
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {PHILOSOPHY.map(([ic, t, s, src]) => (
            <div key={t} className="card-box flex flex-col p-8">
              <Icon name={ic} size={34} />
              <h2 className="mt-5 text-2xl">{t}</h2>
              <p className="mt-2 mb-6 leading-relaxed text-muted">{s}</p>
              <p className="mt-auto text-sm text-muted">{src}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section sea title="Cơ sở">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card-box p-8">
            <h3 className="text-2xl">Competency-based</h3>
            <p className="mt-3 leading-relaxed">
            Cô học và dạy theo hướng <strong>competency-based</strong> của Building 21: đánh giá bằng việc người học làm được, trên một khung năng lực rõ ràng và lộ trình riêng cho từng người.<Ref n={2} /><Ref n={5} /> Vì vậy cô luyện sub-skills trước, rồi mới đến task types. Phiếu điểm IELTS cũng ghi cả mức CEFR, khung mô tả người học làm được gì.<Ref n={4} />
            </p>
          </div>
          <div className="card-box p-8">
            <h3 className="text-2xl">Inquiry-based</h3>
            <p className="mt-3 leading-relaxed">
            Năm giai đoạn (định hướng, đặt câu hỏi, khám phá, kết luận, và thảo luận ở mọi bước) là khung tổng hợp từ 32 bài nghiên cứu về học qua tìm tòi.<Ref n={3} /> Ví dụ trong lớp: học viên tự hỏi &quot;vì sao mình khựng ở Part 2?&quot;, rồi cùng cô đi tìm câu trả lời. <span className="inline-flex min-h-[26px] items-center rounded-lg bg-highlight px-2.5 text-[13px] font-bold">Ví dụ minh hoạ</span>
            </p>
          </div>
        </div>
        <Link href="/teaching-method/sources/" className="mt-6 inline-block font-bold text-accent">Xem danh sách nguồn →</Link>
      </Section>
    </>
  );
}
