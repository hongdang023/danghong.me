import { CONTACT_URL } from "@/lib/site";
import { Wrap } from "@/components/Ui";

/** Closing step: one line, one button. Only on pages that build trust, not on tools. */
export default function ContactCta({ title = "Nhắn cô mục tiêu của bạn." }: { title?: string }) {
  return (
    <section className="pb-10 pt-20 text-center">
      <Wrap>
        <h2 className="text-3xl">{title}</h2>
        <a href={CONTACT_URL} rel="noopener" className="btn btn-accent mt-6">Hỏi cô Hồng</a>
      </Wrap>
    </section>
  );
}
