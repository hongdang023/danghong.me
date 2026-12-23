import Link from "next/link";
import Icon from "@/components/Icon";
import type { NavItem } from "@/lib/site";

/** Cards that open a page: icon, name, one full sentence. */
export default function LinkCards({ items }: { items: NavItem[] }) {
  // Four in a row, otherwise three; a short last row stays centred.
  const width = items.length === 4 ? "lg:w-[calc(25%-0.94rem)]" : "lg:w-[calc(33.333%-0.84rem)]";
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {items.map((x) => (
        <Link key={x.href} href={x.href} className={`card-box group flex w-full flex-col p-7 sm:w-[calc(50%-0.625rem)] ${width} transition hover:-translate-y-0.5 hover:border-accent-bright hover:shadow-lg`}>
          <Icon name={x.icon} size={34} />
          <h3 className="mt-5 text-2xl group-hover:text-accent">{x.title}</h3>
          <p className="mt-2 mb-5 leading-relaxed text-muted">{x.desc ?? x.sub}</p>
          <span aria-hidden="true" className="mt-auto font-bold text-accent">→</span>
        </Link>
      ))}
    </div>
  );
}
