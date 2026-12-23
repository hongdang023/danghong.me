import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, Wrap } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Khánh Ly tự tổng kết bài am, is, are",
  description: "Phần tự tổng kết sau buổi học, giữ nguyên lời học viên.",
};

export default function Reflect() {
  return (
    <>
      <PageHead title="Khánh Ly tự tổng kết bài am, is, are" lead="Cuối buổi, học viên tự viết lại điều mình vừa hiểu. Cô giữ nguyên câu chữ của bạn." />
      <Wrap className="pb-16">
        <div className="card-box mx-auto flex max-w-3xl flex-col gap-4 p-8 font-hand text-[26px] leading-snug sm:p-12 sm:text-[30px]">
          <p>– I thì đi với Am; She, he, it đi với is; we, you, they đi với are</p>
          <p>– nếu là câu hỏi thì sẽ đảo động từ tobe lên trước chủ ngữ (ví dụ: Am I a university student?)</p>
          <p>– câu hỏi là Is thì câu trả lời cũng là is. câu hỏi are câu trả lời cũng dùng are</p>
        </div>
        <p className="mt-8 text-center"><Link href="/students/" className="font-bold text-accent">← Lời học viên</Link></p>
      </Wrap>
    </>
  );
}
