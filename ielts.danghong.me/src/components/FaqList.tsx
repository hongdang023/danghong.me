import Link from "next/link";
import type { FaqItem } from "@/lib/faq";

export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map(({ q, a, link }) => (
        <details key={q} className="faq card-box">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 text-[17px] font-bold">
            {q}
            <span aria-hidden="true" className="faq-mark text-2xl font-normal leading-none text-accent">+</span>
          </summary>
          <div className="px-5 pb-5">
            <p className="max-w-3xl text-muted">{a}</p>
            {link && (link.href.startsWith("http")
              ? <a href={link.href} rel="noopener" className="mt-2 inline-block font-bold text-accent">{link.label} ↗</a>
              : <Link href={link.href} className="mt-2 inline-block font-bold text-accent">{link.label} →</Link>)}
          </div>
        </details>
      ))}
    </div>
  );
}
