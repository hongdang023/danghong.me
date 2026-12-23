import { Photo } from "@/components/Ui";
import { CLASS_PHOTOS, CLASS_VIDEO, type Video } from "@/lib/media";

/** Card video tự lưu. Chỉ tải ảnh bìa; video tải khi người xem bấm phát. */
export function VideoCard({ video }: { video: Video }) {
  return (
    <article id={video.slug} className="card-ed flex scroll-mt-24 flex-col overflow-hidden">
      <video controls playsInline preload="none" src={video.src} poster={video.poster} aria-label={video.title} className="aspect-video w-full bg-secondary" />
      <div className="p-7">
        <h3 className="font-display text-xl font-normal leading-snug tracking-tight">{video.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-foreground/70">{video.text}</p>
      </div>
    </article>
  );
}

export function ClassPhotos() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {CLASS_PHOTOS.map((p) => <Photo key={p.src} src={p.src} alt={p.alt} caption={p.caption} ratio="aspect-[4/3]" />)}
    </div>
  );
}

/** Video dọc của một buổi học, đặt cạnh lời giới thiệu. */
export function ClassVideo() {
  return (
    <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
      <video controls playsInline preload="none" src={CLASS_VIDEO.src} poster={CLASS_VIDEO.poster} aria-label={CLASS_VIDEO.title} className="mx-auto aspect-[9/16] w-64 rounded-[24px] border border-line bg-secondary sm:w-72" />
      <div>
        <h3 className="font-display text-2xl font-normal leading-snug tracking-tight sm:text-3xl">{CLASS_VIDEO.title}</h3>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground/70">{CLASS_VIDEO.text}</p>
      </div>
    </div>
  );
}
