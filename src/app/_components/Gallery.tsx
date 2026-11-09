"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

type Photo = { src: StaticImageData; alt: string };

export function Gallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const go = (step: number) =>
    setIndex((i) => (i + step + photos.length) % photos.length);

  const arrow =
    "absolute top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[color:var(--color-ink)]/70 text-[color:var(--color-ivory)] transition-colors hover:bg-[color:var(--color-button)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--color-gold)]";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Club photos"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className="absolute inset-0 bg-[color:var(--color-ink)] outline-none"
    >
      {photos.map((photo, i) => (
        <Image
          key={photo.alt}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          loading={i === 0 ? "eager" : "lazy"}
          aria-hidden={i !== index}
          // object-contain keeps each photo's own aspect ratio (landscape and portrait mix)
          className={`object-contain transition-opacity duration-500 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className={`${arrow} left-3`}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M12 7H2M6 3L2 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button type="button" aria-label="Next photo" onClick={() => go(1)} className={`${arrow} right-3`}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <p aria-live="polite" className="font-mono absolute bottom-3 left-1/2 z-10 -translate-x-1/2 bg-[color:var(--color-ink)]/70 px-3 py-1 text-[11px] tracking-[0.18em] text-[color:var(--color-ivory)]">
        {index + 1} / {photos.length}
      </p>
    </div>
  );
}
