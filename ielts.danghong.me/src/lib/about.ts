// Achievements come from media (about.json), the single copy of Hồng's bio. Fetched once at build time.
// If media is unreachable the build still succeeds and the list is left out.

const URL_ = "https://media.danghong.me/api/about.json";

export async function getAchievements(): Promise<string[]> {
  try {
    const res = await fetch(URL_);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { education?: { items?: { achievements?: string[] }[] } };
    return data.education?.items?.flatMap((i) => i.achievements ?? []) ?? [];
  } catch (err) {
    console.warn(`[ielts] Không đọc được ${URL_}: ${String(err)}`);
    return [];
  }
}
