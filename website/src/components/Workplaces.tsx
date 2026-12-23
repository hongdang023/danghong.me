"use client";

import { useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

const VISIBLE = 4;

const WORKPLACES = [
  {
    title: "Nemo12",
    role: "IELTS/English Mentor",
    desc: "Học tiếng Anh theo lộ trình CEFR của Cambridge (Movers, Flyers...), kèm luyện IELTS cho học sinh cấp 3 và sinh viên cần chứng chỉ để xét tuyển đại học hoặc xét chuẩn đầu ra",
    link: "https://nemo12.com/",
    image: "https://media.danghong.me/website/images/nemo12.png"
  },
  {
    title: "NGUVAN12",
    role: "Cô Hồng dạy Văn",
    desc: "Thú vị hoá môn Ngữ văn: không cần có năng khiếu vẫn học tốt Văn, từng tác phẩm được học kỹ qua nghe, đọc và chơi",
    link: "https://nguvan12.com/",
    image: "/images/nguvan12.webp"
  },
  {
    title: "Sư Tử Con School",
    role: "Mentor lớp AI Teen",
    desc: "Học cách dùng AI vào việc học và tự tay tạo ra website của riêng mình",
    link: "https://sutucon.com/",
    image: "https://media.danghong.me/website/images/sutucon_school_v2.png"
  },
  {
    title: "The1ight",
    role: "Quản lý vận hành lớp học",
    desc: "Hệ sinh thái khoá học về Vibe Coding và Làm chủ sự nghiệp",
    link: "https://the1ight.com/",
    image: "https://media.danghong.me/website/images/the1ight.png"
  },
  {
    title: "Inside6",
    role: "Community Facilitator",
    desc: "Cộng đồng học cách hiểu mình và đối mặt với cảm xúc và xung đột (với bố mẹ, bạn bè, người yêu,...)",
    link: "https://www.inside6.com/",
    image: "https://media.danghong.me/website/images/inside6.png"
  },
  {
    title: "Next Step",
    role: "Community Facilitator",
    desc: "Cộng đồng dành cho những người trẻ đã ra trường có 1–3 năm kinh nghiệm muốn tìm việc và nhảy việc",
    link: "https://nextstep27.com/",
    image: "https://media.danghong.me/website/images/nextstep.png"
  },
  {
    title: "Conan School",
    role: "Mentor AI Master",
    desc: "Cộng đồng dành cho những người bắt đầu hành trình xây dựng doanh nghiệp trong kỷ nguyên AI",
    link: "https://www.conan.school/",
    image: "https://media.danghong.me/website/images/conan_school_v2.png"
  }
];

export default function Workplaces() {
  const [open, setOpen] = useState(false);
  const firstHidden = useRef<HTMLAnchorElement>(null);

  const toggle = () => {
    setOpen(!open);
    // Đưa người dùng bàn phím tới thẻ vừa hiện ra.
    if (!open) requestAnimationFrame(() => firstHidden.current?.focus({ preventScroll: true }));
  };

  return (
    <>
      <div id="workplaces" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {WORKPLACES.map((w, i) => (
          <a
            key={w.title}
            ref={i === VISIBLE ? firstHidden : undefined}
            href={w.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex-col bg-card border-thin border-border-custom rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/5 hover:border-accent/30 ${
              i < VISIBLE || open ? "flex" : "hidden"
            }`}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b-thin border-border-custom">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={w.image} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                <span className="text-sm font-bold text-white flex items-center gap-1.5">
                  Ghé thăm website <ArrowRight size={14} />
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-extrabold tracking-tight mb-2 group-hover:text-accent transition-colors duration-300">{w.title}</h3>
              <span className="text-xs font-bold text-accent bg-accent/5 border border-accent/15 px-3 py-1 rounded-full w-fit mb-4">{w.role}</span>
              <p className="text-[15px] text-foreground/75 leading-relaxed font-medium">{w.desc}</p>
            </div>
          </a>
        ))}
      </div>
      <div className="flex justify-center mt-10">
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls="workplaces"
          className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-border-custom bg-card text-sm font-bold hover:border-accent hover:text-accent transition-colors cursor-pointer"
        >
          {open ? "Thu gọn" : `Xem thêm ${WORKPLACES.length - VISIBLE} nơi khác`}
          <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
    </>
  );
}
