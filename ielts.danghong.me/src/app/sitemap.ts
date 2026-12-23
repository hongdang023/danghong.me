import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const PATHS = [
  "/", "/about/", "/teaching-method/", "/resources/", "/resources/ky-thi/", "/resources/tinh-diem/", "/resources/dem-nguoc/",
  "/resources/tra-cuu/", "/resources/chon-noi-hoc/", "/students/", "/newsletter/", "/hoi-dap/", "/quyen-rieng-tu/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({ url: `${SITE_URL}${p}` }));
}
