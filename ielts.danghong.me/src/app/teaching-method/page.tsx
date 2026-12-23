import type { Metadata } from "next";
import LinkCards from "@/components/LinkCards";
import OldAnchors from "@/components/OldAnchors";
import { PageHead, Section } from "@/components/Ui";
import { MENUS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Teaching Method",
  description: "Cách cô Hồng dạy IELTS: triết lý, Learning Cycle, Band Descriptors và chuyện lớp học, kèm nguồn.",
};

const M = "/teaching-method/";
const OLD = {
  philosophy: `${M}philosophy/`, competency: `${M}philosophy/`, inquiry: `${M}philosophy/`, cycle: `${M}cycle/`, subskills: `${M}descriptors/#subskills`, descriptors: `${M}descriptors/`,
  stories: `${M}stories/`, sources: `${M}sources/`,
  "story-speaking": `${M}stories/speaking/`, "story-reading": `${M}stories/reading/`, "story-listening": `${M}stories/listening/`, "story-writing": `${M}stories/writing/`,
};

export default function TeachingMethod() {
  return (
    <>
      <OldAnchors map={OLD} />
      <PageHead title={<>Chậm mà chắc, để bạn <span className="said">tự đứng</span> được.</>} lead="Cô không bắt đầu bằng mẹo làm đề. Cô bắt đầu bằng việc tìm xem bạn đang kẹt ở kỹ năng nào, rồi sửa đúng chỗ đó." />
      <Section>
        <LinkCards items={MENUS.find((m) => m.key === "teaching")!.items} />
      </Section>
    </>
  );
}
