import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import FaqList from "@/components/FaqList";
import { PageHead, Section } from "@/components/Ui";
import { FAQ } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Hỏi đáp",
  description: "Học IELTS với cô Hồng, cách tính điểm, hiệu lực phiếu, thi lại một kỹ năng, và dữ liệu trên trang này.",
};

const LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Faq() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      <PageHead title="Hỏi đáp" lead="Những câu bố mẹ và các bạn hay hỏi cô, và cách trang này dùng dữ liệu." />
      {FAQ.map((g, i) => (
        <Section key={g.title} title={g.title} sea={i % 2 === 0}>
          <FaqList items={g.items} />
        </Section>
      ))}
      <ContactCta title="Chưa thấy câu của bạn?" />
    </>
  );
}
