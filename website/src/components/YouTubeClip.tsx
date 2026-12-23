"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/** Chỉ hiện ảnh bìa; YouTube được tải khi người xem bấm. */
export default function YouTubeClip({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="w-full aspect-video rounded-xl bg-black"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Phát video: ${title}`}
      className="group relative block w-full aspect-video rounded-xl overflow-hidden bg-secondary cursor-pointer"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="w-full h-full object-cover" />
      <span className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
        <Play size={22} fill="currentColor" className="ml-0.5" />
      </span>
    </button>
  );
}
