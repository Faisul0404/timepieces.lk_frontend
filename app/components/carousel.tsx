"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type ReactNode } from "react";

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
        {[-1, 0, 1].map((offset) => {
          const index = wrap(active + offset);
          return (
            <div
              key={index}
              className="carousel-item"
              data-position={offset}
              aria-hidden={offset !== 0}
            >
              {items[index].content}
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
      <p className="visually-hidden" role="status">
        {items[active].title}, {active + 1} of {items.length}
      </p>
    </div>
  );
}
