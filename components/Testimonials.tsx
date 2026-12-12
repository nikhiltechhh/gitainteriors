"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";
import { StarIcon } from "@/components/ui/Icons";

/** Horizontal, swipeable review slider with arrows, dots and gentle autoplay. */
export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const hasSamples = testimonials.some((t) => t.sample);

  const cards = () =>
    Array.from(trackRef.current?.children ?? []) as HTMLElement[];

  const goTo = useCallback((i: number) => {
    const track = trackRef.current;
    const list = cards();
    if (!track || list.length === 0) return;
    const n = (i + list.length) % list.length;
    track.scrollTo({
      left: list[n].offsetLeft - track.offsetLeft,
      behavior: "smooth",
    });
  }, []);

  // Keep the active dot in sync with manual swiping / scrolling
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const list = cards();
      const x = track.scrollLeft;
      let best = 0;
      list.forEach((c, i) => {
        if (
          Math.abs(c.offsetLeft - track.offsetLeft - x) <
          Math.abs(list[best].offsetLeft - track.offsetLeft - x)
        )
          best = i;
      });
      setIndex(best);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  // Autoplay every 6s; pauses on hover, touch or keyboard focus
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const t = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const atEnd =
        track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      goTo(atEnd ? 0 : index + 1);
    }, 6000);
    return () => clearInterval(t);
  }, [index, paused, goTo]);

  if (testimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="section testimonials"
      aria-label="Client reviews"
    >
      <div className="container">
        <div className="testimonials__head">
          <div>
            <Reveal>
              <p className="eyebrow">Client reviews</p>
            </Reveal>
            <SplitHeading
              className="display display--md"
              text="What our clients say."
            />
            {hasSamples && <p className="testimonials__note"></p>}
          </div>
          <div className="slider-nav">
            <button
              className="slider-btn"
              onClick={() => goTo(index - 1)}
              aria-label="Previous review"
            >
              ←
            </button>
            <button
              className="slider-btn"
              onClick={() => goTo(index + 1)}
              aria-label="Next review"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="testimonials__track"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        tabIndex={0}
        aria-roledescription="carousel"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goTo(index + 1);
          if (e.key === "ArrowLeft") goTo(index - 1);
        }}
      >
        {testimonials.map((t, i) => (
          <figure
            key={i}
            className="testimonial"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${testimonials.length}`}
          >
            <span className="testimonial__mark" aria-hidden="true">
              &ldquo;
            </span>
            <div className="testimonial__stars" aria-label="Rated 5 out of 5">
              {Array.from({ length: 5 }).map((_, s) => (
                <StarIcon key={s} />
              ))}
            </div>
            <blockquote className="testimonial__quote">{t.quote}</blockquote>
            <figcaption className="testimonial__by">
              <span className="testimonial__avatar" aria-hidden="true">
                {t.name.charAt(0)}
              </span>
              <span>
                <strong>{t.name}</strong>
                <em>{t.project}</em>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="container">
        <div className="slider-dots" role="tablist" aria-label="Choose review">
          {testimonials.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={index === i}
              aria-label={`Review ${i + 1}`}
              className={index === i ? "is-active" : ""}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
