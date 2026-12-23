import type { Metadata } from "next";
import { PageHead, Section } from "@/components/Ui";
import { getAchievements } from "@/lib/about";

export const metadata: Metadata = {
  title: "Học vấn và điểm IELTS của cô Hồng",
  description: "THPT Chuyên Ngoại ngữ, ĐH Kinh tế Quốc dân loại Xuất sắc. IELTS Academic 7.5, thi 20/11/2021: Listening 7.5, Reading 8.5, Writing 7.0, Speaking 6.0.",
};

const SCORES: [string, string, number, boolean][] = [
  ["Listening", "7.5", 83, false],
  ["Reading", "8.5", 94, false],
  ["Writing", "7.0", 78, false],
  ["Speaking", "6.0", 67, true],
];

export default async function Education() {
  const achievements = await getAchievements();
  return (
    <>
      <PageHead title="Education" lead="Trường cô đã học, và điểm IELTS thật của cô, kể cả kỹ năng thấp nhất." />
      <Section sea>
        <div className="grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
          <div>
            <h2 className="text-3xl sm:text-4xl">Phiếu điểm IELTS</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">Speaking 6.0 là điểm thấp nhất, nên cô hiểu cảm giác một kỹ năng kéo cả hồ sơ xuống. Phiếu này đã quá 2 năm, vì vậy cô thi lại ngày 25/01/2027.</p>
          </div>
          <div className="rounded-xl bg-card p-6 sm:p-9">
            <div className="flex flex-wrap items-baseline gap-3.5">
              <span className="font-head text-6xl font-extrabold leading-tight text-accent">7.5</span>
              <span className="text-[17px] font-bold">IELTS Academic, thi 20/11/2021</span>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              {SCORES.map(([k, v, w, hi]) => (
                <div key={k} className="grid grid-cols-[90px_1fr_44px] items-center gap-3">
                  <span className="text-sm text-muted">{k}</span>
                  <div className="h-3.5 rounded-lg bg-secondary"><div className={`h-3.5 rounded-lg ${hi ? "bg-accent-bright" : "bg-band-deep"}`} style={{ width: `${w}%` }} /></div>
                  <span className="relative inline-block font-bold">
                    {v}
                    {hi && (
                      <svg width="58" height="40" viewBox="0 0 58 40" fill="none" aria-hidden="true" className="absolute -left-3 -top-2.5">
                        <path d="M8 22C6 10 24 4 40 8c14 4 16 16 6 24-10 7-34 5-38-6" stroke="#F45B32" strokeWidth="2.4" strokeLinecap="round" />
                      </svg>
                    )}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-1 text-right font-hand text-2xl leading-tight text-accent" style={{ transform: "rotate(-2deg)" }}>thấp nhất, và cô nói thẳng ↑</div>
          </div>
        </div>
      </Section>
      <Section title="Trường học">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card-box p-8">
            <p className="font-bold text-accent">THPT</p>
            <h3 className="mt-1 text-2xl">THPT Chuyên Ngoại ngữ</h3>
            <p className="mt-2 leading-relaxed text-muted">K51 chuyên tiếng Hàn. Phó Chủ tịch câu lạc bộ Văn hoá Nhật Bản (CJC).</p>
          </div>
          <div className="card-box p-8">
            <p className="font-bold text-accent">Đại học</p>
            <h3 className="mt-1 text-2xl">ĐH Kinh tế Quốc dân</h3>
            <p className="mt-2 leading-relaxed text-muted">Quản trị Kinh doanh Quốc tế, tốt nghiệp loại Xuất sắc.</p>
            {achievements.length > 0 && <ul className="mt-5 flex list-disc flex-col gap-2 border-t border-line pl-5 pt-5">{achievements.map((a) => <li key={a}>{a}</li>)}</ul>}
          </div>
        </div>
      </Section>
    </>
  );
}
