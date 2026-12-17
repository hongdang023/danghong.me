/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Trophy } from "lucide-react";
import { Mosaic } from "@/components/Gallery";
import { YouTube } from "@/components/AiTeen";
import { otherStudents, studentFaces, studentPhotos, studentReflections, studentWorkShots, studentWorks } from "@/lib/evidence";

const all = () => [
  ...studentWorks,
  ...otherStudents.map((o) => ({ ...o, award: undefined, summary: "", website: "", feedback: "", video: undefined })),
];

export function generateStaticParams() {
  return all().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: all().find((s) => s.slug === slug)?.name ?? "Học sinh" };
}

export default async function StudentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = all().find((x) => x.slug === slug)!;
  const photos = studentPhotos(slug);
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Link href="/san-pham" className="pixel text-xl text-foreground/70 hover:text-accent flex items-center gap-2 mb-8"><ArrowLeft size={16} /> Tất cả học sinh</Link>
      <div className="grid md:grid-cols-[280px_1fr] gap-10 items-start mb-12">
        <img src={photos[0]} alt={s.name} className="pixel-img w-full aspect-square object-cover" />
        <div>
          {s.award && <p className="tag-block mb-3 inline-flex items-center gap-1"><Trophy size={14} /> {s.award}</p>}
          <h1 className="text-6xl md:text-7xl mb-2">{s.name}</h1>
          <p className="text-foreground/60 mb-5">{s.grade}</p>
          {s.summary && <p className="text-lg text-foreground/85 mb-6 max-w-2xl">{s.summary}</p>}
          <div className="flex flex-wrap gap-3">
            {s.website && <a href={s.website} target="_blank" rel="noopener noreferrer" className="bg-accent px-6 py-2 inline-flex items-center gap-2">Xem website <ExternalLink size={14} /></a>}
            {s.feedback && <a href={s.feedback} target="_blank" rel="noopener noreferrer" className="pixel text-xl border-[3px] border-ink bg-secondary px-6 py-2 inline-flex items-center gap-2 shadow-[4px_4px_0_var(--ink)]">Nhận xét mentor <ExternalLink size={14} /></a>}
          </div>
        </div>
      </div>
      {s.video && <div className="max-w-3xl mb-12"><YouTube clip={{ id: s.video, title: `${s.name} kể về hành trình học AI` }} /></div>}
      {[
        ["Khoảnh khắc", studentFaces(slug)],
        ["Sản phẩm em làm", studentWorkShots(slug)],
        ["Phản tư 4F", studentReflections(slug)],
      ].filter(([, list]) => list.length > 0).map(([title, list]) => (
        <section key={title as string} className="mb-14">
          <h2 className="text-4xl mb-5">{title as string} <span className="text-foreground/40">· {(list as string[]).length} ảnh</span></h2>
          <Mosaic photos={list as string[]} alt={`${s.name}: ${title}`} />
        </section>
      ))}
    </div>
  );
}
