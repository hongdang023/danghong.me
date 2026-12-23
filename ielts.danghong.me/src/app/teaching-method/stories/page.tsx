import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, Wrap } from "@/components/Ui";
import { STORIES } from "@/lib/stories";

export const metadata: Metadata = {
  title: "Chuyện từ lớp học",
  description: "Bốn chuyện lớp học về Speaking, Reading, Listening và Writing, và cách cô Hồng dạy.",
};

export default function Stories() {
  return (
    <>
      <PageHead title="Chuyện từ lớp học" lead="Từ một buổi trò chuyện với một học sinh lớp 12, đã ẩn danh, lời được kể lại. Mỗi kỹ năng một chuyện." />
      <Wrap className="grid gap-5 pb-16 md:grid-cols-2">
        {STORIES.map((s) => (
          <Link key={s.slug} href={`/teaching-method/stories/${s.slug}/`} className="card-box group flex flex-col p-8 transition hover:-translate-y-0.5 hover:border-accent-bright hover:shadow-lg">
            <p className="font-bold text-accent">{s.tag}</p>
            <h2 className="mt-2 text-2xl group-hover:text-accent sm:text-3xl">{s.title}</h2>
            <p className="mt-3 mb-6 leading-relaxed text-muted">{s.sum}</p>
            <span className="mt-auto font-bold text-accent">Đọc chuyện →</span>
          </Link>
        ))}
      </Wrap>
    </>
  );
}
