import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import FaqList from "@/components/FaqList";
import { Page } from "@/components/Ui";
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
      <Page title="Hỏi đáp">
        {FAQ.map((g) => (
          <section key={g.title}>
            <h2 className="mb-4 text-2xl">{g.title}</h2>
            <FaqList items={g.items} />
          </section>
        ))}
      </Page>
      <ContactCta title="Chưa thấy câu của bạn?" />
    </>
  );
}
