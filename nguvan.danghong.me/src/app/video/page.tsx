import type { Metadata } from "next";
import { VideoCard } from "@/components/ClassMedia";
import { Band, ContactCta, Page } from "@/components/Ui";
import { VIDEO_TOPICS } from "@/lib/media";

export const metadata: Metadata = {
  title: "Video",
  description: "Video ngắn của cô Hồng về học Văn: điểm thấp, văn mẫu, năng khiếu, và cách bố mẹ đồng hành cùng con.",
};

const TINTS = ["sage", "sky", "rose", "lilac"] as const;

export default function Videos() {
  return (
    <Page eyebrow="Video" title="Cô Hồng chia sẻ" lead="Mỗi video ngắn trả lời một câu hỏi về học Văn. Bố mẹ chọn câu mình đang lo để xem trước.">
      {VIDEO_TOPICS.map((t, i) => (
        <Band key={t.id} id={t.id} title={t.title} tint={TINTS[i % TINTS.length]}>
          <div className="grid gap-8 md:grid-cols-2">
            {t.videos.map((v) => <VideoCard key={v.slug} video={v} />)}
          </div>
        </Band>
      ))}
      <ContactCta />
    </Page>
  );
}
