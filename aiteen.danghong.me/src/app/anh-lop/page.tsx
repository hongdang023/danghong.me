/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { Nav, PageHeader } from "@/components/AiTeen";
import { Mosaic } from "@/components/Gallery";
import { otherStudents, photos, studentPhotos, studentWorks } from "@/lib/evidence";

export const metadata: Metadata = { title: "Ảnh lớp học" };

export default function AnhLop() {
  const faces = [...studentWorks, ...otherStudents];
  return (
    <div>
      <PageHeader kicker="AI Teen" title="Ảnh lớp học" sub="Album Lớp AI Teen 2026 và khoảnh khắc của từng bạn." />
      <section className="py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl mb-6">Gương mặt AI Teen</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-16">
            {faces.map((f) => (
              <Link key={f.slug} href={`/san-pham/${f.slug}`} className="group text-center">
                <img src={studentPhotos(f.slug)[0]} alt={f.name} className="pixel-img w-full aspect-square object-cover group-hover:-translate-y-1 transition-transform" />
                <span className="pixel text-xl block mt-2 group-hover:text-accent">{f.name}</span>
              </Link>
            ))}
          </div>
          <h2 className="text-4xl mb-6">Lớp AI Teen 2026 <span className="text-foreground/40">· {photos.length} ảnh</span></h2>
          <Mosaic photos={photos} alt="Lớp AI Teen 2026" />
        </div>
      </section>
      <Nav href="/anh-lop" />
    </div>
  );
}
