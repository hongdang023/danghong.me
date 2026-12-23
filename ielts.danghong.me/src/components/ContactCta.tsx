import { CONTACT_URL } from "@/lib/site";
import { Wrap } from "@/components/Ui";

/** Closing step: one line, one button. Only on pages that build trust, not on tools. */
export default function ContactCta({ title = "Nhắn cô điểm cần đạt, hạn nộp và trình độ hiện tại." }: { title?: string }) {
  return (
    <section className="pb-6 pt-12">
      <Wrap className="flex flex-wrap items-center justify-between gap-6">
        <h2 className="max-w-2xl text-2xl">{title}</h2>
        <a href={CONTACT_URL} rel="noopener" className="btn btn-accent">Hỏi cô Hồng</a>
      </Wrap>
    </section>
  );
}
