"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MENUS } from "@/lib/site";

const PAGES = MENUS.flatMap((m) => [{ title: m.label, href: m.href }, ...m.items]);

/** Previous and next page in menu order, as on danghong.me. Shows only on pages of the menu. */
export default function PageNav() {
  const path = `${(usePathname() ?? "").replace(/\/$/, "")}/`;
  const i = PAGES.findIndex((p) => p.href === path);
  if (i < 0) return null;
  const prev = PAGES[i - 1], next = PAGES[i + 1];
  return (
    <nav aria-label="Trang trước và sau" className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 pb-6 pt-10 sm:px-6">
      {prev ? <Link href={prev.href} className="hover:text-accent"><span className="block text-sm text-muted">← Trang trước</span><span className="text-lg font-bold">{prev.title}</span></Link> : <span />}
      {next && <Link href={next.href} className="text-right hover:text-accent"><span className="block text-sm text-muted">Trang sau →</span><span className="text-lg font-bold">{next.title}</span></Link>}
    </nav>
  );
}
