import type { ReactNode } from "react";

export function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex min-h-8 items-center rounded-xl bg-secondary px-3.5 text-sm font-bold text-tag-ink ${className}`}>
      {children}
    </span>
  );
}

/** Numbered pointer into a page's "Nguồn" list. */
export function Ref({ n }: { n: number }) {
  return (
    <sup className={`ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-lg px-1.5 align-baseline text-xs font-bold bg-secondary text-tag-ink ring-1 ring-line`}>
      {n}
    </sup>
  );
}

/** Centred opening of every page, as on danghong.me: what the page is, then why it matters. */
export function PageHead({ title, lead, children }: { title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-4xl px-4 pb-10 pt-14 text-center sm:px-6 sm:pt-20">
      <h1 className="text-4xl sm:text-6xl">{title}</h1>
      {lead && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{lead}</p>}
      {children}
    </section>
  );
}

export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

/** One topic of a page. `sea` gives it the pale-sea ground. */
export function Section({ id, sea, title, lead, children }: { id?: string; sea?: boolean; title?: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} className={sea ? "bg-secondary py-16 sm:py-20" : title ? "py-16 sm:py-20" : "pb-16 pt-4 sm:pb-20"}>
      <Wrap>
        {title && <h2 className="text-3xl sm:text-4xl">{title}</h2>}
        {lead && <p className="mt-2 max-w-3xl text-lg text-muted">{lead}</p>}
        {(title || lead) ? <div className="mt-8">{children}</div> : children}
      </Wrap>
    </section>
  );
}

/** Simple text page (Hỏi đáp, Quyền riêng tư). */
export function Page({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl sm:text-5xl">{title}</h1>
      {lead && <p className="mt-4 max-w-2xl text-lg text-muted">{lead}</p>}
      <div className="mt-10 space-y-8">{children}</div>
    </div>
  );
}
