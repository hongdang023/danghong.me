import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "vietnamese"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://aiteen.danghong.me"),
  title: { default: "Hồng · Mentor AI Teen", template: "%s | AI Teen cùng Hồng" },
  description: "Hồng Đặng, mentor AI Teen tại Sư Tử Con: học sinh cấp 1, 2, 3 học AI qua dự án và tự làm ra sản phẩm thật.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${inter.variable} ${jetbrainsMono.variable} h-full selection:bg-orange-100/30`}>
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
