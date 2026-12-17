import { QUIZ_URL, SUTUCON_URL, TRIAL_URL, classes, press, products, stats, testimonials } from "@/lib/evidence";

function Todo({ children }: { children: React.ReactNode }) {
  return <div className="todo rounded-xl p-5 text-sm">Đang cập nhật · {children}</div>;
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-5 py-12">
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="bg-secondary">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">AI Teen · Sư Tử Con</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">Hồng, mentor lớp AI Teen</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            Đồng hành cùng học sinh cấp 2–3 học AI, tư duy phản biện và giải quyết vấn đề qua dự án, để các con tự làm ra sản phẩm thật.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {TRIAL_URL ? (
              <a href={TRIAL_URL} className="rounded-full bg-accent px-6 py-3 font-semibold text-on-accent">Đăng ký học thử</a>
            ) : (
              <a href={SUTUCON_URL} className="rounded-full bg-accent px-6 py-3 font-semibold text-on-accent">Tìm hiểu Sư Tử Con</a>
            )}
            <a href={QUIZ_URL} className="rounded-full border border-line px-6 py-3 font-semibold">Thử Quiz Challenge</a>
          </div>
        </div>
      </header>

      <Section id="so-lieu" title="Con số">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className={s.value ? "rounded-xl border border-line bg-card p-5" : "todo rounded-xl p-5"}>
              <div className="text-3xl font-bold">{s.value ?? "—"}</div>
              <div className="mt-1 text-sm text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="lop-hoc" title="Lớp học">
        {classes.length ? (
          <ul className="grid gap-4 sm:grid-cols-2">
            {classes.map((c) => (
              <li key={c.name} className="rounded-xl border border-line bg-card p-5">
                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-sm text-muted">{c.period} · {c.grade}</p>
                <p className="mt-2">{c.note}</p>
              </li>
            ))}
          </ul>
        ) : (
          <Todo>các khoá AI Teen Hồng đã dạy, thời gian, khối lớp, ảnh lớp.</Todo>
        )}
      </Section>

      <Section id="san-pham" title="Sản phẩm của học sinh">
        {products.length ? (
          <ul className="grid gap-4 sm:grid-cols-3">
            {products.map((p) => (
              <li key={p.title} className="rounded-xl border border-line bg-card p-5">
                <h3 className="font-semibold">{p.url ? <a href={p.url}>{p.title}</a> : p.title}</h3>
                <p className="text-sm text-muted">{p.student}</p>
                <p className="mt-2 text-sm">{p.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <Todo>sản phẩm học sinh làm trong lớp (có sự đồng ý của phụ huynh).</Todo>
        )}
      </Section>

      <Section id="quiz" title="Quiz Challenge">
        <div className="rounded-xl border border-line bg-card p-6">
          <p>Nền tảng thử thách học AI cho teen, chơi trực tiếp trên web.</p>
          <a href={QUIZ_URL} className="mt-3 inline-block font-semibold text-accent underline">sutucon.pages.dev →</a>
        </div>
      </Section>

      <Section id="nhan-xet" title="Nhận xét">
        {testimonials.length ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {testimonials.map((t) => (
              <figure key={t.author} className="rounded-xl border border-line bg-card p-5">
                <blockquote>“{t.quote}”</blockquote>
                <figcaption className="mt-3 text-sm text-muted">{t.author} · {t.role}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <Todo>lời nhận xét thật của học sinh, phụ huynh hoặc Sư Tử Con.</Todo>
        )}
      </Section>

      {press.length > 0 && (
        <Section id="bao-chi" title="Báo chí">
          <ul className="space-y-2">
            {press.map((p) => (
              <li key={p.url}><a href={p.url} className="underline">{p.title}</a> <span className="text-muted">· {p.outlet}, {p.date}</span></li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
