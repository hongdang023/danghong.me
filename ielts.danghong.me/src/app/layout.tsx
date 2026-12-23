import type { Metadata } from "next";
import Link from "next/link";
import { Baloo_2, Nunito, Patrick_Hand } from "next/font/google";
import "./globals.css";
import MegaNav from "@/components/MegaNav";
import Wave from "@/components/Wave";
import PageNav from "@/components/PageNav";
import PersonaBar from "@/components/PersonaBar";
import PersonaProvider from "@/components/PersonaProvider";
import { CONTACT_URL, MEDIA, NEWSLETTER_URL, PARENT_SITE, SITE_URL } from "@/lib/site";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin", "vietnamese"], weight: ["400", "600", "700", "800"] });
const baloo = Baloo_2({ variable: "--font-baloo", subsets: ["latin", "vietnamese"], weight: ["700", "800"] });
// Handwriting face with full Vietnamese; Caveat has no Vietnamese glyphs.
const hand = Patrick_Hand({ variable: "--font-patrick", subsets: ["latin", "vietnamese"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Hồng Đặng · IELTS", template: "%s | Hồng Đặng · IELTS" },
  description:
    "Hồng Đặng, IELTS Teacher tại Nemo12: cách học IELTS chậm mà chắc, và công cụ tra cứu chuẩn đầu ra ngoại ngữ theo trường cho phụ huynh, học sinh cấp 3 và sinh viên.",
  alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "vi_VN", siteName: "Hồng Đặng · IELTS", url: "./" },
  twitter: { card: "summary_large_image" },
};

const PERSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hồng Đặng",
  jobTitle: "IELTS Mentor, IELTS Teacher",
  worksFor: { "@type": "Organization", name: "Nemo12", url: "https://nemo12.com" },
  image: `${MEDIA}/photos/avatar.png`,
  url: `${SITE_URL}/about/`,
  sameAs: [PARENT_SITE, CONTACT_URL, NEWSLETTER_URL],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${nunito.variable} ${baloo.variable} ${hand.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans antialiased">
        <a href="#noi-dung" className="skip-link">Bỏ qua menu</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_LD) }} />
        <PersonaProvider>
          <MegaNav />
          <PersonaBar />
          <main id="noi-dung" className="flex-1">{children}</main>
          <PageNav />
        </PersonaProvider>
        <footer className="text-sm text-white">
          <Wave />
          <div className="bg-band-deep">
          <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 pb-8 pt-2 sm:px-6">
            <Link href="/hoi-dap/">Hỏi đáp</Link>
            <Link href="/quyen-rieng-tu/">Quyền riêng tư</Link>
          </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
