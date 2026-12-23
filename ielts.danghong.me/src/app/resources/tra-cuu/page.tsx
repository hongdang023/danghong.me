import type { Metadata } from "next";
import Link from "next/link";
import Fold from "@/components/Fold";
import SchoolLookup from "@/components/SchoolLookup";
import { PageHead, Wrap } from "@/components/Ui";
import { getSchools } from "@/lib/schools";

export const metadata: Metadata = {
  title: "Điểm cần đạt: chuẩn đầu ra theo trường",
  description: "Cách tìm quy chế chuẩn đầu ra ngoại ngữ (Bậc 3 hoặc IELTS) của trường đại học, những dòng cần đọc, và mẫu câu hỏi gửi phòng đào tạo.",
};

const STEPS: [string, string][] = [
  ["Tìm đúng văn bản", "Vào trang của phòng đào tạo, tìm \"chuẩn đầu ra ngoại ngữ\". Lấy quyết định có số và ngày ký, không lấy bài tổng hợp."],
  ["Đúng khoá, đúng hệ", "Cùng một trường, mỗi khoá và mỗi chương trình có thể áp mức khác nhau."],
  ["Chứng chỉ nào được nhận", "Xem danh sách chứng chỉ, mức điểm từng loại, và có yêu cầu điểm từng kỹ năng không."],
  ["Hạn nộp và hiệu lực", "Phiếu phải còn hạn vào ngày nộp hay ngày xét tốt nghiệp? Hai ngày này có thể cách nhau nhiều tháng."],
];

export default async function Lookup() {
  const schools = await getSchools();
  return (
    <>
      <PageHead title="Trường của bạn yêu cầu gì?" lead="Bậc 3 tương đương B1, nhưng bằng bao nhiêu IELTS thì mỗi trường tự quy định." />
      <Wrap className="pb-16">
        <SchoolLookup schools={schools} />
        <h2 className="mt-10 text-2xl">Tự tìm trong bốn bước</h2>
        <ol className="mt-5 grid gap-4 md:grid-cols-2">
          {STEPS.map(([t, s], i) => (
            <li key={t} className="card-box flex gap-5 p-6">
              <span aria-hidden="true" className="text-4xl font-extrabold leading-none text-accent">{i + 1}</span>
              <div><h3 className="text-xl">{t}</h3><p className="mt-1.5 text-muted">{s}</p></div>
            </li>
          ))}
        </ol>
        <Fold summary="Mẫu câu hỏi gửi phòng đào tạo" className="card-box mt-4">
          <p>Em là sinh viên khoá [..], chương trình [..]. Em muốn hỏi chuẩn đầu ra ngoại ngữ áp dụng cho khoá em theo quyết định nào, trường nhận những chứng chỉ gì với mức điểm bao nhiêu, và chứng chỉ cần còn hiệu lực đến ngày nào ạ?</p>
        </Fold>
        <p className="mt-6">Đã biết mức cần đạt? <Link href="/resources/tinh-diem/" className="font-bold text-accent underline">Tính khoảng cách tới mục tiêu</Link></p>
      </Wrap>
    </>
  );
}
