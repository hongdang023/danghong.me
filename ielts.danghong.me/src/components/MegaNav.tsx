"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import Icon from "@/components/Icon";
import { CONTACT_URL, MENUS, type NavItem } from "@/lib/site";

function Item({ i }: { i: NavItem }) {
  const inner = (
    <>
      <Icon name={i.icon} />
      <span>
        {i.title}
        <small>{i.sub}</small>
      </span>
    </>
  );
  return <Link className="it" href={i.href}>{inner}</Link>;
}

export default function MegaNav() {
  const path = usePathname() ?? "/";
  const mobile = useRef<HTMLDetailsElement>(null);
  const closeMobile = () => { if (mobile.current) mobile.current.open = false; };
  return (
    <header className="mega sticky top-0 z-20 border-b border-line bg-card">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Link href="/" className="whitespace-nowrap font-head text-[26px] font-extrabold text-band-deep">Hồng Đặng</Link>
        <nav aria-label="Điều hướng chính" className="hidden flex-1 justify-center gap-1 lg:flex">
          {MENUS.map((m) => {
            const active = path.startsWith(m.href.replace(/\/$/, ""));
            return (
              <div key={m.key} className="mm">
                <Link href={m.href} className={`top${active ? " on" : ""}`}>
                  {m.label}
                  {m.items.length > 0 && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>}
                </Link>
                {m.items.length > 0 && (
                  <div className="panel">
                    <div className="pg mx-auto max-w-6xl px-4 sm:px-6">
                      {m.items.map((i) => <Item key={i.title} i={i} />)}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <div className="flex-1 lg:hidden" />
        <details
          ref={mobile}
          className="relative lg:hidden"
          onKeyDown={(e) => { if (e.key === "Escape") closeMobile(); }}
          onClick={(e) => { if ((e.target as HTMLElement).closest("a")) closeMobile(); }}
        >
          <summary className="btn btn-outline cursor-pointer list-none text-sm">Menu</summary>
          <div className="absolute right-0 top-14 z-30 max-h-[calc(100dvh-96px)] overflow-y-auto w-[min(92vw,360px)] rounded-xl border border-line bg-card p-3 shadow-xl">
            {MENUS.map((m) => (
              <div key={m.key}>
                {m.items.length === 0 ? <Link href={m.href} className="block px-3 py-2.5 text-lg font-extrabold">{m.label}</Link> : (
                  <details className="faq">
                    <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-lg font-extrabold">{m.label}<span aria-hidden="true" className="faq-mark text-2xl font-normal leading-none text-accent">+</span></summary>
                    {[{ title: "Tổng quan", href: m.href }, ...m.items].map((i) => <Link key={i.href} href={i.href} className="block py-2 pl-6 font-semibold">{i.title}</Link>)}
                  </details>
                )}
              </div>
            ))}
            <a href={CONTACT_URL} rel="noopener" className="btn btn-outline mt-3 w-full sm:hidden">Hỏi cô Hồng</a>
          </div>
        </details>
        <a href={CONTACT_URL} className="btn btn-outline hidden sm:inline-flex">Hỏi cô Hồng</a>
      </div>
    </header>
  );
}
