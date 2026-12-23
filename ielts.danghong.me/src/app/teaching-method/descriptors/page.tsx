import type { Metadata } from "next";
import { PageHead, Ref, Section } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Band Descriptors: tiêu chí chấm",
  description: "Bốn tiêu chí chấm IELTS Speaking, và các sub-skills cô Hồng luyện cho từng kỹ năng.",
};

const CRITERIA: [string, string][] = [
  ["Fluency and Coherence", "Nói liền mạch, ít ngập ngừng, các ý nối được với nhau."],
  ["Lexical Resource", "Đủ từ để nói về chủ đề, và biết diễn đạt lại khi bí từ."],
  ["Grammatical Range and Accuracy", "Dùng được nhiều kiểu câu và dùng đúng."],
  ["Pronunciation", "Phát âm rõ, người nghe hiểu được mà không phải cố."],
];
const SUBSKILLS: [string, string[]][] = [
  ["Speaking", ["Fluency", "Lexis", "Grammar", "Pronunciation"]],
  ["Writing", ["Task", "Coherence", "Lexis", "Grammar"]],
  ["Reading", ["Ý chính", "Chi tiết", "Suy luận"]],
  ["Listening", ["Ý chính", "Chi tiết", "Mạch nói"]],
];

export default function Descriptors() {
  return (
    <>
      <PageHead title="Band Descriptors" lead="Đây là bảng tiêu chí giám khảo dùng để chấm. Cô chữa bài theo đúng bảng này, để bạn biết mình mất điểm ở đâu, không chỉ đúng hay sai." />
      <Section sea title="Bốn tiêu chí Speaking">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CRITERIA.map(([t, s], i) => (
            <div key={t} className="card-box p-7">
              <div aria-hidden="true" className="font-head text-5xl font-extrabold leading-none text-[#9FCFE2]">0{i + 1}</div>
              <h3 className="mt-5 text-xl">{t}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s}</p>
              {i === 0 && <div className="mt-3 font-hand text-2xl leading-tight text-accent" style={{ transform: "rotate(-2deg)" }}>cô bắt đầu từ đây</div>}
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted">Tóm lược theo <a href="https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-speaking-band-descriptors.pdf" rel="noopener" className="font-bold text-accent">bảng chính thức của IELTS ↗</a><Ref n={6} /></p>
      </Section>
      <Section id="subskills" title="Chia nhỏ từng kỹ năng" lead="Mỗi kỹ năng gồm nhiều phần nhỏ. Cô tìm phần bạn yếu nhất rồi luyện phần đó trước.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SUBSKILLS.map(([k, subs]) => (
            <div key={k} className="card-box p-7">
              <h3 className="text-2xl">{k}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">{subs.map((x) => <li key={x} className="rounded-full bg-secondary px-3.5 py-1 font-semibold text-tag-ink">{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
