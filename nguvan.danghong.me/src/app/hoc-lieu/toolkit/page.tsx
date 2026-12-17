import type { Metadata } from "next";
import { Band, MediaCard, Page } from "@/components/Ui";
import { GAMES } from "@/lib/games";
import { GDD_URL, STORY_GAMES, STORY_LEVELS } from "@/lib/story-games";

export const metadata: Metadata = { title: "Toolkit", description: "Các trò nhỏ về đọc, từ, câu và tác phẩm. Chơi ngay trên trình duyệt, không điểm, không lưu gì." };

export default function Toolkit() {
  return (
    <Page eyebrow="Học liệu · Toolkit" title="Không điểm, không đáp án duy nhất." lead="Chơi để thấy chữ nghĩa thú vị thế nào. Các trò chạy ngay trên trình duyệt và không lưu gì.">
      <Band id="trung-sinh" tint="lilac" eyebrow={`Chuỗi game · ${STORY_GAMES.length} game`} title="Trùng sinh vào trang sách">
        <div className="mb-10 max-w-3xl">
          <p className="text-foreground/70">Mỗi game đưa em vào vai một nhân vật trong sách giáo khoa, từ lớp 4 đến lớp 12. Chơi xong là đã đi hết tác phẩm. Tài liệu thiết kế của từng game ở <a href={GDD_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">gdd.danghong.me</a>.</p>
        </div>
        {STORY_LEVELS.map((lv) => (
          <div key={lv} className="mb-12 last:mb-0">
            <h3 className="mb-6 font-display text-2xl font-normal">{lv}</h3>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {STORY_GAMES.filter((g) => g.level === lv).map((g) => (
                <MediaCard key={g.slug} href={g.href} image={`/games/${g.slug}.jpg`} tags={[`Lớp ${g.grade}`, g.work]} title={g.title} text={g.genre ? `Tác phẩm: ${g.work}. Thể loại: ${g.genre}.` : `Tác phẩm: ${g.work}.`} cta="Chơi ngay" external />
              ))}
            </div>
          </div>
        ))}
      </Band>
      <Band eyebrow="Trò nhỏ" title="Chữ, câu và cách đọc">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((g) => (
            <MediaCard key={g.slug} href={g.href} image={g.image} tags={g.tags} title={g.title} text={g.text} cta="Chơi ngay" external={g.external} />
          ))}
        </div>
      </Band>
    </Page>
  );
}
