import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Nav, PageHeader } from "@/components/AiTeen";
import { LEVELS, METHOD, ROLE, SUTUCON_URL, ZALO_URL, stats } from "@/lib/evidence";

export const metadata: Metadata = { title: "Lớp AI Teen" };

export default function LopHoc() {
  return (
    <div>
      <PageHeader kicker="AI Teen · Sư Tử Con" title="Lớp AI Teen" sub={METHOD.tagline} />
      <section className="py-10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className={s.value ? "bg-card border-thin border-border-custom rounded-2xl p-6" : "todo rounded-2xl p-6"}>
              <div className="text-3xl font-black">{s.value ?? "—"}</div>
              <div className="mt-1 text-xs text-foreground/60">{s.label}{!s.value && " · đang cập nhật"}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="py-10 px-6">
        <div className="max-w-4xl mx-auto bg-card border-thin border-border-custom p-8 md:p-10 rounded-2xl shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-accent bg-accent/5 border border-accent/15 px-3 py-1 rounded-full w-fit mb-5">{ROLE} · {LEVELS}</p>
          <p className="text-lg leading-relaxed">{METHOD.summary}</p>
          <p className="mt-4 italic text-foreground/70">“{METHOD.slogan}”</p>
          <p className="mt-6 text-foreground/60 text-sm">
            Lịch học, học phí và chương trình chi tiết do Sư Tử Con quản lý:{" "}
            <a href={SUTUCON_URL} target="_blank" rel="noopener noreferrer" className="text-accent font-semibold hover:underline">sutucon.com</a>.
          </p>
          <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-[13px] font-bold uppercase bg-accent text-white px-8 py-4 rounded-full hover:scale-105 transition-all">
            Đăng ký học thử <ArrowRight size={14} />
          </a>
        </div>
      </section>
      <Nav href="/lop-hoc" />
    </div>
  );
}
