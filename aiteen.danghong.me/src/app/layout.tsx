import type { Metadata } from "next";
import { Be_Vietnam_Pro, VT323 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const body = Be_Vietnam_Pro({ variable: "--font-body", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"] });
const pixel = VT323({ variable: "--font-vt323", subsets: ["latin", "vietnamese"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL("https://aiteen.danghong.me"),
  title: { default: "Hồng · Mentor AI Teen", template: "%s | AI Teen cùng Hồng" },
  description: "Hồng Đặng, mentor AI Teen tại Sư Tử Con: học sinh cấp 1, 2, 3 học AI qua dự án và tự làm ra sản phẩm thật.",
  // Ảnh preview khi chia sẻ link: mặt mentor Hồng (public/og.jpg, 1200x630, cắt từ public/images/avatar.webp).
  openGraph: {
    type: "website",
    siteName: "AI Teen cùng Hồng",
    locale: "vi_VN",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Mentor Hồng Đặng" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${body.variable} ${pixel.variable} h-full selection:bg-accent/40`}>
      <body className="min-h-full flex flex-col font-sans antialiased text-foreground bg-background">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <footer className="py-12 px-6 border-t-thin border-border-custom">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-bold tracking-widest uppercase opacity-50">
            <div>Một phần của danghong.me · Mentor AI Teen tại Sư Tử Con</div>
            <div className="flex gap-8">
              <a href="https://danghong.me">danghong.me</a>
              <a href="https://sutucon.com" target="_blank" rel="noopener noreferrer">Sư Tử Con</a>
              <a href="https://www.youtube.com/@sutuconvn" target="_blank" rel="noopener noreferrer">YouTube</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
