import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHead, Wrap } from "@/components/Ui";
import { MENUS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources",
  description: "Công cụ và website để học IELTS: tính điểm Overall, đếm ngược ngày thi, cấu trúc kỳ thi, Band Descriptors chính thức, checklist chọn nơi học.",
};

const PDF = "https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/";
const OFFICIAL: [string, string, string][] = [
  ["Speaking Band Descriptors", "PDF", `${PDF}ielts-speaking-band-descriptors.pdf`],
  ["Writing Band Descriptors", "PDF", `${PDF}ielts-writing-band-descriptors.pdf`],
  ["IELTS.org", "Trang chính thức", "https://ielts.org"],
  ["British Council", "Đăng ký thi, luyện đề", "https://takeielts.britishcouncil.org"],
  ["IDP IELTS", "Đăng ký thi, học liệu", "https://ielts.idp.com"],
];

export default function Resources() {
  const tools = MENUS.find((m) => m.key === "resources")!.items;
  return (
    <>
      <PageHead title="Công cụ để bạn tự học được." />
      <Wrap className="pb-16 pt-2">
        <section id="toolkits" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="card-box flex items-start gap-4 p-6 transition hover:border-accent">
              <Icon name={t.icon} size={26} />
              <span><span className="block text-lg font-extrabold">{t.title}</span><span className="text-sm text-muted">{t.sub}</span></span>
            </Link>
          ))}
        </section>
        <section id="websites" className="mt-12">
          <h2 className="text-2xl">Nguồn chính thức</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {OFFICIAL.map(([t, s, h]) => (
              <li key={h}><a href={h} rel="noopener" className="flex min-h-12 items-center gap-4 py-2 hover:text-accent"><span className="font-bold">{t}</span><span className="text-sm text-muted">{s}</span><span aria-hidden="true" className="ml-auto text-accent">↗</span></a></li>
            ))}
          </ul>
        </section>
      </Wrap>
    </>
  );
}
