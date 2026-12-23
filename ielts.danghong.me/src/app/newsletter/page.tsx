import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, Wrap } from "@/components/Ui";
import { NEWSLETTER_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Bài viết của cô Hồng: bốn chuyện lớp học về bốn kỹ năng IELTS, và các bài về đọc hiểu, từ vựng, viết trên Substack.",
};

const STORIES: [string, string][] = [
  ["Speaking", "\"Em chưa từng đọc Band Descriptors.\""],
  ["Reading", "\"Chữa xong em vẫn chưa hiểu.\""],
  ["Listening", "\"Sai 10 đến 15 câu thì được band mấy ạ?\""],
  ["Writing", "\"Em chỉ luyện một dạng biểu đồ.\""],
];

// Substack posts written about Vietnamese reading and writing. Title and link only; the text stays on Substack.
const POSTS: [string, string, string][] = [
  ["Từ vựng", "Có phải chúng ta đang nhầm giữa biết một từ và nhớ nghĩa của một từ?", "co-phai-chung-ta-ang-nham-giua-biet"],
  ["Đọc hiểu", "Một đứa trẻ đọc đúng chữ đã thực sự biết đọc chưa?", "mot-ua-tre-oc-ung-chu-a-thuc-su-biet"],
  ["Viết", "\"Hey AI, VIẾT DÀI HƠN ĐI!\" Nhưng em có thực sự hiểu mình đang viết gì không?", "hey-ai-viet-dai-hon-i-nhung-em-co"],
];

const row = "grid gap-x-6 gap-y-0.5 py-4 hover:text-accent sm:grid-cols-[110px_1fr_auto]";

export default function Newsletter() {
  return (
    <>
      <PageHead title="Bài viết của cô Hồng" lead="Chuyện từ lớp IELTS, và các bài về đọc, từ vựng, viết trên Substack." />
      <Wrap className="grid gap-12 pb-16 pt-2">
        <section id="stories">
          <h2 className="text-2xl">Chuyện lớp học</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {STORIES.map(([k, t]) => (
              <li key={k}><Link href={`/teaching-method/stories/${k.toLowerCase()}/`} className={row}><span className="text-sm text-muted sm:pt-0.5">{k}</span><span className="text-lg font-bold">{t}</span><span aria-hidden="true" className="hidden text-accent sm:block">→</span></Link></li>
            ))}
          </ul>
        </section>
        <section id="substack">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div><h2 className="text-2xl">Trên Substack</h2><p className="text-muted">Về đọc, từ vựng và viết tiếng Việt.</p></div>
            <a href={NEWSLETTER_URL} rel="noopener" className="btn btn-accent">Đăng ký nhận bài</a>
          </div>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {POSTS.map(([k, t, slug]) => (
              <li key={slug}><a href={`${NEWSLETTER_URL}p/${slug}`} rel="noopener" className={row}><span className="text-sm text-muted sm:pt-0.5">{k}</span><span className="text-lg font-bold">{t}</span><span aria-hidden="true" className="hidden text-accent sm:block">↗</span></a></li>
            ))}
          </ul>
        </section>
      </Wrap>
    </>
  );
}
