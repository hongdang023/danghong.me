import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Workplaces from "@/components/Workplaces";
import { CLASSES, PROOFS, classMedia } from "@/lib/classes";

// Mỗi lớp một nơi để học sinh vào học thử.
const TRYOUTS = [
  {
    title: "Game Ngữ văn",
    description: "Bước vào tác phẩm trong sách giáo khoa và sống cùng nhân vật, từ lớp 4 đến lớp 12.",
    image: "/games/demen.jpg",
    href: "/products-hub?cat=education",
  },
  {
    title: "NEMO SWIM",
    description: "Bốn khoá tiếng Anh A1, A2, B1, B2: mỗi bài vài hoạt động ngắn, làm từng bước. Đăng nhập bằng Google để lưu bài.",
    image: "https://nemo12.com/og-image.png",
    href: "https://learn.nemo12.com/swim",
  },
  {
    title: "Simba2",
    description: "Khoá học AI chia theo cấp 1, cấp 2, cấp 3: hiểu AI, hỏi AI cho đúng và tự làm sản phẩm.",
    image: "/images/simba2.webp",
    href: "https://simba2.sutucon.com",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Lời chào */}
      <section className="editorial-spacing min-h-[60vh] flex flex-col justify-center items-center text-center">
        <div className="hero-container animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.1] mb-6">
            <span className="text-accent block uppercase leading-[1.2]">Chào bạn, mình là cô Hồng.</span>
            <span className="text-foreground text-xl md:text-2xl block mt-3 opacity-80">The Learning Architect</span>
          </h1>
          <p className="text-lg md:text-xl leading-relaxed font-medium text-foreground/60 max-w-2xl mx-auto">
            Mình dạy Ngữ văn, IELTS và AI cho học sinh. Môn nào cũng vậy, mình muốn con tự làm được, tự nhìn lại được và thấy mình tiến bộ.
          </p>
        </div>
      </section>

      {/* Ba lối đi */}
      <section aria-labelledby="paths-title" className="w-full max-w-7xl mx-auto px-6 pb-20">
        <h2 id="paths-title" className="text-2xl md:text-3xl font-extrabold tracking-tight mb-6">Bạn đang tìm lớp nào?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {CLASSES.map((c) => (
            <a
              key={c.id}
              href={c.site}
              className="group flex flex-col bg-card border-thin border-border-custom rounded-3xl overflow-hidden hover:border-accent hover:shadow-xl hover:shadow-accent/5 transition-all"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={classMedia(c.cover.file)} alt={c.cover.alt} className="w-full aspect-[16/10] object-cover bg-secondary" />
              <div className="p-7 flex flex-col flex-grow">
                <p className="text-sm font-bold text-accent mb-2">{c.label}</p>
                <h3 className="text-2xl font-extrabold tracking-tight mb-3">{c.question}</h3>
                <p className="text-base text-foreground/75 leading-relaxed mb-6">{c.desc}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-accent">
                  {c.siteLabel}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Câu chuyện chung: chữ lấy từ docs/ecosystem/identity.md §2–3 */}
      <section id="about" className="w-full bg-secondary/60">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[auto_1fr] items-center gap-12 md:gap-16">
          <div className="relative w-64 h-64 md:w-80 md:h-80 justify-self-center rounded-full overflow-hidden border-4 border-secondary shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/avatar.webp"
              alt="Hồng Đặng"
              className="absolute inset-0 w-full h-full object-cover scale-[1.7]"
              style={{ objectPosition: "43% 35%", transformOrigin: "33% 25%" }}
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8 text-balance">Ba môn, một câu hỏi</h2>
            <figure className="p-8 bg-card rounded-[24px] border-thin border-border-custom relative mb-8">
              <div aria-hidden className="absolute -top-4 -left-4 text-6xl text-accent opacity-20 font-serif">&quot;</div>
              <blockquote className="text-lg md:text-xl font-medium leading-relaxed italic">
                Thành công của người học là thành công của tôi nên tôi sẽ nỗ lực hết sức để bạn VỀ ĐÍCH.
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span aria-hidden className="h-0.5 w-8 bg-accent" />
                <span className="text-sm font-bold uppercase tracking-widest text-foreground/60">Triết lý thiết kế</span>
              </figcaption>
            </figure>
            <div className="space-y-5 text-lg leading-relaxed text-foreground/80">
              <p>
                Mình luôn bắt đầu bằng câu hỏi: <strong className="text-foreground">Việc này có thực sự giúp một người phát triển hơn và tiến gần hơn tới mục tiêu của họ không?</strong>
              </p>
              <p>
                Với mình, giáo dục không chỉ là truyền đạt nội dung; đó là thiết kế môi trường, trải nghiệm và hệ thống đủ tốt để một người thay đổi cách họ tư duy, học tập và hành động trong đời sống thực.
              </p>
              <p>
                Một hệ thống giáo dục tốt không chỉ khiến người học thấy “hay” trong lúc học. Nó phải giúp họ tự học, tự tạo ra giá trị, và tiếp tục phát triển ngay cả khi không còn người dạy bên cạnh.
              </p>
            </div>
            <Link href="/about#beliefs" className="group mt-8 inline-flex items-center gap-2 py-2 text-base font-bold text-accent">
              Đọc 5 niềm tin của Hồng
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Ba lời hứa, ba bằng chứng */}
      <section aria-labelledby="proof-title" className="w-full max-w-7xl mx-auto px-6 py-20">
        <h2 id="proof-title" className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8">Trong lớp của Hồng</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {PROOFS.map((p) => (
            <Link key={p.title} href={p.href} className="group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={classMedia(p.file)} alt={p.alt} loading="lazy" className="w-full aspect-video object-cover rounded-2xl bg-secondary mb-5" />
              <h3 className="text-xl font-extrabold tracking-tight mb-2 group-hover:text-accent transition-colors">{p.title}</h3>
              <p className="text-base text-foreground/75 leading-relaxed mb-3">{p.desc}</p>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-accent">
                Xem video
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Dùng thử */}
      <section aria-labelledby="try-title" className="w-full border-t-thin border-border-custom">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 id="try-title" className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">Cho con dùng thử ngay</h2>
              <p className="text-lg text-foreground/75">Mỗi lớp một nơi để con vào học thử.</p>
            </div>
            <Link href="/products-hub" className="group inline-flex items-center gap-2 py-2 text-base font-bold text-accent">
              Xem tất cả sản phẩm
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TRYOUTS.map((t) => (
              <a key={t.title} href={t.href} className="group flex flex-col bg-card border-thin border-border-custom rounded-2xl overflow-hidden hover:border-accent transition-colors">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.image} alt="" loading="lazy" className="w-full aspect-video object-cover object-top bg-secondary" />
                <div className="p-6">
                  <h3 className="text-xl font-extrabold tracking-tight mb-2 group-hover:text-accent transition-colors">{t.title}</h3>
                  <p className="text-base text-foreground/75 leading-relaxed">{t.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Nơi làm việc */}
      <section aria-labelledby="work-title" className="w-full border-t-thin border-border-custom">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h2 id="work-title" className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8">Nơi Hồng đang làm việc</h2>
          <Workplaces />
        </div>
      </section>
    </div>
  );
}
