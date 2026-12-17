"use client";
import PageNavigation from "@/components/PageNavigation";

import React, { useState } from "react";
import { OutcomeCard } from "@/components/OutcomeCard";
import { ProductDetail } from "@/components/ProductDetail";
import * as motion from "framer-motion/client";
import type { Product } from "@/lib/content";
import { GDD_URL, STORY_GAMES, STORY_LEVELS } from "@/lib/story-games";

type HubItem = Omit<Product, "slug"> & { id: string };

const FILTERS = [
  { id: "all", label: "Tất cả" },
  { id: "ai-websites", label: "AI Websites" },
  { id: "ai-assistants", label: "AI Assistants (Gems)" },
  { id: "education", label: "Education" },
  { id: "life", label: "Life" },
  { id: "games", label: "Games Ngữ văn" },
];

export default function ProductsHubClient({ initialItems }: { initialItems: HubItem[] }) {
  const [selectedProduct, setSelectedProduct] = useState<HubItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const lastUrlRef = React.useRef("");

  React.useEffect(() => {
    const handleUrlCheck = () => {
      const currentUrl = window.location.href;
      if (currentUrl === lastUrlRef.current) return;
      lastUrlRef.current = currentUrl;

      const urlParams = new URLSearchParams(window.location.search);
      const catParam = urlParams.get("cat");
      const hashSegments = window.location.hash.split("#").filter(Boolean);
      const hash = hashSegments.length > 0 ? hashSegments[hashSegments.length - 1] : "";
      const targetFilter = catParam || hash;

      if (targetFilter && ["all", "ai-websites", "ai-assistants", "life", "education", "gems", "games"].includes(targetFilter)) {
        setActiveFilter(targetFilter);
      }
    };

    handleUrlCheck();
    window.addEventListener("hashchange", handleUrlCheck);
    window.addEventListener("popstate", handleUrlCheck);

    const interval = setInterval(handleUrlCheck, 150);

    return () => {
      window.removeEventListener("hashchange", handleUrlCheck);
      window.removeEventListener("popstate", handleUrlCheck);
      clearInterval(interval);
    };
  }, []);

  const handleFilterClick = (filterId: string) => {
    setActiveFilter(filterId);
    const newUrl = filterId === "all" ? "/products-hub" : `/products-hub?cat=${filterId}`;
    lastUrlRef.current = window.location.origin + newUrl;
    window.history.pushState(null, "", newUrl);
  };

  const openProduct = (product: HubItem) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const filteredItems = activeFilter === "games"
    ? []
    : activeFilter === "all" 
    ? initialItems 
    : activeFilter === "ai-websites"
    ? initialItems.filter(item => item.category === "education" || item.category === "life" || item.category === "ai-websites")
    : activeFilter === "ai-assistants" || activeFilter === "gems"
    ? initialItems.filter(item => item.category === "gems" || item.category === "ai-assistants")
    : initialItems.filter(item => item.category === activeFilter);

  return (
    <main className="pb-8">
      {/* Header */}
      <section className="pt-10 md:pt-12 pb-6 md:pb-8 px-6 relative overflow-hidden text-center mb-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.1] mb-6">
              <span className="text-accent block uppercase">Think. Build. Test. Learn.</span>
              <span className="text-foreground text-xl md:text-2xl block mt-3 opacity-80">
                Hệ Sinh Thái Sản Phẩm Thực Chiến
              </span>
            </h1>
            <p className="text-lg md:text-xl font-medium opacity-40 max-w-2xl mx-auto leading-relaxed">
              Bộ công cụ giúp bạn băm nhỏ kiến thức chuyên môn và tự động hóa toàn bộ quy trình vận hành, để bạn thảnh thơi tập trung vào những giá trị cốt lõi.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        {/* Filter Bar */}
        <section className="mb-12">
          <div className="flex flex-wrap gap-3 items-center justify-center">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 mr-2">Phân loại:</span>
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                onClick={() => handleFilterClick(filter.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold border-thin transition-all cursor-pointer ${
                  activeFilter === filter.id 
                  ? "bg-accent text-white border-accent shadow-lg shadow-accent/20" 
                  : "bg-secondary border-border-custom opacity-60 hover:opacity-100"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </section>

        {/* Grid */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <OutcomeCard
                key={item.id}
                title={item.title}
                description={item.description}
                image={item.image}
                tags={item.tags}
                onClick={() => openProduct(item)}
              />
            ))}
          </div>
          
          {filteredItems.length === 0 && activeFilter !== "games" && (
            <div className="text-center py-20 opacity-40">
              Không tìm thấy sản phẩm nào trong danh mục này.
            </div>
          )}
        </section>
        {(activeFilter === "all" || activeFilter === "games") && (
          <section id="games" className="mt-20 scroll-mt-24">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Chuỗi game · {STORY_GAMES.length} game đã ra mắt</span>
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mt-2">Trùng sinh vào trang sách</h2>
              <p className="opacity-60 mt-3 leading-relaxed">
                Game Ngữ văn Hồng làm cho học sinh từ lớp 4 đến lớp 12: mỗi game đưa người chơi vào vai một nhân vật trong sách giáo khoa. Tài liệu thiết kế công khai tại{" "}
                <a href={GDD_URL} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">gdd.danghong.me</a>.
              </p>
            </div>
            {STORY_LEVELS.map((lv) => (
              <div key={lv} className="mb-10">
                <h3 className="text-lg font-extrabold mb-4">{lv}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {STORY_GAMES.filter((g) => g.level === lv).map((g) => (
                    <a key={g.slug} href={g.href} target="_blank" rel="noopener noreferrer" className="group block p-5 rounded-xl border-thin border-border-custom bg-background hover:border-accent transition-colors">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Lớp {g.grade}</span>
                      <h4 className="font-extrabold mt-1 group-hover:text-accent transition-colors">{g.title}</h4>
                      <p className="text-sm opacity-60 mt-1">{g.work}{g.genre ? ` · ${g.genre}` : ""}</p>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}
        <PageNavigation prev={{ title: "Masters", href: "/masters" }} next={{ title: "Hồng's List", href: "/list" }} />
</div>

      <ProductDetail
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={selectedProduct ? { ...selectedProduct, slug: selectedProduct.id } : null}
      />
    </main>
  );
}
