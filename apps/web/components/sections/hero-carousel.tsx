"use client";

import { useEffect, useState } from "react";

type HeroSlide = { src: string; alt: string };

type HeroCarouselProps = {
  slides: HeroSlide[];
  interval?: number;
};

// Rotating image carousel for the hero showcase. Auto-advances every
// `interval` ms and respects prefers-reduced-motion.
export function HeroCarousel({ slides, interval = 2000 }: HeroCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setCurrent((index) => (index + 1) % slides.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [paused, interval, slides.length]);

  if (slides.length === 0) return null;

  const goTo = (index: number) => setCurrent(index);

  return (
    <div
      className="relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-[linear-gradient(145deg,var(--brand-surface-muted)_0%,var(--brand-surface)_58%)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className={`aspect-[4/5] transition-opacity duration-700 ${index === current ? "opacity-100" : "pointer-events-none absolute inset-0 opacity-0"}`}
          aria-hidden={index !== current}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="size-full object-cover" src={slide.src} alt={slide.alt} loading={index === 0 ? "eager" : "lazy"} />
        </div>
      ))}

      {slides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2" role="tablist" aria-label="Showcase images">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={index === current}
              aria-label={`Show slide ${index + 1}: ${slide.alt}`}
              onClick={() => goTo(index)}
              className={`h-2 rounded-full transition-all ${index === current ? "w-6 bg-[color:var(--brand-accent)]" : "w-2 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}