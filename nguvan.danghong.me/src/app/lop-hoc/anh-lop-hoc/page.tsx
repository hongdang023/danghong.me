import type { Metadata } from "next";
import { ClassPhotos, ClassVideo } from "@/components/ClassMedia";
import { Band, ContactCta, Page } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Ảnh lớp học",
  description: "Ảnh và video thật từ lớp Văn của cô Hồng: nhóm nhỏ, chơi để vào tác phẩm, rồi tự đọc và tự viết.",
};

export default function ClassGallery() {
  return (
    <Page eyebrow="Ảnh lớp học" title="Một góc lớp Văn của cô" lead="Ảnh và video thật từ các buổi học, để bố mẹ hình dung con sẽ ngồi học thế nào.">
      <Band id="anh" eyebrow="Trong lớp" title="Ngồi gần nhau, học cùng nhau" tint="sage"><ClassPhotos /></Band>
      <Band id="video" eyebrow="Trong một phút" title="Một buổi học diễn ra thế nào?" tint="sky"><ClassVideo /></Band>
      <ContactCta />
    </Page>
  );
}
