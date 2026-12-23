import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import Hobbies from "@/components/Hobbies";
import Icon from "@/components/Icon";
import { getAchievements } from "@/lib/about";
import { MEDIA } from "@/lib/site";
import { Band, Wrap } from "@/components/Ui";

export const metadata: Metadata = {
  title: "About Hồng",
  description: "Hồng Đặng: hành trình, niềm tin, học vấn và điểm IELTS thật, sở thích. IELTS Mentor và Teacher tại Nemo12.",
};

const JOURNEY = [
  ["Chuyên Ngữ", "K51 chuyên tiếng Hàn, THPT Chuyên Ngoại ngữ. Phó Chủ tịch câu lạc bộ Văn hoá Nhật Bản."],
  ["Kinh tế", "ĐH Kinh tế Quốc dân, tốt nghiệp loại Xuất sắc."],
  ["Marketing và HR", "Mỗi việc cho cô một góc nhìn khác về cách con người học và làm việc."],
  ["Giáo dục", "IELTS Mentor và Teacher tại Nemo12. Cô dừng lại ở đây."],
];
const BELIEFS: [string, string][] = [
  ["Luôn phát triển", "Hạnh phúc đến từ đó"],
  ["Giáo dục là chìa khoá", "Con đường bền vững"],
  ["Hệ thống hơn cá nhân", "Rubric, quy trình"],
  ["Trao quyền", "Không phụ thuộc thầy"],
  ["Tử tế", "Thành công có ý nghĩa"],
];
const SCORES: [string, string, number, boolean][] = [
  ["Listening", "7.5", 83, false],
  ["Reading", "8.5", 94, false],
  ["Writing", "7.0", 78, false],
  ["Speaking", "6.0", 67, true],
];

export default async function About() {
  const achievements = await getAchievements();
  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pb-6 pt-14 sm:px-6 lg:grid-cols-[7fr_5fr] lg:gap-14">
        <div>
          <h1 className="text-4xl sm:text-5xl">Người sẽ ngồi <span className="said">cạnh bạn</span> trong việc học.</h1>
        </div>
        <div className="frame overflow-hidden bg-secondary">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${MEDIA}/photos/avatar.png`} alt="Chân dung Hồng Đặng" className="h-[380px] w-full object-cover object-[50%_18%]" />
        </div>
      </section>

      <section id="journey" className="py-14">
        <Wrap>
          <h2 className="text-3xl">My Journey</h2>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {JOURNEY.map(([t, s], i) => (
              <div key={t}>
                <div className="flex h-5 items-center"><span className={`dot ${i === JOURNEY.length - 1 ? "on" : "done"}`} />{i < JOURNEY.length - 1 && <span className="hidden h-0.5 flex-1 bg-line lg:block" />}</div>
                <div className="mt-3 text-lg font-bold lg:pr-4">{t}</div>
                <div className="mt-1 text-[15px] text-muted lg:pr-4">{s}</div>
              </div>
            ))}
          </div>
          <blockquote className="mt-10 max-w-3xl border-l-4 border-accent-bright pl-5 text-xl font-semibold leading-relaxed">Cô luôn bắt đầu bằng câu hỏi: việc này có thực sự giúp một người phát triển hơn và tiến gần hơn tới mục tiêu của họ không?</blockquote>
        </Wrap>
      </section>

      <section id="beliefs" className="pb-16">
        <Wrap>
          <h2 className="text-3xl">Core Beliefs</h2>
          <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
            {BELIEFS.map(([t, s]) => (
              <div key={t}><dt className="text-[17px] font-bold">{t}</dt><dd className="text-sm text-muted">{s}</dd></div>
            ))}
          </dl>
        </Wrap>
      </section>

      <Band id="education">
        <div className="grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
          <div>
            <h2 className="text-3xl">Education Background</h2>
            <ul className="mt-5 flex flex-col gap-3.5 text-[17px]">
              {["THPT Chuyên Ngoại ngữ", "ĐH Kinh tế Quốc dân, loại Xuất sắc"].map((t) => (
                <li key={t} className="flex items-center gap-3"><Icon name="cap" className="text-accent" />{t}</li>
              ))}
            </ul>
            {achievements.length > 0 && (
              <details className="mt-6 text-[15px] text-muted">
                <summary className="cursor-pointer font-bold text-tag-ink">Thành tích thời đại học</summary>
                <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">{achievements.map((a) => <li key={a}>{a}</li>)}</ul>
              </details>
            )}
          </div>
          <div className="rounded-xl bg-card p-8 text-foreground">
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
            <p className="mt-4 text-sm text-muted">Cô thi lại ngày 25/01/2027 để nghiêm túc theo đuổi việc làm giáo viên.</p>
          </div>
        </div>
      </Band>

      <section id="hobbies" className="py-16">
        <Wrap>
          <h2 className="mb-6 text-3xl">Hobbies</h2>
          <Hobbies />
        </Wrap>
      </section>
      <ContactCta />
    </>
  );
}
