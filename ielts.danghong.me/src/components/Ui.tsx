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

export function PageHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-6 pt-14 sm:px-6">
      <h1 className="max-w-3xl text-4xl sm:text-5xl">{title}</h1>
      {lead && <p className="mt-4 max-w-2xl text-lg text-muted">{lead}</p>}
    </section>
  );
}

export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

/** Pale-sea band for evidence sections; deep blue is kept for the foot of the page and tool results. */
export function Band({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className="bg-secondary py-14">
      <Wrap>{children}</Wrap>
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
