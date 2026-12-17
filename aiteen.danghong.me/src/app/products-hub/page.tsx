import React from "react";
import ProductsHubClient from "./ClientPage";
import { getProducts } from "@/lib/content";
import { STORY_GAMES } from "@/lib/story-games";

// Ẩn khỏi Products Hub (Hồng yêu cầu 2026-12-17).
const HIDDEN = new Set(["substack"]);

export default async function ProductsHub() {
  const PRODUCTS = await getProducts();
  // Map static products to the format expected by the client page (slug -> id)
  const mappedItems = PRODUCTS.filter(p => !HIDDEN.has(p.slug)).map(p => ({
    id: p.slug,
    category: p.category,
    title: p.title,
    description: p.description,
    longDescription: p.longDescription || "",
    jtbd: {
      functional: p.jtbd.functional,
      emotional: p.jtbd.emotional,
      social: p.jtbd.social
    },
    dreamState: p.dreamState,
    humanStory: p.humanStory,
    image: p.image,
    link: p.link,
    outcome: p.outcome,
    tags: p.tags,
    testCode: p.testCode
  }));

  // Sản phẩm mới lên đầu: chuỗi game Ngữ văn (gdd.danghong.me) đứng trước sản phẩm cũ từ D1. Hiện như card Education, ảnh chụp thật ở public/games/.
  const gameItems = STORY_GAMES.map(g => ({
    id: `game-${g.slug}`,
    category: "education",
    title: g.title,
    description: `Game Ngữ văn lớp ${g.grade}: trùng sinh vào tác phẩm "${g.work}".`,
    longDescription: `Một game trong chuỗi "Trùng sinh vào trang sách" Hồng làm cho học sinh ${g.level}. Người chơi nhập vai nhân vật của "${g.work}" (Ngữ văn lớp ${g.grade}) và đi hết tác phẩm.${g.genre ? ` Thể loại: ${g.genre}.` : ""} Tài liệu thiết kế: gdd.danghong.me.`,
    dreamState: "",
    humanStory: "",
    image: `/games/${g.slug}.jpg`,
    link: g.href,
    outcome: "",
    tags: [`Lớp ${g.grade}`, "Game"],
  }));

  return <ProductsHubClient initialItems={[...gameItems, ...mappedItems]} />;
}

