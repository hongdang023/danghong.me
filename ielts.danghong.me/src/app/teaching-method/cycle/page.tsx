import type { Metadata } from "next";
import Link from "next/link";
import LearningCycle from "@/components/LearningCycle";
import { PageHead, Section } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Learning Cycle: một buổi học",
  description: "Ba giai đoạn của một buổi học theo Learning Cycle của reDesign, kèm ví dụ từ buổi Speaking.",
};

export default function Cycle() {
  return (
    <>
      <PageHead title="Learning Cycle" lead="Một buổi học đi qua ba giai đoạn: hiểu mình học để làm gì, tự luyện, rồi nhìn lại. Bấm vào từng giai đoạn để xem." />
      <Section sea><LearningCycle /></Section>
      <Section>
        <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-muted">Khung này của reDesign (2016). <Link href="/teaching-method/sources/" className="font-bold text-accent">Xem nguồn →</Link></p>
      </Section>
    </>
  );
}
