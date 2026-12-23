"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Collapsed detail. Opens by itself when the URL hash is its id, so links into it still work. */
export default function Fold({ id, summary, children, className = "card-box" }: { id?: string; summary: ReactNode; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (!id) return;
    const sync = () => {
      if (location.hash === `#${id}` && ref.current) { ref.current.open = true; ref.current.scrollIntoView(); }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [id]);
  return (
    <details ref={ref} id={id} className={`faq ${className}`}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 text-[17px] font-bold">
        <span>{summary}</span>
        <span aria-hidden="true" className="faq-mark text-2xl font-normal leading-none text-accent">+</span>
      </summary>
      <div className="px-5 pb-5">{children}</div>
    </details>
  );
}
