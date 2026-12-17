import PageNavigation from "@/components/PageNavigation";
import type { Clip } from "@/lib/evidence";

export function PageHeader({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <section className="pt-16 pb-8 px-6 text-center">
      <p className="tag-block mb-4">{kicker}</p>
      <h1 className="text-5xl md:text-7xl mb-4">{title}</h1>
      {sub && <p className="text-foreground/60 max-w-2xl mx-auto text-sm font-medium">{sub}</p>}
    </section>
  );
}

export function SubHead({ children }: { children: React.ReactNode }) {
  return <h2 className="text-sm font-bold uppercase tracking-widest text-foreground/60 mb-4">{children}</h2>;
}

export function YouTube({ clip }: { clip: Clip }) {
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

export function Nav({ href }: { href: string }) {
  return <PageNavigation currentHref={href} />;
}
