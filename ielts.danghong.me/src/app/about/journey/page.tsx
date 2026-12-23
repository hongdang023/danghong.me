import type { Metadata } from "next";
import { PageHead, Section } from "@/components/Ui";

export const metadata: Metadata = {
  title: "My Journey",
  description: "Hành trình của Hồng Đặng: Chuyên Ngữ, Kinh tế Quốc dân, Marketing và HR, rồi giáo dục.",
};

const JOURNEY = [
  ["Chuyên Ngữ", "K51 chuyên tiếng Hàn, THPT Chuyên Ngoại ngữ. Cô là Phó Chủ tịch câu lạc bộ Văn hoá Nhật Bản."],
  ["Kinh tế", "ĐH Kinh tế Quốc dân, ngành Quản trị Kinh doanh Quốc tế, tốt nghiệp loại Xuất sắc."],
  ["Marketing và HR", "Mỗi việc cho cô một góc nhìn khác về cách con người học, làm việc và phát triển."],
  ["Giáo dục", "IELTS Mentor và IELTS Teacher tại Nemo12. Cô dừng lại ở đây."],
];

export default function Journey() {
  return (
    <>
      <PageHead title="My Journey" lead="Cô đến với giáo dục qua một hành trình khá vòng vèo. Mỗi chặng cho cô một góc nhìn khác về con người." />
      <Section>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {JOURNEY.map(([t, s], i) => (
            <li key={t}>
              <div className="flex h-5 items-center"><span className={`dot ${i === JOURNEY.length - 1 ? "on" : "done"}`} />{i < JOURNEY.length - 1 && <span className="hidden h-0.5 flex-1 bg-line lg:block" />}</div>
              <h2 className="mt-4 text-2xl lg:pr-6">{t}</h2>
              <p className="mt-2 leading-relaxed text-muted lg:pr-6">{s}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section sea title="Vì sao cô chọn giáo dục">
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed">
          <p>Trên đường đi, cô gặp những người thầy và những môi trường làm thay đổi cách cô nhìn thế giới. Có nơi khiến cô nhận ra: một chương trình rất chỉn chu vẫn có thể vô nghĩa, nếu người học không thay đổi được cách nghĩ và cách làm sau khi kết thúc.</p>
          <p>Có nơi lại cho cô thấy sức mạnh của việc đặt câu hỏi đúng, lắng nghe đúng, và để người học tự chịu trách nhiệm cho sự tiến bộ của mình.</p>
          <blockquote className="border-l-4 border-accent-bright pl-5 font-head text-2xl font-bold leading-snug text-band-deep">Việc này có thực sự giúp một người phát triển hơn và tiến gần hơn tới mục tiêu của họ không?</blockquote>
          <p>Đó là câu cô luôn hỏi trước khi bắt đầu. Một cách dạy tốt phải giúp bạn tự học, và tiếp tục tiến bộ ngay cả khi không còn người dạy bên cạnh.</p>
        </div>
      </Section>
    </>
  );
}
