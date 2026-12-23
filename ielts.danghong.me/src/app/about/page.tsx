import type { Metadata } from "next";
import LinkCards from "@/components/LinkCards";
import OldAnchors from "@/components/OldAnchors";
import { Section } from "@/components/Ui";
import { MEDIA, MENUS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Hồng",
  description: "Hồng Đặng, IELTS Mentor và Teacher tại Nemo12: hành trình, niềm tin, học vấn, điểm IELTS thật và sở thích.",
};

const OLD = { journey: "/about/journey/", beliefs: "/about/beliefs/", education: "/about/education/", hobbies: "/about/hobbies/" };

export default function About() {
  return (
    <>
      <OldAnchors map={OLD} />
      <Section>
        <div className="grid items-center gap-10 pt-12 lg:grid-cols-[7fr_5fr] lg:gap-14">
          <div>
            <h1 className="text-4xl sm:text-6xl">Người sẽ ngồi <span className="said">cạnh bạn</span> trong việc học.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">Cô là Hồng Đặng, IELTS Mentor và IELTS Teacher tại Nemo12. Cô xây rubric, cách phản hồi và quy trình học, để tiến bộ là điều bạn nhìn thấy được.</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${MEDIA}/photos/avatar.png`} alt="Chân dung Hồng Đặng" className="frame h-[380px] w-full object-cover object-[50%_18%] lg:h-[440px]" />
        </div>
      </Section>
      <Section sea title="Tìm hiểu về cô">
        <LinkCards items={MENUS.find((m) => m.key === "about")!.items} />
      </Section>
    </>
  );
}
