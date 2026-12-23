import Link from "next/link";
import ContactCta from "@/components/ContactCta";
import Landing from "@/components/Landing";
import LinkCards from "@/components/LinkCards";
import { Section } from "@/components/Ui";
import { photos } from "@/lib/gallery";
import { MEDIA, MENUS } from "@/lib/site";

const items = (key: string) => MENUS.find((m) => m.key === key)!.items;

export default function Home() {
  return (
    <>
      <Landing />

      <Section sea>
        <div className="grid items-center gap-10 md:grid-cols-[320px_1fr] md:gap-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${MEDIA}/photos/avatar.png`} alt="Cô Hồng Đặng" loading="lazy" className="frame aspect-square w-full max-w-[320px] justify-self-center object-cover object-[50%_18%]" />
          <div>
            <h2 className="text-3xl sm:text-4xl">Người sẽ ngồi cạnh bạn</h2>
            <p className="mt-5 text-lg leading-relaxed">Cô luôn bắt đầu bằng câu hỏi: <strong>việc này có thực sự giúp một người phát triển hơn và tiến gần hơn tới mục tiêu của họ không?</strong></p>
            <p className="mt-4 text-lg leading-relaxed text-muted">Cô thi IELTS Academic được 7.5, trong đó Speaking 6.0 là kỹ năng thấp nhất. Cô để điểm thật ở đây, và thi lại ngày 25/01/2027.</p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-bold text-accent">
              <Link href="/about/journey/">Hành trình của cô →</Link>
              <Link href="/about/education/">Xem phiếu điểm →</Link>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Cô dạy thế nào" lead="Chậm mà chắc: sửa nền trước, luyện dạng bài sau, và để bạn tự học được khi không còn cô bên cạnh.">
        <LinkCards items={items("teaching")} />
      </Section>

      {photos.length > 0 && (
        <Section title="Trong lớp của cô" lead="Nhóm nhỏ, bạn nào cũng được nói.">
          <div className="grid gap-6 sm:grid-cols-3">
            {photos.slice(1).map((p) => (
              <figure key={p.file}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} loading="lazy" className="frame aspect-[4/3] w-full object-cover" />
                <figcaption className="mt-3 text-lg text-muted">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
          <Link href="/students/" className="mt-6 inline-block font-bold text-accent">Xem lớp học và video →</Link>
        </Section>
      )}

      <Section sea title="Dùng thử ngay" lead="Công cụ miễn phí, không cần đăng ký, không lưu thông tin của bạn.">
        <LinkCards items={items("resources").filter((x) => !x.href.includes("tra-cuu") && !x.href.includes("ky-thi"))} />
      </Section>

      <ContactCta />
    </>
  );
}
