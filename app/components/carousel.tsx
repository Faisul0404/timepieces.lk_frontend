"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

type CarouselProps = {
  id?: string;
  label: string;
  variant: "phones" | "brands";
  items: ReadonlyArray<{ title: string; content: ReactNode }>;
};

export function Carousel({ id, label, variant, items }: CarouselProps) {
  const [active, setActive] = useState(0);
  const wrap = (index: number) => (index + items.length) % items.length;
  const move = (direction: number) => setActive((index) => wrap(index + direction));

  useEffect(() => {
    if (variant !== "phones" || items.length < 2) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    const schedule = () => {
      window.clearTimeout(timer);
      if (!motion.matches) {
        timer = window.setTimeout(() => setActive((index) => (index + 1) % items.length), 4000);
      }
    };
    schedule();
    motion.addEventListener("change", schedule);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", schedule);
    };
  }, [active, items.length, variant]);

  return (
    <div
      id={id}
      className={`carousel carousel-${variant}`}
      role="region"
      aria-label={label}
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="carousel-stage">
        {items.map((item, index) => {
          let offset = index - active;
          if (offset > items.length / 2) offset -= items.length;
          if (offset < -items.length / 2) offset += items.length;
          const position = Math.max(-2, Math.min(2, offset));
          return (
            <div
              key={index}
              className="carousel-item"
              data-position={position}
              aria-hidden={offset !== 0}
            >
              {item.content}
            </div>
          );
        })}
        <button
          type="button"
          className="carousel-arrow carousel-previous"
          aria-label={`Previous ${label.toLowerCase()} slide`}
          onClick={() => move(-1)}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className="carousel-arrow carousel-next"
          aria-label={`Next ${label.toLowerCase()} slide`}
          onClick={() => move(1)}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div className="carousel-dots" role="group" aria-label={`Choose a ${label.toLowerCase()} slide`}>
        {items.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-label={`Show ${title}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
      <p className="visually-hidden" role="status" aria-live={variant === "phones" ? "off" : "polite"}>
        {items[active].title}, {active + 1} of {items.length}
      </p>
    </div>
  );
}
