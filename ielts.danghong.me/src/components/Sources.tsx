import Fold from "@/components/Fold";
import { ACCESSED, EXAM_SOURCES, type SourceKey } from "@/lib/exam";

export default function Sources({ keys }: { keys: SourceKey[] }) {
  return (
    <Fold id="sources" summary="Nguồn: ielts.org" className="mt-10 border-t border-line text-muted">
      <ul className="flex flex-col gap-1.5 text-sm">
        {keys.map((k) => (
          <li key={k}>IELTS, <a href={EXAM_SOURCES[k].url} rel="noopener" className="underline">{EXAM_SOURCES[k].title}</a>, ielts.org. Truy cập {ACCESSED}.</li>
        ))}
      </ul>
    </Fold>
  );
}
