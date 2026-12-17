import { ArrowRight, ExternalLink, Trophy } from "lucide-react";
import PageNavigation from "@/components/PageNavigation";
import {
  CHALLENGE_URL, LEVELS, METHOD, ROLE, SUTUCON_URL, YOUTUBE_URL, ZALO_URL,
  mentorClips, parentClips, photos, stats, studentClips, studentWorks, type Clip,
} from "@/lib/evidence";

function SectionHead({ id, title, sub }: { id: string; title: string; sub?: string }) {
  return (
    <div id={id} className="text-center mb-12 scroll-mt-28">
      <h2 className="text-3xl font-black uppercase tracking-tight mb-3">{title}</h2>
      {sub && <p className="text-foreground/60 text-sm max-w-2xl mx-auto">{sub}</p>}
    </div>
  );
}

function YouTube({ clip }: { clip: Clip }) {
  return (
    <figure className="bg-card border-thin border-border-custom rounded-2xl overflow-hidden shadow-sm">
      <div className="aspect-video">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${clip.id}`}
          title={clip.title}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <figcaption className="p-4 text-sm font-semibold">{clip.title}</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="pt-16 pb-12 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[11px] font-bold tracking-widest uppercase text-accent mb-4">AI Teen · Sư Tử Con</p>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-5">Hồng Đặng<br />{ROLE}</h1>
            <p className="text-foreground/70 text-lg mb-2">{LEVELS} học AI qua dự án và tự làm ra sản phẩm thật.</p>
            <p className="text-foreground/50 text-sm mb-8">“{METHOD.slogan}”</p>
            <div className="flex flex-wrap gap-3">
              <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[13px] font-bold uppercase bg-accent text-white px-6 py-3 rounded-full hover:bg-accent/90 transition-all">
                Đăng ký học thử <ArrowRight size={14} />
              </a>
              <a href="#san-pham" className="text-[13px] font-bold uppercase border-thin border-border-custom px-6 py-3 rounded-full hover:bg-secondary/40 transition-all">Xem sản phẩm học sinh</a>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photos[0]} alt="Lớp AI Teen 2026" className="rounded-2xl shadow-sm w-full aspect-[4/3] object-cover" />
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 px-6 bg-foreground/[0.01] border-y-thin border-border-custom">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className={s.value ? "bg-card border-thin border-border-custom rounded-2xl p-6" : "todo rounded-2xl p-6"}>
              <div className="text-3xl font-black">{s.value ?? "—"}</div>
              <div className="mt-1 text-xs text-foreground/60">{s.label}{!s.value && " · đang cập nhật"}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Lớp học */}
      <section className="py-14 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHead id="lop-hoc" title="Lớp AI Teen" sub={METHOD.tagline} />
          <div className="bg-card border-thin border-border-custom p-8 md:p-10 rounded-2xl shadow-sm">
            <p className="text-lg leading-relaxed">{METHOD.summary}</p>
            <p className="mt-4 text-foreground/60 text-sm">
              Lịch học, học phí và chương trình chi tiết do Sư Tử Con quản lý:{" "}
              <a href={SUTUCON_URL} target="_blank" rel="noopener noreferrer" className="text-accent font-semibold hover:underline">sutucon.com</a>.
            </p>
          </div>
        </div>
      </section>

      {/* Ảnh lớp */}
      <section className="py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHead id="anh-lop" title="Ảnh lớp học" sub="Album Lớp AI Teen 2026" />
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 [&>img]:mb-3">
            {photos.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt={`Lớp AI Teen 2026, ảnh ${i + 1}`} loading="lazy" className="w-full rounded-xl" />
            ))}
          </div>
        </div>
      </section>

      {/* Sản phẩm học sinh */}
      <section className="py-14 px-6 bg-foreground/[0.01] border-y-thin border-border-custom">
        <div className="max-w-6xl mx-auto">
          <SectionHead id="san-pham" title="Sản phẩm của học sinh" sub="My Personal Website Challenge: mỗi em tự làm website, viết phản tư 4F và quay video, rồi nhận nhận xét chi tiết từ mentor." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentWorks.map((w) => (
              <article key={w.name} className="bg-card border-thin border-border-custom rounded-2xl p-6 shadow-sm flex flex-col">
                {w.award && (
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-accent mb-2"><Trophy size={13} /> {w.award}</p>
                )}
                <h3 className="text-xl font-black">{w.name}</h3>
                <p className="text-xs text-foreground/50 mb-3">{w.grade}</p>
                <p className="text-sm text-foreground/80 flex-grow">{w.summary}</p>
                <div className="mt-5 flex flex-wrap gap-4 text-[13px] font-bold">
                  <a href={w.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-accent hover:underline">Website <ExternalLink size={12} /></a>
                  <a href={w.feedback} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline">Nhận xét mentor <ExternalLink size={12} /></a>
                  {w.video && (
                    <a href={`https://www.youtube.com/watch?v=${w.video}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline">Video <ExternalLink size={12} /></a>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="text-center mt-8 text-sm">
            <a href={CHALLENGE_URL} target="_blank" rel="noopener noreferrer" className="text-accent font-bold hover:underline">Xem toàn bộ Challenge →</a>
          </p>
        </div>
      </section>

      {/* Video */}
      <section className="py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHead id="video" title="Video" sub="Mentor, phụ huynh và học sinh kể về hành trình học AI." />
          <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/60 mb-4">Hồng kể về học sinh</h3>
          <div className="grid md:grid-cols-2 gap-6 mb-12">{mentorClips.map((c) => <YouTube key={c.id} clip={c} />)}</div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/60 mb-4">Phụ huynh nói về con</h3>
          <div className="grid md:grid-cols-3 gap-6 mb-12">{parentClips.map((c) => <YouTube key={c.id} clip={c} />)}</div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/60 mb-4">Học sinh kể</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[...studentClips, ...studentWorks.filter((w) => w.video).map((w) => ({ id: w.video!, title: `${w.name} · ${w.grade.split(" · ")[0]}` }))].map((c) => <YouTube key={c.id} clip={c} />)}
          </div>
          <p className="text-center mt-8 text-sm">
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="text-accent font-bold hover:underline">Kênh YouTube Sư Tử Con →</a>
          </p>
        </div>
      </section>

      <PageNavigation currentHref="/" />
    </div>
  );
}
