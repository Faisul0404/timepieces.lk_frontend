'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const slides = [
  {
    title: 'Timeless\nElegance',
    subtitle: 'Discover our exclusive collection of luxury timepieces. Crafted with precision, designed for perfection.',
    image: '/images/banner-slide-1.png',
    objectPosition: 'center',
  },
  {
    title: 'Modern\nPrecision',
    subtitle: 'Bold chronographs engineered for reliability, power, and refined style.',
    image: '/images/banner-slide-1.png',
    objectPosition: '75% center',
  },
  {
    title: 'Luxury\nHeritage',
    subtitle: 'Explore iconic automatic watches inspired by timeless watchmaking tradition.',
    image: '/images/banner-slide-1.png',
    objectPosition: '25% center',
  },
];

const IconArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
    <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
    <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconArrowUpRight = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
    <path d="M7 17L17 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 7H17V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Banner() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const showSlide = (index: number) => {
    const next = (index + slides.length) % slides.length;
    setActive(next);
  };

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        showSlide(active - 1);
      }

      if (event.key === 'ArrowRight') {
        showSlide(active + 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active]);

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) {
      return;
    }

    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) < 40) {
      return;
    }

    if (delta > 0) {
      showSlide(active - 1);
      return;
    }

    showSlide(active + 1);
  };

  return (
    <section
      className="relative h-[560px] overflow-hidden bg-[#1A1D3A] text-white sm:h-[620px] lg:h-[700px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="absolute inset-0 flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${active * 100}%)` }}>
        {slides.map((slide) => (
          <div key={slide.title} className="relative h-full w-full shrink-0">
            <Image
              src={slide.image}
              alt={slide.title.replace('\n', ' ')}
              fill
              sizes="100vw"
              priority
              className="object-cover"
              style={{ objectPosition: slide.objectPosition }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.75)_0%,rgba(0,0,0,0.4)_50%,rgba(0,0,0,0)_100%)]" />
            </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(135deg,#1A1D3A_0%,#2A2D4A_40%,#1A1D3A_100%)] opacity-25" />

      <div className="relative mx-auto h-full w-full max-w-[1129px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[510px] pt-24 sm:pt-28 lg:pt-36">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px]">↗</span>
            New Collection 2026
          </span>

          <h1 className="mt-6 whitespace-pre-line text-4xl font-bold leading-[1.1] sm:text-6xl lg:text-7xl">
            {slides[active].title.split('\n')[0]}
            {'\n'}
            <span className="bg-[linear-gradient(90deg,#ffffff_0%,#d1d5dc_100%)] bg-clip-text text-transparent">{slides[active].title.split('\n')[1]}</span>
          </h1>

          <p className="mt-6 text-base leading-7 text-[#D1D5DC] sm:text-lg">{slides[active].subtitle}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-8 py-4 text-base text-white shadow-[0_10px_15px_-3px_rgba(251,44,54,0.3),0_4px_6px_-4px_rgba(251,44,54,0.3)] transition hover:bg-red-500"
            >
              Shop Collection
              <IconArrowUpRight />
            </Link>
            <Link
              href="/collections"
              className="inline-flex items-center rounded-lg border border-white/20 bg-white/10 px-8 py-4 text-base text-white transition hover:border-white/30 hover:bg-white/15"
            >
              Explore New Arrivals
            </Link>
          </div>
        </div>

        <button
          type="button"
          onClick={() => showSlide(active - 1)}
          className="absolute left-6 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
          aria-label="Previous slide"
        >
          <IconArrowLeft />
        </button>

        <button
          type="button"
          onClick={() => showSlide(active + 1)}
          className="absolute right-6 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
          aria-label="Next slide"
        >
          <IconArrowRight />
        </button>

        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => showSlide(index)}
              className={`h-2.5 rounded-full transition-all ${index === active ? 'w-7 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/60'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/35 to-transparent" />
      </div>
    </section>
  );
}
