/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";
import { Nav, PageHeader } from "@/components/AiTeen";
import { CHALLENGE_URL, otherStudents, studentPhotos, studentWorks } from "@/lib/evidence";

export const metadata: Metadata = { title: "Sản phẩm học sinh" };
const BAR = ["", "gold", "sky", "dirt", "lava"];

export default function SanPham() {
  return (
    <div>
      <PageHeader kicker="AI Teen" title="Sản phẩm của học sinh" sub="My Personal Website Challenge: mỗi em tự làm website, viết phản tư 4F và quay video, rồi nhận nhận xét chi tiết từ mentor." />
      <section className="py-10 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {studentWorks.map((w, i) => {
            const ph = studentPhotos(w.slug);
            return (
              <Link key={w.slug} href={`/san-pham/${w.slug}`} className={`group bg-card block-top ${BAR[i % 5]} flex flex-col hover:-translate-y-1 transition-transform`}>
                <div className="relative aspect-[4/3] overflow-hidden border-b-[3px] border-ink">
                  <img src={ph[0]} alt={w.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  {w.award && <span className="tag-block absolute top-3 left-3 inline-flex items-center gap-1"><Trophy size={13} /> {w.award}</span>}
                </div>
                <div className="grid grid-cols-4 gap-1 p-1 bg-ink">
                  {ph.slice(1, 5).map((src) => <img key={src} src={src} alt="" className="w-full aspect-square object-cover" loading="lazy" />)}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-4xl">{w.name}</h2>
                  <p className="text-xs text-foreground/50 mb-3">{w.grade}</p>
                  <p className="text-sm text-foreground/80 flex-grow">{w.summary}</p>
                  <span className="pixel text-xl text-accent mt-4 flex items-center gap-1">Xem {ph.length} ảnh, website, video <ArrowRight size={14} /></span>
                </div>
              </Link>
            );
          })}
        </div>
        <h2 className="max-w-6xl mx-auto text-4xl mt-16 mb-6">Các bạn khác trong lớp</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {otherStudents.map((o) => {
            const ph = studentPhotos(o.slug);
            return (
              <Link key={o.slug} href={`/san-pham/${o.slug}`} className="group bg-card block-top sky hover:-translate-y-1 transition-transform">
                <img src={ph[0]} alt={o.name} className="w-full aspect-[4/3] object-cover border-b-[3px] border-ink" loading="lazy" />
                <div className="p-6"><h3 className="text-4xl">{o.name}</h3><p className="text-xs text-foreground/50">{o.grade} · {ph.length} ảnh</p></div>
              </Link>
            );
          })}
        </div>
        <p className="text-center mt-12">
          <a href={CHALLENGE_URL} target="_blank" rel="noopener noreferrer" className="pixel text-2xl text-accent hover:underline">Xem toàn bộ Challenge →</a>
        </p>
      </section>
      <Nav href="/san-pham" />
    </div>
  );
}
