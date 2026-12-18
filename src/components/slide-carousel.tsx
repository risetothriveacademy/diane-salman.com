"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * SlideCarousel — temporary stand-in for a featured video, using the same large 16:9 frame
 * and charcoal styling as <FeaturedVideoPlayer />.
 *
 * - Slides are shown in the order given, whole and uncropped (object-contain), never stretched.
 * - Left/right arrows, one dot per slide, keyboard arrows and touch swipe.
 * - No play button and no autoplay: nothing suggests a video before one exists.
 *
 * To switch to the real video later, replace this component with
 * <FeaturedVideoPlayer videoId=… thumbnailSrc=… /> — the outer frame is identical.
 */
export type Slide = { src: string; alt: string };

export function SlideCarousel({ slides, label, className = "" }: { slides: Slide[]; label: string; className?: string }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    // Preload the other slides so changing slides is instant.
    for (const s of slides) {
      const img = new Image();
      img.src = s.src;
    }
  }, [slides]);

  if (count === 0) return null;

  const arrow =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#202A30]/80 text-white ring-1 ring-white/30 transition-colors hover:bg-[#0097B2] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#DB910F] md:h-12 md:w-12";

  return (
    <div className={`w-full ${className}`}>
      <section
        className="relative w-full aspect-video overflow-hidden rounded-xl bg-[#202A30] shadow-2xl ring-1 ring-black/10"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(index - 1);
          if (e.key === "ArrowRight") go(index + 1);
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        {slides.map((s, i) => (
          // biome-ignore lint/a11y/useAltText: alt provided per slide
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            aria-hidden={i !== index}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            decoding="async"
          />
        ))}

        {count > 1 && (
          <>
            <button type="button" className={`${arrow} left-3`} onClick={() => go(index - 1)} aria-label="Previous slide">
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button type="button" className={`${arrow} right-3`} onClick={() => go(index + 1)} aria-label="Next slide">
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </>
        )}
        <p className="sr-only" aria-live="polite">
          Slide {index + 1} of {count}
        </p>
      </section>

      {count > 1 && (
        <div className="mt-4 flex justify-center gap-3">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show slide ${i + 1} of ${count}`}
              aria-current={i === index}
              className={`h-3 w-3 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DB910F] ${
                i === index ? "bg-[#DB910F]" : "bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
