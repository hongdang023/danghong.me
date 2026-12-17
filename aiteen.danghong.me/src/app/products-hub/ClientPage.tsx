"use client";
import PageNavigation from "@/components/PageNavigation";

import React, { useState } from "react";
import { OutcomeCard } from "@/components/OutcomeCard";
import { ProductDetail } from "@/components/ProductDetail";
import * as motion from "framer-motion/client";
import type { Product } from "@/lib/content";

type HubItem = Omit<Product, "slug" | "jtbd"> & { id: string; jtbd?: Product["jtbd"] };

const FILTERS = [
  { id: "all", label: "Tất cả" },
  { id: "education", label: "Education" },
  { id: "operations", label: "Operations" },
  { id: "ai-assistants", label: "AI Assistants" },
  { id: "life", label: "Life" },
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

      if (targetFilter && ["all", "ai-assistants", "life", "education", "gems", "operations", "tools"].includes(targetFilter)) {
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

  const filteredItems = activeFilter === "all" 
    ? initialItems 
    : activeFilter === "operations" || activeFilter === "tools"
    ? initialItems.filter(item => item.category === "tools" || item.category === "operations")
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
          
          {filteredItems.length === 0 && (
            <div className="text-center py-20 opacity-40">
              Không tìm thấy sản phẩm nào trong danh mục này.
            </div>
          )}
        </section>
        <PageNavigation prev={{ title: "Masters", href: "/masters" }} next={{ title: "Lớp AI Teen", href: "/lop-hoc" }} />
</div>

      <ProductDetail
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={selectedProduct ? { ...selectedProduct, slug: selectedProduct.id } : null}
      />
    </main>
  );
}
