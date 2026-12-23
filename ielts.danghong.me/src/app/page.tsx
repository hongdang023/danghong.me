import Link from "next/link";
import ContactCta from "@/components/ContactCta";
import Icon from "@/components/Icon";
import Landing from "@/components/Landing";
import { Band, Wrap } from "@/components/Ui";
import type { IconName } from "@/lib/site";

const TOOLS: [IconName, string, string][] = [
  ["trend", "Tính điểm", "/resources/tinh-diem/"],
  ["clock", "Đếm ngược", "/resources/dem-nguoc/"],
  ["list", "Kỳ thi IELTS", "/resources/ky-thi/"],
  ["checkbox", "Chọn nơi học", "/resources/chon-noi-hoc/"],
];

export default function Home() {
  return (
    <>
      <Landing />

      <Band>
        <div className="flex flex-wrap items-center justify-between gap-x-16 gap-y-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-head text-7xl font-extrabold text-band-deep leading-tight">7.5</span>
            <span className="text-[17px]">IELTS Academic, thi 20/11/2021<br /><span className="text-muted">L 7.5 · R 8.5 · W 7.0 · S 6.0. Cô thi lại ngày 25/01/2027.</span></span>
          </div>
          <Link href="/about/#education" className="font-bold text-accent underline">Xem hồ sơ của cô</Link>
        </div>
      </Band>

      <section className="py-14">
        <Wrap>
          <h2 className="text-2xl">Công cụ dùng được ngay</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {TOOLS.map(([icon, t, href]) => (
              <Link key={t} href={href} className="card-box flex items-center gap-3 p-4 font-bold transition hover:border-accent sm:p-5">
                <Icon name={icon} size={24} />{t}
              </Link>
            ))}
          </div>
        </Wrap>
      </section>

      <ContactCta />
    </>
  );
}
