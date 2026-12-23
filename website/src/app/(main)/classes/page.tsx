import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageNavigation from "@/components/PageNavigation";
import { CLASSES, classMedia } from "@/lib/classes";

export const metadata: Metadata = {
  title: "My Classes | Hồng Đặng",
  description: "Ảnh và video thật từ các lớp Ngữ văn, IELTS và AI Teen của cô Hồng.",
};

export default function ClassesPage() {
  return (
    <div className="pb-8">
      <section className="pt-10 md:pt-12 pb-10 px-6 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.1] mb-6">
          <span className="text-accent block uppercase">My Classes.</span>
          <span className="text-xl md:text-2xl block mt-3 opacity-80">Lớp học của Hồng</span>
        </h1>
        <p className="text-lg md:text-xl font-medium text-foreground/70 max-w-2xl mx-auto leading-relaxed">
          Ba môn khác nhau, một cách học chung: con tự làm, tự nhìn lại và thấy mình tiến bộ.
        </p>
      </section>

      <ul className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
        {CLASSES.map((c) => (
            <li key={c.id}>
              <Link
                href={`/classes/${c.id}`}
                className="group h-full flex flex-col bg-card border-thin border-border-custom rounded-3xl overflow-hidden hover:border-accent/40 hover:shadow-xl transition-all"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={classMedia(c.cover.file)} alt={c.cover.alt} className="w-full aspect-[8/5] object-cover bg-secondary" />
                <div className="p-7 flex flex-col flex-grow">
                  <p className="text-sm font-bold text-accent mb-2">{c.role}</p>
                  <h2 className="text-2xl font-extrabold tracking-tight mb-3">{c.label}</h2>
                  <p className="text-base text-foreground/75 leading-relaxed mb-6">{c.desc}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-accent">
                    Xem lớp học
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </li>
        ))}
      </ul>

      <PageNavigation currentHref="/classes" />
    </div>
  );
}
