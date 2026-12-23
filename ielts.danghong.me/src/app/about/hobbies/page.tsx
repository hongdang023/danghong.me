import type { Metadata } from "next";
import Hobbies from "@/components/Hobbies";
import Icon from "@/components/Icon";
import { PageHead, Wrap } from "@/components/Ui";
import { NEWSLETTER_URL, type IconName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hobbies",
  description: "Sở thích của cô Hồng: Improv bằng tiếng Anh, phim, vẽ và viết.",
};

const MORE: { icon: IconName; title: string; text: string; link: string; href: string }[] = [
  { icon: "image", title: "Vẽ", text: "Vẽ là lúc cô thả lỏng suy nghĩ và thử một góc nhìn mới. Một bức tranh của cô từng được chọn trưng bày tại triển lãm.", link: "Chuyện bức tranh đi triển lãm", href: `${NEWSLETTER_URL}p/21-bai-hoc-tuoi-21-4-lan-au-em-con` },
  { icon: "pen", title: "Viết", text: "Viết giúp cô sắp xếp lại suy nghĩ và nhìn lại những bài học mỗi ngày. Cô viết trên Substack.", link: "Đọc bài của cô", href: NEWSLETTER_URL },
];

export default function HobbiesPage() {
  return (
    <>
      <PageHead title="Hobbies" lead="Cô ở ngoài lớp học. Cô cũng học tiếng Anh qua những điều mình thích, như diễn Improv." />
      <Wrap className="pb-16">
        <Hobbies />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {MORE.map((m) => (
            <div key={m.title} className="card-box flex flex-col p-8">
              <Icon name={m.icon} size={34} />
              <h2 className="mt-4 text-2xl">{m.title}</h2>
              <p className="mt-2 mb-5 leading-relaxed text-muted">{m.text}</p>
              <a href={m.href} rel="noopener" className="mt-auto font-bold text-accent">{m.link} ↗</a>
            </div>
          ))}
        </div>
      </Wrap>
    </>
  );
}
