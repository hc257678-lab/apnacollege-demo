"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

interface HeroSlide {
  id: number;
  src: string;
  alt: string;
  caption: string;
  location: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    src: "https://picsum.photos/seed/editorial-hero-landscape/2000/1300",
    alt: "Golden light over coastal cliffs",
    caption: "Coastal Stillness",
    location: "Big Sur, California",
  },
  {
    id: 2,
    src: "https://picsum.photos/seed/editorial-hero-portrait/2000/1300",
    alt: "Editorial portrait in natural window light",
    caption: "Autumn Lookbook",
    location: "New York, NY",
  },
  {
    id: 3,
    src: "https://picsum.photos/seed/editorial-hero-architecture/2000/1300",
    alt: "Minimalist architectural shadows at dusk",
    caption: "Form & Shadow",
    location: "Kyoto, Japan",
  },
  {
    id: 4,
    src: "https://picsum.photos/seed/editorial-hero-wedding/2000/1300",
    alt: "Intimate courtyard wedding moment",
    caption: "Courtyard Vows",
    location: "Santa Barbara, California",
  },
  {
    id: 5,
    src: "https://picsum.photos/seed/editorial-hero-desert/2000/1300",
    alt: "Warm desert dunes at sunrise",
    caption: "Desert Silence",
    location: "Joshua Tree, California",
  },
  {
    id: 6,
    src: "https://picsum.photos/seed/editorial-hero-fashion/2000/1300",
    alt: "Monochrome fashion editorial in studio",
    caption: "Monochrome Study",
    location: "Paris, France",
  },
  {
    id: 7,
    src: "https://picsum.photos/seed/editorial-hero-alpine/2000/1300",
    alt: "Misty alpine lake at twilight",
    caption: "Alpine Dusk",
    location: "Dolomites, Italy",
  },
  {
    id: 8,
    src: "https://picsum.photos/seed/editorial-hero-sea/2000/1300",
    alt: "Calm Mediterranean shoreline in late afternoon",
    caption: "Late Summer Light",
    location: "Amalfi Coast, Italy",
  },
];

const AUTOPLAY_INTERVAL_MS = 6000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const activeSlide = HERO_SLIDES[current];

  return (
    <section
      aria-label="Featured photography slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-neutral-950"
    >
      {/* Slides */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === current;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "z-0 opacity-100" : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className={`object-cover object-center opacity-80 transition-transform duration-[6000ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />
          </div>
        );
      })}

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/45 via-black/25 to-black/60" />

      {/* Center Editorial Title */}
      <div className="relative z-20 mx-auto max-w-4xl px-6 text-center text-white">
        <p className="text-[11px] uppercase tracking-[0.35em] text-white/80">
          Editorial &amp; Portrait Photography
        </p>
        <h1 className="mt-5 font-serif text-5xl font-light tracking-wide sm:text-7xl lg:text-8xl">
          Alex Mercer
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-sm font-light leading-relaxed tracking-wide text-white/85 sm:text-base">
          Quiet, unhurried photographs shaped by natural light and honest human
          presence.
        </p>
      </div>

      {/* Prev / Next Controls */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 p-3 text-white/70 transition-colors hover:text-white sm:left-8"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 p-3 text-white/70 transition-colors hover:text-white sm:right-8"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Bottom Bar: Slide Caption, Scroll Link, and Indicators */}
      <div className="absolute inset-x-0 bottom-8 z-20 mx-auto flex max-w-6xl items-end justify-between px-6 sm:px-10">
        <div className="hidden text-left text-white/80 sm:block">
          <p className="text-xs font-medium tracking-wider">
            {activeSlide.caption}
          </p>
          <p className="mt-0.5 text-[11px] tracking-widest text-white/60">
            {activeSlide.location}
          </p>
        </div>

        <a
          href="#work"
          className="text-[11px] uppercase tracking-[0.3em] text-white/75 transition-colors hover:text-white"
        >
          Scroll to explore
        </a>

        <div className="flex items-center gap-2.5" role="tablist" aria-label="Slide indicators">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === current;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${index + 1}: ${slide.caption}`}
                onClick={() => setCurrent(index)}
                className={`h-0.5 transition-all duration-300 ${
                  isActive
                    ? "w-8 bg-white"
                    : "w-4 bg-white/40 hover:bg-white/70"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
