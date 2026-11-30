"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import GalleryGrid from "@/components/GalleryGrid";
import { CATEGORIES, SAMPLE_PHOTOS } from "@/data/photos";
import { PhotoCategory } from "@/types/portfolio";

const PORTFOLIO_SLIDES = [
  {
    id: 1,
    src: "https://picsum.photos/seed/portfolio-slide-1/2000/900",
    alt: "Editorial fashion study in natural light",
    caption: "Autumn Lookbook — New York",
  },
  {
    id: 2,
    src: "https://picsum.photos/seed/portfolio-slide-2/2000/900",
    alt: "Pacific coast morning fog",
    caption: "Coastal Mist — Big Sur",
  },
  {
    id: 3,
    src: "https://picsum.photos/seed/portfolio-slide-3/2000/900",
    alt: "Intimate villa wedding ceremony",
    caption: "Villa Ceremony — Lake Como",
  },
  {
    id: 4,
    src: "https://picsum.photos/seed/portfolio-slide-4/2000/900",
    alt: "Monochrome portrait in studio",
    caption: "Studio Monochrome — Brooklyn",
  },
  {
    id: 5,
    src: "https://picsum.photos/seed/portfolio-slide-5/2000/900",
    alt: "Desert twilight horizon",
    caption: "Desert Light — Joshua Tree",
  },
  {
    id: 6,
    src: "https://picsum.photos/seed/portfolio-slide-6/2000/900",
    alt: "Quiet sunlit interior architecture",
    caption: "Stillness in Linen — Paris",
  },
  {
    id: 7,
    src: "https://picsum.photos/seed/portfolio-slide-7/2000/900",
    alt: "Misty mountain peaks at dusk",
    caption: "Alpine Dusk — Banff",
  },
  {
    id: 8,
    src: "https://picsum.photos/seed/portfolio-slide-8/2000/900",
    alt: "Mediterranean coast in golden hour",
    caption: "Late Summer Light — Amalfi Coast",
  },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<PhotoCategory | "All">("All");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % PORTFOLIO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide(
      (prev) => (prev - 1 + PORTFOLIO_SLIDES.length) % PORTFOLIO_SLIDES.length
    );
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const filteredPhotos =
    selectedCategory === "All"
      ? SAMPLE_PHOTOS
      : SAMPLE_PHOTOS.filter((photo) => photo.category === selectedCategory);

  const activeSlide = PORTFOLIO_SLIDES[currentSlide];

  return (
    <div>
      {/* Editorial Portfolio Header Slider */}
      <section
        aria-label="Featured portfolio slider"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative flex h-[52vh] min-h-[360px] w-full items-center justify-center overflow-hidden bg-neutral-950"
      >
        {PORTFOLIO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className={`object-cover object-center opacity-65 transition-transform duration-[5000ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/30 to-black/65" />

        <div className="relative z-20 mx-auto max-w-3xl px-6 text-center text-white">
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/75">
            Archive
          </p>
          <h1 className="mt-4 font-serif text-4xl font-light tracking-wide sm:text-6xl">
            Selected Portfolio
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm font-light leading-relaxed text-white/80">
            Curated commissions and personal studies across portraits,
            editorial, landscapes, and weddings.
          </p>
        </div>

        {/* Prev / Next Controls */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 z-20 -translate-y-1/2 p-2.5 text-white/70 transition-colors hover:text-white sm:left-8"
        >
          <svg
            width="22"
            height="22"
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
          className="absolute right-4 top-1/2 z-20 -translate-y-1/2 p-2.5 text-white/70 transition-colors hover:text-white sm:right-8"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>

        {/* Bottom Caption & Slide Indicators */}
        <div className="absolute inset-x-0 bottom-6 z-20 mx-auto flex max-w-6xl items-center justify-between px-6 sm:px-10">
          <p className="text-xs tracking-wider text-white/75">
            {activeSlide.caption}
          </p>

          <div className="flex items-center gap-2" role="tablist" aria-label="Portfolio slides">
            {PORTFOLIO_SLIDES.map((slide, index) => {
              const isActive = index === currentSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${index + 1}`}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-0.5 transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-white"
                      : "w-3.5 bg-white/40 hover:bg-white/75"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter Bar & Gallery */}
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-6">
          <div className="flex flex-wrap gap-2">
            {(["All", ...CATEGORIES] as const).map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-1.5 text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                    isActive
                      ? "border border-neutral-900 bg-neutral-900 text-white hover:bg-white hover:text-neutral-900"
                      : "border border-neutral-300 text-neutral-600 hover:border-neutral-900 hover:bg-white hover:text-neutral-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs uppercase tracking-[0.18em] text-neutral-400">
            {filteredPhotos.length} {filteredPhotos.length === 1 ? "work" : "works"}
          </p>
        </div>

        <div className="mt-10">
          <GalleryGrid photos={filteredPhotos} />
        </div>
      </div>
    </div>
  );
}
