import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { METHOD, ROLE, ZALO_URL, photos, studentPhotos, studentWorkShots, studentWorks } from "@/lib/evidence";

const FACES = [
  studentPhotos("hanh-chi")[0], studentPhotos("anh-tu")[0], studentPhotos("minh-khang")[0], studentPhotos("phuc-khanh")[0],
  studentPhotos("tri-minh")[0], studentPhotos("hoang-bach")[0], photos[3], studentPhotos("anh-tu")[1], studentPhotos("hoang-bach")[1],
];

const SECTIONS = [
  { title: "Lớp AI Teen", role: "Lớp học & phương pháp", desc: METHOD.summary, href: "/lop-hoc", image: photos[0] },
  { title: "Ảnh lớp học", role: `${photos.length} ảnh`, desc: "Khoảnh khắc trong Lớp AI Teen 2026.", href: "/anh-lop", image: photos[5] },
  { title: "Sản phẩm học sinh", role: `${studentWorks.length} website`, desc: "My Personal Website Challenge: website, phản tư 4F, video và nhận xét của mentor.", href: "/san-pham", image: studentWorkShots("anh-tu")[0] },
  { title: "Video", role: "Mentor · Phụ huynh · Học sinh", desc: "Hồng, phụ huynh và các em kể về hành trình học AI.", href: "/video", image: "https://i.ytimg.com/vi/Wil_AqMHtLA/hqdefault.jpg" },
];

const btn = "group flex items-center space-x-2 px-10 py-5 bg-accent text-white text-[13px] font-bold tracking-tight uppercase rounded-full hover:scale-105 hover:shadow-xl hover:shadow-accent/20 transition-all";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="tag-block mb-6">AI Teen · Sư Tử Con · Cấp 1, 2, 3</p>
          <h1 className="text-6xl md:text-8xl mb-6">Học AI như <span className="text-accent">xây thế giới khối</span></h1>
          <p className="text-lg text-foreground/80 max-w-xl mb-10">
            Lớp AI Teen: các em học AI, tư duy phản biện và giải quyết vấn đề qua dự án, tự tay làm website, game và video của riêng mình, có mentor đồng hành.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="bg-accent px-8 py-3 inline-flex items-center gap-2">Học thử ngay <ArrowRight size={16} /></a>
            <Link href="/san-pham" className="pixel text-xl bg-[#F3E9D2] text-ink border-4 border-ink px-8 py-3 shadow-[4px_4px_0_rgba(0,0,0,.45)] hover:-translate-y-0.5 transition-transform">Xem sản phẩm học sinh</Link>
          </div>
        </div>
        {/* Bức tường khối ảnh các em */}
        <div className="grid grid-cols-4 gap-2 rotate-[-2deg]">
          {FACES.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="Học sinh AI Teen" className={`pixel-img w-full aspect-square object-cover ${i === 0 ? "col-span-2 row-span-2" : ""} ${i % 3 === 1 ? "translate-y-3" : ""}`} />
          ))}
        </div>
      </section>

      {/* About */}
      <section className="editorial-spacing py-24">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-secondary shadow-2xl">
              <Image src="/images/avatar.webp" alt="Hồng Đặng" fill className="object-cover scale-[1.7]" style={{ objectPosition: "43% 35%", transformOrigin: "33% 25%" }} priority unoptimized />
            </div>
          </div>
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-4">About Hồng</h2>
            <h3 className="text-5xl md:text-6xl mb-8">{ROLE}.</h3>
            <div className="p-8 bg-secondary rounded-[24px] border-thin border-border-custom relative">
              <div className="absolute -top-4 -left-4 text-6xl text-accent opacity-20 font-serif">&quot;</div>
              <p className="text-lg md:text-xl font-medium leading-relaxed italic relative z-10">{METHOD.slogan}</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-0.5 w-8 bg-accent"></div>
                <span className="text-sm font-bold uppercase tracking-widest opacity-60">Sư Tử Con</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="editorial-spacing pb-24">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className={btn}>
            <span>Đăng ký học thử AI Teen</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <Link href="/san-pham" className={btn}>
            <span>Xem sản phẩm học sinh</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Khám phá AI Teen */}
      <section className="editorial-spacing py-24 border-t-thin border-border-custom bg-foreground/[0.01]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-4">AI Teen</h2>
            <h3 className="text-5xl md:text-6xl mb-4">Bằng chứng từ lớp học</h3>
            <p className="text-foreground/60 max-w-2xl mx-auto text-sm font-medium">Lớp học, ảnh, sản phẩm và lời kể của chính học sinh, phụ huynh.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SECTIONS.map((s, i) => (
              <Link key={s.href} href={s.href} className={`group flex flex-col bg-card block-top ${["", "gold", "sky", "lava"][i]} overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/5 hover:border-accent/30`}>
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b-thin border-border-custom">
                  <Image src={s.image} alt={s.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" unoptimized />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <span className="text-[12px] font-bold uppercase tracking-widest text-white flex items-center gap-1.5">Xem <ArrowRight size={14} /></span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h4 className="text-4xl mb-2 group-hover:text-accent transition-colors duration-300">{s.title}</h4>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent bg-accent/5 border border-accent/15 px-3 py-1 rounded-full w-fit mb-4">{s.role}</span>
                  <p className="text-[14px] text-foreground/75 leading-relaxed font-medium">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex justify-center mt-16">
            <Link href="/about" className={btn}>
              <span>Tìm hiểu thêm về Hồng</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
