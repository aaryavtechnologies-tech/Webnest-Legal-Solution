"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export interface HeroSlide {
  src: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/webnest-photo-05.jpg",
    alt: "Executive legal consultancy desk with bound compliance folders and brass scales of justice",
  },
  {
    src: "/images/webnest-photo-01.jpg",
    alt: "Modern law office desk featuring brass scales of justice and legal reference library",
  },
  {
    src: "/images/webnest-photo-03.jpg",
    alt: "Signing business registration and legal compliance documentation with executive pen",
  },
];

export default function HeroBackgroundCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Horizontal Auto-Scrolling Slide Track */}
      <div
        className="flex h-full w-full transition-transform duration-1000 ease-in-out"
        style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div key={slide.src} className="relative h-full w-full shrink-0 overflow-hidden">
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority
              sizes="100vw"
              className={`object-cover object-center opacity-90 ${
                idx === activeIndex ? "hero-slide-zoom" : ""
              }`}
            />
          </div>
        ))}
      </div>

      {/* Deep Navy Directional Scrim for High Contrast Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A192F]/95 via-[#112240]/88 to-[#112240]/35 lg:to-[#112240]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A192F]/75 to-transparent"
      />

      {/* Subtle Slide Indicator Dots */}
      <div
        className="absolute bottom-22 right-6 z-20 hidden items-center gap-2 sm:flex lg:bottom-24 lg:right-10"
        role="tablist"
        aria-label="Hero background slides"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show slide ${idx + 1} of ${HERO_SLIDES.length}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                isActive
                  ? "w-7 bg-[#D4AF37]"
                  : "w-2 bg-white/45 hover:bg-white/75"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
