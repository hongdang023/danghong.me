import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import PageNavigation from "@/components/PageNavigation";
import YouTubeClip from "@/components/YouTubeClip";
import { CLASSES, classMedia, videoSource } from "@/lib/classes";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CLASSES.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const c = CLASSES.find((x) => x.id === id);
  return c ? { title: `${c.label} | My Classes | Hồng Đặng`, description: c.desc } : {};
}

export default async function ClassPage({ params }: Props) {
  const { id } = await params;
  const c = CLASSES.find((x) => x.id === id);
  if (!c) notFound();

  return (
    <div className="pb-8">
      <section className="pt-10 md:pt-12 pb-10 px-6 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.1] mb-6">
          <span className="text-accent block uppercase leading-[1.2]">{c.label}</span>
          <span className="text-xl md:text-2xl block mt-3 opacity-80">{c.role}</span>
        </h1>
        <p className="text-lg md:text-xl font-medium text-foreground/70 max-w-2xl mx-auto leading-relaxed">{c.desc}</p>
        <a
          href={c.site}
          className="group mt-8 inline-flex items-center gap-2 px-7 py-4 bg-accent text-white text-sm font-bold rounded-full hover:shadow-xl hover:shadow-accent/20 transition-shadow"
        >
          {c.siteLabel}
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </section>

      <section id="anh" aria-labelledby="anh-title" className="scroll-mt-20 max-w-7xl mx-auto px-6 py-12">
        <h2 id="anh-title" className="text-2xl md:text-3xl font-extrabold tracking-tight mb-8">Trong lớp học</h2>
        <ul className="grid md:grid-cols-3 gap-8">
          {c.photos.map((p) => (
            <li key={p.file}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={classMedia(p.file)} alt={p.alt} className="w-full aspect-[4/3] object-cover rounded-2xl bg-secondary" />
                <figcaption className="mt-3 text-base text-foreground/80 leading-relaxed">{p.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section id="video" aria-labelledby="video-title" className="scroll-mt-20 max-w-7xl mx-auto px-6 py-12 border-t-thin border-border-custom">
        <h2 id="video-title" className="text-2xl md:text-3xl font-extrabold tracking-tight mb-8">Bố mẹ muốn biết</h2>
        <ul className="grid md:grid-cols-3 gap-8 md:grid-rows-[auto_auto_auto] md:gap-y-0">
          {c.videos.map((v) => (
            <li key={v.title} className="md:grid md:grid-rows-subgrid md:row-span-3 md:items-start">
              <h3 className="text-xl font-extrabold tracking-tight mb-2 text-balance">{v.title}</h3>
              <p className="text-base text-foreground/75 leading-relaxed mb-5">{v.desc}</p>
              {v.youtube ? (
                <YouTubeClip id={v.youtube} title={v.title} />
              ) : (
                <video
                  controls
                  playsInline
                  preload="none"
                  {...videoSource(v)}
                  aria-label={v.title}
                  className={`rounded-xl bg-secondary ${v.vertical ? "w-64 aspect-[9/16]" : "w-full aspect-video"}`}
                />
              )}
            </li>
          ))}
        </ul>
      </section>

      <PageNavigation currentHref={`/classes/${c.id}`} />
    </div>
  );
}
