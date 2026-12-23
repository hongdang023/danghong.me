import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, Section } from "@/components/Ui";
import { STORIES } from "@/lib/stories";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => STORIES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = STORIES.find((x) => x.slug === slug)!;
  return { title: `${s.tag}: ${s.title}`, description: `Chuyện lớp học ${s.tag}: điều đang xảy ra và cách cô Hồng dạy.` };
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const i = STORIES.findIndex((x) => x.slug === slug);
  const s = STORIES[i], next = STORIES[i + 1];
  return (
    <>
      <PageHead title={s.title} lead={s.sum}>
        <p className="mt-5 font-bold text-accent">{s.tag}</p>
      </PageHead>
      <Section title="Chuyện"><div className="max-w-3xl space-y-4 text-lg leading-relaxed">{s.story}</div></Section>
      <Section sea title="Điều đang xảy ra"><div className="max-w-3xl space-y-4 text-lg leading-relaxed">{s.why}</div></Section>
      <Section title="Cô dạy thế nào">
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed">{s.how}</div>
        <p className="mt-8 border-t border-line pt-4 text-sm text-muted">Nguồn: {s.sources} <Link href="/teaching-method/sources/" className="font-bold text-accent">Danh sách đầy đủ →</Link></p>
        <div className="mt-10 flex flex-wrap justify-between gap-4 font-bold text-accent">
          <Link href="/teaching-method/stories/">← Tất cả chuyện</Link>
          {next && <Link href={`/teaching-method/stories/${next.slug}/`}>Chuyện {next.tag} →</Link>}
        </div>
      </Section>
    </>
  );
}
