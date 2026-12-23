// Four class stories, one per skill. Retold, with the learner anonymised. [n] points to /teaching-method/sources/.
import Link from "next/link";
import type { ReactNode } from "react";
import { Ref } from "@/components/Ui";

function Cert({ k }: { k: "src" | "exp" }) {
  const m = { src: ["Có nguồn gốc", "bg-secondary text-tag-ink"], exp: ["Theo kinh nghiệm của cô", "bg-highlight text-foreground"] }[k];
  return <span className={`inline-flex min-h-[26px] items-center rounded-lg px-2.5 text-xs font-bold ${m[1]}`}>{m[0]}</span>;
}

export interface Story { slug: string; tag: string; title: string; sum: string; story: ReactNode; why: ReactNode; how: ReactNode; sources: ReactNode }

export const STORIES: Story[] = [
  {
    slug: "speaking", tag: "Speaking", title: "\"Em chưa từng đọc Band Descriptors.\"",
    sum: "Em đoán giám khảo chấm từ vựng và phát âm. Cột đầu tiên trong bảng lại là nói liền mạch.",
    story: <><p>Cô hỏi một em lớp 12: &quot;Em biết đề Speaking chấm gì không?&quot; Em đoán từ vựng và phát âm.</p><p>Cô mở bảng tiêu chí. Cột đầu tiên là Fluency and coherence.</p><p>Mỗi lần bị hỏi, em mất 15 đến 30 giây nghĩ, và bí từ là khựng lại. Buổi học riêng của em mỗi tuần toàn Part 1; Part 2 và 3 chưa luyện.</p></>,
    why: <><p>Bảng chính thức có bốn cột: Fluency and coherence, Lexical resource, Grammatical range and accuracy, Pronunciation.<Ref n={6} /></p><p>Ở band 5, mô tả nhắc đến việc dựa vào lặp lại, tự sửa hoặc nói chậm để giữ mạch. Ở band 6, mạch có thể đứt vì ngập ngừng.<Ref n={6} /></p><p>Đó đúng là chỗ em khựng lại.</p><div><Cert k="src" /></div></>,
    how: <><p>Cho em đọc tiêu chí trước, để em biết đích của buổi học (bước Make Meaning).<Ref n={1} /></p><p>Rồi luyện phản xạ nói liền mạch ở cả ba phần, không chỉ Part 1. Khi em bí từ, tập nói tiếp bằng từ đã có và diễn đạt lại, trước khi mở rộng vốn từ. Band 6 của Lexical resource cũng nhắc đến khả năng paraphrase.<Ref n={6} /></p><div><Cert k="exp" /></div></>,
    sources: <><Ref n={6} /> IELTS, <em>Speaking Band Descriptors (public version)</em>. <Ref n={1} /> reDesign (2016).</>,
  },
  {
    slug: "reading", tag: "Reading", title: "\"Chữa xong em vẫn chưa hiểu.\"",
    sum: "Làm đề càng khó càng tốt, nhưng chữa xong em vẫn không biết vì sao mình sai.",
    story: <><p>Thầy giao cho em một đề và bảo: cứ làm đề càng khó càng tốt, đi thi cho đỡ bỡ ngỡ.</p><p>Có lúc đọc và chữa xong, em vẫn không hiểu vì sao mình sai.</p></>,
    why: <><p>Đáp án đúng cho em biết kết quả, nhưng không cho em thấy cách nghĩ dẫn tới đáp án đó.</p><p>Khi người giỏi không nói ra cách mình đọc, người học khó bắt chước. Đây là ý của hướng &quot;làm cho tư duy nhìn thấy được&quot; (cognitive apprenticeship), một nguồn cảm hứng reDesign liệt kê cho Learning Cycle.<Ref n={1} /></p><div><Cert k="src" /></div></>,
    how: <><p>Khi chữa, cô nhờ em nói thành lời vì sao chọn đáp án đó, rồi so với cách cô đọc: tìm ý chính trước, chi tiết sau.</p><p>Đề khó đến sau, khi nền đọc hiểu đã vững (kỹ năng trước, dạng bài sau).<Ref n={2} /><Ref n={5} /></p><div><Cert k="exp" /></div></>,
    sources: <><Ref n={1} /> reDesign (2016), mục Sources of inspiration (Collins, Brown &amp; Holum, 1991). <Ref n={2} /><Ref n={5} /> Building 21.</>,
  },
  {
    slug: "listening", tag: "Listening", title: "\"Sai 10 đến 15 câu thì được band mấy ạ?\"",
    sum: "Em biết mình sai bao nhiêu câu, nhưng không biết mình đang ở band nào.",
    story: <><p>Em in đề ra làm, thầy đọc đáp án để em tự chữa. Em sai khoảng 10 đến 15 câu.</p><p>Cô hỏi: sai 10 đến 15 trên 40 câu thì tương đương band nào? Em không biết. Em chỉ thấy thầy ghi mức CEFR.</p></>,
    why: <><p>Bài Listening có 4 phần, 40 câu, 30 phút.<Ref n={8} /></p><p>Muốn biết mình cách mục tiêu bao xa, người học cần một thước đo quy ra band. Theo ielts.org, trung bình 23 câu đúng ứng với band 6 và 30 câu ứng với band 7; mỗi đề lệch một chút.<Ref n={9} /> Sai 10 đến 15 câu là đúng 25 đến 30 câu, tức khoảng từ trên band 6 đến band 7.</p><div><Cert k="src" /></div></>,
    how: <><p>Đầu buổi, cô cho em biết tiêu chí thành công của buổi học.<Ref n={1} /></p><p>Cuối buổi, em ghi lại loại lỗi mình sai nhiều nhất và đối chiếu số câu đúng với <Link href="/resources/tinh-diem/" className="font-bold text-accent underline">bảng của ielts.org</Link>.</p><div><Cert k="exp" /></div></>,
    sources: <><Ref n={8} /> IELTS Canada, <em>Test Format</em>. <Ref n={9} /> IELTS, <em>IELTS scoring in detail</em>. <Ref n={1} /> reDesign (2016).</>,
  },
  {
    slug: "writing", tag: "Writing", title: "\"Em chỉ luyện một dạng biểu đồ.\"",
    sum: "Tuần nào cũng viết biểu đồ, còn process và maps thì chưa đụng tới.",
    story: <><p>Mỗi tuần thầy ra một đề Writing cho em viết, rồi thầy viết lại một bản mới.</p><p>Cô đọc thử và hỏi: sao học mãi dạng biểu đồ, còn process và maps thì sao? Em cũng không rõ.</p></>,
    why: <><p>Task 1 chấm theo bốn tiêu chí: Task Achievement, Coherence &amp; Cohesion, Lexical Resource, Grammatical Range &amp; Accuracy.<Ref n={7} /></p><p>Với Academic, mô tả band 6 nhắc đến việc chọn và làm nổi bật các đặc điểm chính (key features) và cố gắng đưa ra một overview. Kỹ năng đó dùng được cho nhiều dạng dữ liệu, nên chỉ quen một dạng là thiếu chuẩn bị.<Ref n={7} /></p><div><Cert k="src" /></div></>,
    how: <><p>Cô chữa theo bốn tiêu chí, rồi để chính em viết lại bản mới: nhận phản hồi, chỉnh sửa, thử lại (bước Create).<Ref n={1} /></p><p>Khi nền câu và mạch bài vững, cô luyện đủ các dạng dữ liệu Task 1 có thể gặp, kể cả process và maps.</p><div><Cert k="exp" /></div></>,
    sources: <><Ref n={7} /> IELTS, <em>Writing Band Descriptors</em>, cập nhật 5/2023. <Ref n={1} /> reDesign (2016).</>,
  },
];
