"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";

type Slide = { src: string; alt: string };

const AUTOPLAY_MS = 5000;
const SWIPE_PX = 50;

export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const go = useCallback(
    (step: number) => setIndex((i) => (i + step + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, go]);

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current !== null) {
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(dx) > SWIPE_PX) go(dx < 0 ? 1 : -1);
    }
    touchStartX.current = null;
    setPaused(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  return (
    <div
      className="header-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Marrow Seeds highlights"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`header-carousel-item ${i === index ? "active" : ""}`}
          aria-hidden={i !== index}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            width={1920}
            height={1296}
            loading={i === 0 ? "eager" : "lazy"}
            draggable={false}
          />
        </div>
      ))}
      <button
        type="button"
        className="carousel-nav-btn prev"
        aria-label="Previous slide"
        onClick={() => go(-1)}
      >
        <i className="bi bi-arrow-left" />
      </button>
      <button
        type="button"
        className="carousel-nav-btn next"
        aria-label="Next slide"
        onClick={() => go(1)}
      >
        <i className="bi bi-arrow-right" />
      </button>
      <div className="carousel-dots">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            className={i === index ? "active" : ""}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
