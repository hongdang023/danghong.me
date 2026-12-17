"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Menu, 
  X, 
  ChevronDown, 
  Globe, 
  Bot, 
  Newspaper, 
  Users, 
  GraduationCap, 
  Compass, 
  Trophy,
  Video,
  Image as ImageIcon,
  Sparkles,
  ArrowRight,
  ExternalLink
} from "lucide-react";

interface SubItem {
  title: string;
  desc?: string;
  href: string;
  icon?: React.ReactNode;
  isExternal?: boolean;
}

interface MegaCategory {
  id: string;
  label: string;
  href: string;
  sections: {
    title: string;
    items: SubItem[];
  }[];
  featured?: {
    title: string;
    desc: string;
    href: string;
    tag?: string;
    isExternal?: boolean;
  };
}

const MEGA_MENU_DATA: MegaCategory[] = [
  {
    id: "aiteen",
    label: "AI Teen",
    href: "/",
    sections: [
      {
        title: "Lớp học & Phương pháp",
        items: [
          { title: "Lớp AI Teen", desc: "Học AI qua dự án, có mentor đồng hành", href: "/lop-hoc", icon: <GraduationCap size={16} /> },
          { title: "Ảnh lớp học", desc: "Album Lớp AI Teen 2026", href: "/anh-lop", icon: <ImageIcon size={16} /> }
        ]
      },
      {
        title: "Bằng chứng",
        items: [
          { title: "Sản phẩm học sinh", desc: "My Personal Website Challenge", href: "/san-pham", icon: <Trophy size={16} /> },
          { title: "Video", desc: "Học sinh, phụ huynh và mentor kể", href: "/video", icon: <Video size={16} /> }
        ]
      }
    ],
    featured: {
      title: "My Personal Website Challenge",
      desc: "Vinh danh Top 3 và nhận xét chi tiết của mentor.",
      href: "https://challenge.sutucon.com",
      tag: "Challenge",
      isExternal: true
    }
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    sections: [
      {
        title: "Bản sắc & Triết lý",
        items: [
          { title: "My Journey", desc: "Tuyên ngôn bản sắc & Hành trình giáo dục", href: "/about#journey", icon: <Compass size={16} /> },
          { title: "Core Beliefs", desc: "5 Niềm tin cốt lõi trong xây dựng hệ thống", href: "/about#beliefs", icon: <Sparkles size={16} /> }
        ]
      },
      {
        title: "Học tập & Báo chí",
        items: [
          { title: "Education", desc: "Quá trình học tập & thành tích chuyên môn", href: "/about#education", icon: <GraduationCap size={16} /> },
          { title: "Media", desc: "Báo chí & bài đăng nhắc đến Hồng", href: "/about#media", icon: <Newspaper size={16} /> }
        ]
      }
    ]
  },
  {
    id: "masters",
    label: "Masters",
    href: "/masters",
    sections: [
      {
        title: "Tổ chức ảnh hưởng",
        items: [
          { title: "Organizations", desc: "IB, Harvard PZ, Building21, Coursera, Brilliant", href: "/masters#organizations", icon: <GraduationCap size={16} /> }
        ]
      },
      {
        title: "Người dẫn đường",
        items: [
          { title: "Life Mentors", desc: "Mẹ Phạm Thị Tuyết Lê, Anh Đắc, Anh Quang & Bạn bè", href: "/masters#life-mentors", icon: <Users size={16} /> }
        ]
      }
    ],
    featured: {
      title: "International Baccalaureate (IB)",
      desc: "Triết lý giáo dục khai phóng & Hồ sơ 10 phẩm chất người học.",
      href: "/masters/ib",
      tag: "Featured Master"
    }
  },
  {
    id: "products",
    label: "Products",
    href: "/products-hub",
    sections: [
      {
        title: "Sản phẩm AI của Hồng",
        items: [
          { title: "Education", desc: "Sản phẩm giáo dục, gồm chuỗi game Ngữ văn", href: "/products-hub?cat=education", icon: <Globe size={16} /> },
          { title: "AI Assistants", desc: "Gemini Gems & Trợ lý AI cá nhân hóa", href: "/products-hub?cat=gems", icon: <Bot size={16} /> }
        ]
      }
    ],
    featured: {
      title: "Sư Tử Con - Quiz Challenge",
      desc: "Nền tảng thử thách học AI cho teen.",
      href: "https://sutucon.pages.dev/",
      tag: "Live App",
      isExternal: true
    }
  }
];

