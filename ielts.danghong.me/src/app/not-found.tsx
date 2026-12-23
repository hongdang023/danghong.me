import Link from "next/link";
import { Page } from "@/components/Ui";

export default function NotFound() {
  return (
    <Page title="Không có trang này." lead="Có thể đường dẫn đã đổi. Bạn thử một trong các trang dưới đây.">
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="btn btn-accent">Trang chủ</Link>
        <Link href="/resources/" className="btn btn-outline">Công cụ</Link>
        <Link href="/hoi-dap/" className="btn btn-outline">Hỏi đáp</Link>
      </div>
    </Page>
  );
}
