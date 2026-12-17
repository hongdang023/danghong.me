import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const body = Be_Vietnam_Pro({ variable: "--font-body", subsets: ["latin", "vietnamese"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://aiteen.danghong.me"),
  title: { default: "Hồng · Mentor AI Teen tại Sư Tử Con", template: "%s | AI Teen cùng Hồng" },
  description: "Hồng Đặng, mentor lớp AI Teen (học sinh cấp 2–3) tại Sư Tử Con: học AI qua dự án, làm ra sản phẩm thật.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${body.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans antialiased">
        <main className="flex-1">{children}</main>
        <footer className="border-t border-line bg-secondary text-sm text-muted">
          <div className="mx-auto flex max-w-5xl flex-wrap gap-x-6 gap-y-2 px-5 py-7">
            <a href="https://danghong.me">danghong.me</a>
            <a href="https://nguvan.danghong.me">Ngữ Văn</a>
            <a href="https://ielts.danghong.me">IELTS</a>
            <a href="https://sutucon.com" target="_blank" rel="noopener noreferrer">Sư Tử Con</a>
            <span className="sm:ml-auto">AI Teen cùng Hồng</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