export default function Navbar() {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeCategory = MEGA_MENU_DATA.find((item) => item.id === activeTab);

  return (
    <header 
      className="sticky top-0 z-50 bg-background border-b-thin border-border-custom"
      onMouseLeave={() => setActiveTab(null)}
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link 
          href="/" 
          className="text-xl font-black tracking-tighter hover:text-accent transition-colors"
          onClick={() => setActiveTab(null)}
        >
          HỒNG · AI TEEN
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {MEGA_MENU_DATA.map((cat) => {
            const isHovered = activeTab === cat.id;
            return (
              <div 
                key={cat.id} 
                className="relative py-6"
                onMouseEnter={() => setActiveTab(cat.id)}
              >
                <Link
                  href={cat.href}
                  className={`px-4 py-2 rounded-full text-[13px] font-bold tracking-tight uppercase transition-all duration-200 flex items-center gap-1 ${
                    isHovered 
                      ? "text-accent bg-accent/10" 
                      : "text-foreground/75 hover:text-foreground hover:bg-secondary/60"
                  }`}
                >
                  <span>{cat.label}</span>
                  <ChevronDown 
                    size={13} 
                    className={`transition-transform duration-200 ${isHovered ? "rotate-180 text-accent" : "opacity-40"}`} 
                  />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Right CTA */}
        <div className="flex items-center space-x-3">
          <a
            href="https://sutuconschool.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center space-x-2 text-[13px] font-bold tracking-tight uppercase border-thin border-border-custom px-5 py-2.5 rounded-full hover:scale-105 hover:bg-secondary/40 transition-all shadow-sm text-foreground/80 hover:text-foreground"
          >
            <span>Newsletter</span>
          </a>

          <a
            href="https://zalo.me/0985679417"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center space-x-2 text-[13px] font-bold tracking-tight uppercase bg-accent text-white px-5 py-2.5 rounded-full hover:scale-105 hover:bg-accent/90 transition-all shadow-sm"
          >
            <span>Học thử (Zalo)</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-foreground/80 hover:bg-secondary"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Apple-style 2-Column Mega Dropdown Panel */}
      {activeCategory && (
        <div 
          className="hidden md:block absolute top-full left-0 w-full bg-card border-b-thin border-border-custom shadow-2xl transition-all duration-300 animate-in fade-in slide-in-from-top-2"
          onMouseEnter={() => setActiveTab(activeCategory.id)}
          onMouseLeave={() => setActiveTab(null)}
        >
          <div className="max-w-5xl mx-auto px-8 py-6 grid grid-cols-12 gap-8 items-center">
            {/* Column 1: NavItems List (Only Titles & Icons, No Subtitles) */}
            <div className="col-span-7 border-r-thin border-border-custom/50 pr-8">
              <div className="space-y-1">
                {activeCategory.sections.flatMap((s) => s.items).map((item, itemIdx) => (
                  <div key={itemIdx}>
                    {item.isExternal ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-secondary/60 transition-colors"
                        onClick={() => setActiveTab(null)}
                      >
                        {item.icon && (
                          <div className="text-foreground/60 group-hover:text-accent transition-colors">
                            {item.icon}
                          </div>
                        )}
                        <span className="text-sm font-bold text-foreground group-hover:text-accent transition-colors flex items-center gap-1.5">
                          {item.title}
                          <ExternalLink size={12} className="opacity-40" />
                        </span>
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="group flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-secondary/60 transition-colors"
                        onClick={() => setActiveTab(null)}
                      >
                        {item.icon && (
                          <div className="text-foreground/60 group-hover:text-accent transition-colors">
                            {item.icon}
                          </div>
                        )}
                        <span className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                          {item.title}
                        </span>
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Right Featured Column */}
            {activeCategory.featured && (
              <div className="col-span-5 flex flex-col justify-between pl-2">
                <div>
                  {activeCategory.featured.tag && (
                    <span className="inline-block text-[10px] font-black uppercase tracking-wider bg-accent/10 text-accent px-2.5 py-1 rounded-full mb-3">
                      {activeCategory.featured.tag}
                    </span>
                  )}
                  <h4 className="text-base font-extrabold text-foreground mb-2">
                    {activeCategory.featured.title}
                  </h4>
                  <p className="text-xs text-foreground/70 leading-relaxed mb-4">
                    {activeCategory.featured.desc}
                  </p>
                </div>

                <Link
                  href={activeCategory.featured.href}
                  className="inline-flex items-center gap-2 text-xs font-bold text-accent hover:gap-3 transition-all"
                  onClick={() => setActiveTab(null)}
                >
                  <span>Khám phá ngay</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-b-thin border-border-custom px-6 py-6 space-y-6 max-h-[85vh] overflow-y-auto">
          {MEGA_MENU_DATA.map((cat) => (
            <div key={cat.id} className="space-y-3 pb-4 border-b-thin border-border-custom/40 last:border-0">
              <Link
                href={cat.href}
                className="text-base font-black uppercase tracking-tight text-accent flex items-center justify-between"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>{cat.label}</span>
                <ArrowRight size={16} />
              </Link>
              <div className="pl-2 space-y-2">
                {cat.sections.flatMap((s) => s.items).map((sub, i) => (
                  <Link
                    key={i}
                    href={sub.href}
                    className="block text-sm font-semibold text-foreground/80 hover:text-accent py-1"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {sub.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          
          <div className="pt-2">
            <a
              href="https://zalo.me/0985679417"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 text-sm font-bold tracking-tight uppercase bg-accent text-white py-3 rounded-full shadow-sm"
            >
              <span>Học thử (Zalo)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

