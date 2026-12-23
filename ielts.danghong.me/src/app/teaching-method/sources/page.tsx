import type { Metadata } from "next";
import { Page, Ref } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Nguồn của Teaching Method",
  description: "Danh sách nguồn cho triết lý dạy học, Learning Cycle và các chuyện lớp học.",
};

export default function SourcesPage() {
  return (
    <Page title="Nguồn">
      <div>
          <ol className="flex max-w-4xl list-none flex-col gap-3 p-0 text-[15px]">
            {[
              [1, <>reDesign (2016). <em>An introduction to the Learning Cycle</em>. https://www.redesignu.org/wp-content/uploads/2021/03/Introduction-to-the-Learning-Cycle.pdf. Truy cập 11/2026.</>],
              [2, <>Building 21. <em>Competency-Based Learning &amp; Beacon LMS</em> (trang chủ, mục Competency Framework). https://building21.org/home-new. Truy cập 11/2026.</>],
              [3, <>Pedaste, M., Mäeots, M., Siiman, L. A., de Jong, T., van Riesen, S. A. N., Kamp, E. T., Manoli, C. C., Zacharia, Z. C., &amp; Tsourlidaki, E. (2015). Phases of inquiry-based learning: Definitions and the inquiry cycle. <em>Educational Research Review, 14</em>, 47–61. https://research.utwente.nl/en/publications/phases-of-inquiry-based-learning-definitions-and-the-inquiry-cycl/</>],
              [4, <>North, B. <em>The CEFR Companion Volume and the action-oriented approach</em>. Council of Europe. https://rm.coe.int/the-cefr-companion-volume-and-the-action-oriented-approach/1680a88678</>],
              [5, <>Vander Ark, T. (2018, 15 tháng 12). <em>Building 21: Bold Outcomes, Innovative Model, Next-Gen Network</em>. Getting Smart. https://www.gettingsmart.com/2018/12/building-21-network/. Truy cập 11/2026.</>],
              [6, <>IELTS. <em>Speaking Band Descriptors (public version)</em>. https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-speaking-band-descriptors.pdf. Truy cập 11/2026.</>],
              [7, <>IELTS. <em>Writing Band Descriptors</em> (Task 1 và Task 2), cập nhật 5/2023. https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf. Truy cập 11/2026.</>],
              [8, <>IELTS Canada. <em>Test Format</em>. https://ieltscanada.ca/TestFormat. Truy cập 11/2026.</>],
              [9, <>IELTS. <em>IELTS scoring in detail</em>. https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail. Truy cập 23/12/2026.</>],
            ].map(([n, t]) => (
              <li key={n as number} className="flex gap-3"><Ref n={n as number} /><span className="min-w-0 break-words">{t}</span></li>
            ))}
          </ol>
          <p className="mt-4 max-w-4xl text-[13px] text-muted">
            Về các triết lý giáo dục: nguồn 1 liệt kê những công trình nền tảng mà Learning Cycle dựa vào, gồm Dewey (1933), <em>How we think</em>; Vygotsky (1978), <em>Mind in society</em>; Winne &amp; Perry (2000), <em>Measuring self-regulated learning</em>; Collins, Brown &amp; Holum (1991), <em>Cognitive apprenticeship: Making thinking visible</em>; Pearson &amp; Gallagher (1983); Kapur (2008), <em>Productive failure</em>. Trang này dẫn lại qua danh mục của reDesign, chưa đọc nguyên văn từng công trình.
          </p>
      </div>
    </Page>
  );
}
