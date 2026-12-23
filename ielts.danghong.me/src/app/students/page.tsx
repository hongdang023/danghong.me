import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import Link from "next/link";
import OldAnchors from "@/components/OldAnchors";
import { PageHead, Section } from "@/components/Ui";
import { clips, photos } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Students",
  description: "Lớp học của cô Hồng: ảnh, video, lời viết sau buổi học và phần tự tổng kết bằng lời của học viên.",
};

const QUOTES = [
  "Hôm nay em không phải học một mình, ngoài ra còn được chị cho nghe nhạc khá vui.",
  "So với buổi 1 và buổi 2 thì em thấy khi làm unit 1 dễ dàng hơn, nhanh hơn mặc dù vẫn còn sai một hai câu.",
];

const OLD = { reflect: "/students/reflect/" };

export default function Students() {
  const [lead, ...rest] = photos;
  return (
    <>
      <OldAnchors map={OLD} />
      <PageHead title={<>Lớp học, qua lời <span className="said">học viên</span></>} lead="Các bạn học theo nhóm nhỏ, trực tuyến và trực tiếp, và mang tiếng Anh ra phố cùng Nemo Walk." />

      {lead && (
        <Section>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img id="photos" src={lead.src} alt={lead.alt} className="frame aspect-[4/3] w-full object-cover sm:aspect-[8/3]" />
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {rest.map((p) => (
              <figure key={p.file}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} loading="lazy" className="frame aspect-[4/3] w-full object-cover" />
                <figcaption className="mt-3 text-muted">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {clips.length > 0 && (
        <Section id="videos" sea title="Một phút trong lớp" lead="Mỗi video là một khoảnh khắc thật: lúc bí, lúc tự tìm ra, và lúc nói được.">
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3">
            {clips.map((c) => (
              <figure key={c.file} className="mx-auto w-full max-w-[300px]">
                <video src={c.src} poster={c.poster} controls playsInline preload="none" aria-label={c.title} className="frame aspect-[9/16] w-full bg-card" />
                <figcaption className="mt-3 text-lg font-bold leading-snug">{c.title}{c.who && <span className="block text-base font-normal text-muted">{c.who}</span>}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      <Section id="voices" title="Lời học viên">
        <div className="grid gap-5 md:grid-cols-2">
          {QUOTES.map((q) => <blockquote key={q} className="card-box p-8 font-head text-2xl font-bold leading-snug text-band-deep">“{q}”</blockquote>)}
        </div>
        <p className="mt-5 text-muted">Khánh Ly, sinh viên năm 2, ĐH Đại Nam. Viết sau buổi học, giữ nguyên câu chữ.</p>
        <Link href="/students/reflect/" className="mt-6 inline-block font-bold text-accent">Xem bài Khánh Ly tự tổng kết →</Link>
      </Section>
      <ContactCta />
    </>
  );
}
