"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePersona } from "@/components/PersonaProvider";
import { PAGE_LINKS, goalLabel, roleLabel, type PageKey } from "@/lib/persona";

const PAGES: Record<string, PageKey> = { "/about": "about", "/teaching-method": "teaching", "/resources": "resources", "/students": "students", "/newsletter": "newsletter" };

/** The one personalised line of an inner page: who it speaks to, and the best next step. */
export default function PersonaBar() {
  const p = usePersona();
  const path = (usePathname() ?? "/").replace(/\/$/, "");
  if (!p.role || !p.goal || !path) return null;
  const link = PAGES[path] && PAGE_LINKS[p.role][PAGES[path]];
  return (
    <div className="border-b border-line bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-1 px-4 py-2 text-sm sm:px-6">
        <strong>{roleLabel(p.role)} · {goalLabel(p.role, p.goal)}</strong>
        {link && <Link href={link.href} className="font-semibold text-accent">{link.label} →</Link>}
        <Link href="/" onClick={p.reset} className="ml-auto text-muted underline">Đổi</Link>
      </div>
    </div>
  );
}
