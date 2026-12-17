/* eslint-disable @next/next/no-img-element */
export function Mosaic({ photos, alt }: { photos: string[]; alt: string }) {
  // Lưới khối: ảnh đầu to 2x2, còn lại 1x1.
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 auto-rows-[140px] md:auto-rows-[170px]">
      {photos.map((src, i) => (
        <a key={src} href={src} target="_blank" rel="noopener noreferrer"
          className={`pixel-img overflow-hidden block hover:-translate-y-1 transition-transform ${i === 0 ? "col-span-2 row-span-2" : i % 7 === 3 ? "row-span-2" : ""}`}>
          <img src={src} alt={`${alt}, ảnh ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
        </a>
      ))}
    </div>
  );
}
