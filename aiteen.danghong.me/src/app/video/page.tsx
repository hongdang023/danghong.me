import type { Metadata } from "next";
import { Nav, PageHeader, SubHead, VerticalVideo, YouTube } from "@/components/AiTeen";
import { YOUTUBE_URL, classVideoGroups, mentorClips, parentClips, studentClips, studentWorks } from "@/lib/evidence";

export const metadata: Metadata = { title: "Video" };

export default function VideoPage() {
  const students = [
    ...studentClips,
    ...studentWorks.filter((w) => w.video).map((w) => ({ id: w.video!, title: `${w.name} · ${w.grade.split(" · ")[0]}` })),
  ];
  return (
    <div>
      <PageHeader kicker="AI Teen" title="Video" sub="Mentor, phụ huynh và học sinh kể về hành trình học AI." />
      <section className="py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl mb-6">Trong buổi học</h2>
          {classVideoGroups.map((g) => (
            <div key={g.subject} className="mb-12">
              <SubHead>{g.subject}</SubHead>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">{g.videos.map((v) => <VerticalVideo key={v.file} video={v} />)}</div>
            </div>
          ))}
          <SubHead>Hồng kể về học sinh</SubHead>
          <div className="grid md:grid-cols-2 gap-6 mb-12">{mentorClips.map((c) => <YouTube key={c.id} clip={c} />)}</div>
          <SubHead>Phụ huynh nói về con</SubHead>
          <div className="grid md:grid-cols-3 gap-6 mb-12">{parentClips.map((c) => <YouTube key={c.id} clip={c} />)}</div>
          <SubHead>Học sinh kể</SubHead>
          <div className="grid md:grid-cols-3 gap-6">{students.map((c) => <YouTube key={c.id} clip={c} />)}</div>
          <p className="text-center mt-10 text-sm">
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="text-accent font-bold hover:underline">Kênh YouTube Sư Tử Con →</a>
          </p>
        </div>
      </section>
      <Nav href="/video" />
    </div>
  );
}
