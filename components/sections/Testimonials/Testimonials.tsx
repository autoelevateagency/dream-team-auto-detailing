"use client";

import {
  useEffect,
  useEffectEvent,
  useState,
  type ReactElement,
} from "react";

import { Wrap } from "@/components/ui/Wrap/Wrap";
import { useLanguage } from "@/context/LanguageContext";

import "./testimonials.css";

const AUTO_MS = 6500;

export const Testimonials = (): ReactElement => {
  const { dictionary } = useLanguage();
  const { testimonials } = dictionary;
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = testimonials.items.length;
  const active = testimonials.items[index];

  const goTo = useEffectEvent((next: number) => {
    setIndex((next + total) % total);
  });

  useEffect(() => {
    if (isPaused || total <= 1) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      goTo(index + 1);
    }, AUTO_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, [index, isPaused, total]);

  const handlePrev = (): void => {
    goTo(index - 1);
  };

  const handleNext = (): void => {
    goTo(index + 1);
  };

  return (
    <section
      className="testimonials"
      aria-roledescription="carousel"
      aria-label={testimonials.heading}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      <Wrap className="testimonials-grid">
        <div className="testimonials-intro">
          <h2>
            {testimonials.heading} <em>{testimonials.headingAccent}</em>
          </h2>
          <p>{testimonials.lead}</p>
        </div>

        <div className="testimonials-stage">
          <blockquote
            key={active.id}
            className="testimonials-quote"
            aria-live="polite"
            aria-atomic="true"
          >
            <p>&ldquo;{active.quote}&rdquo;</p>
            <footer>
              <cite>{active.name}</cite>
              <span>{active.detail}</span>
              <div
                className="testimonials-rating"
                role="img"
                aria-label={`${active.rating} ${testimonials.ratingAria}`}
              >
                {Array.from({ length: 5 }, (_, starIndex) => (
                  <span
                    key={starIndex}
                    className={
                      starIndex < active.rating ? "is-filled" : undefined
                    }
                    aria-hidden="true"
                  >
                    ★
                  </span>
                ))}
              </div>
            </footer>
          </blockquote>

          <div className="testimonials-controls">
            <button
              type="button"
              className="testimonials-nav"
              onClick={handlePrev}
              aria-label={testimonials.prevAria}
            >
              <span aria-hidden="true">←</span>
            </button>

            <div className="testimonials-dots" role="tablist" aria-label={testimonials.dotsAria}>
              {testimonials.items.map((item, itemIndex) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={itemIndex === index}
                  aria-label={`${testimonials.dotAria} ${itemIndex + 1}`}
                  className={itemIndex === index ? "is-active" : ""}
                  onClick={() => goTo(itemIndex)}
                />
              ))}
            </div>

            <button
              type="button"
              className="testimonials-nav"
              onClick={handleNext}
              aria-label={testimonials.nextAria}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </Wrap>
    </section>
  );
};
