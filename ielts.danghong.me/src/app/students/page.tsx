import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import { Band, PageHead, Wrap } from "@/components/Ui";
import { clips, photos } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Students",
  description: "Lớp học của cô Hồng: ảnh, video, lời viết sau buổi học và phần tự tổng kết bằng lời của học viên.",
};

const QUOTES = [
  "Hôm nay em không phải học một mình, ngoài ra còn được chị cho nghe nhạc khá vui.",
  "So với buổi 1 và buổi 2 thì em thấy khi làm unit 1 dễ dàng hơn, nhanh hơn mặc dù vẫn còn sai một hai câu.",
];

export default function Students() {
  const [lead, ...rest] = photos;
  return (
    <>
      <PageHead title="Lớp học, qua lời học viên." />

      {lead && (
        <section id="photos" className="pb-14 pt-2">
          <Wrap className="grid gap-3 sm:grid-cols-3">
            {[lead, ...rest].map((p, i) => (
              <figure key={p.file} className={i === 0 ? "sm:col-span-3" : ""}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} loading={i ? "lazy" : undefined} className={`frame w-full object-cover ${i === 0 ? "aspect-[8/3]" : "aspect-[4/3]"}`} />
                <figcaption className="mt-1.5 text-sm text-muted">{p.caption}</figcaption>
              </figure>
            ))}
          </Wrap>
        </section>
      )}

      {clips.length > 0 && (
        <section id="videos" className="pb-16">
          <Wrap>
            <h2 className="text-2xl">Một phút trong lớp</h2>
            <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 lg:grid-cols-6">
              {clips.map((c) => (
                <figure key={c.file}>
                  <video src={c.src} poster={c.poster} controls playsInline preload="none" aria-label={c.title} className="aspect-[9/16] frame w-full bg-card" />
                  <figcaption className="mt-2 text-[15px] font-bold leading-snug">{c.title}{c.who && <span className="block text-sm font-normal text-muted">{c.who}</span>}</figcaption>
                </figure>
              ))}
            </div>
          </Wrap>
        </section>
      )}

      <Band id="voices">
        <div className="grid gap-10 md:grid-cols-2">
          {QUOTES.map((q) => <blockquote key={q} className="border-l-4 border-accent-bright pl-5 text-xl leading-relaxed">{q}</blockquote>)}
        </div>
        <p className="mt-6 text-sm text-muted">Khánh Ly, sinh viên năm 2, ĐH Đại Nam. Viết sau buổi học, giữ nguyên câu chữ.</p>
      </Band>

      <section id="reflect" className="py-14">
        <Wrap className="grid items-start gap-6 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl">Khánh Ly tự tổng kết bài am, is, are</h2>
          <div className="flex flex-col gap-1.5 font-hand text-[26px] leading-snug">
            <div>– I thì đi với Am; She, he, it đi với is; we, you, they đi với are</div>
            <div>– nếu là câu hỏi thì sẽ đảo động từ tobe lên trước chủ ngữ (ví dụ: Am I a university student?)</div>
            <div>– câu hỏi là Is thì câu trả lời cũng là is. câu hỏi are câu trả lời cũng dùng are</div>
          </div>
        </Wrap>
      </section>
      <ContactCta />
    </>
  );
}
