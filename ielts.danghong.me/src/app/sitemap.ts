import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const PATHS = [
  "/", "/about/", "/about/journey/", "/about/beliefs/", "/about/education/", "/about/hobbies/",
  "/teaching-method/", "/teaching-method/philosophy/", "/teaching-method/cycle/", "/teaching-method/descriptors/", "/teaching-method/stories/",
  "/teaching-method/stories/speaking/", "/teaching-method/stories/reading/", "/teaching-method/stories/listening/", "/teaching-method/stories/writing/", "/teaching-method/sources/",
  "/resources/", "/resources/ky-thi/", "/resources/tinh-diem/", "/resources/dem-nguoc/",
  "/resources/tra-cuu/", "/resources/chon-noi-hoc/", "/students/", "/students/reflect/", "/newsletter/", "/hoi-dap/", "/quyen-rieng-tu/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({ url: `${SITE_URL}${p}` }));
}
