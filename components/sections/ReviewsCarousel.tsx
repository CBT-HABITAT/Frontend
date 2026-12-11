"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icons";

export type GoogleReview = {
  name: string;
  initials: string;
  age: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
};

type Props = {
  reviews: readonly GoogleReview[];
  googleReviewsUrl: string;
};

export function ReviewsCarousel({ reviews, googleReviewsUrl }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    setCanScrollPrev(track.scrollLeft > 1);
    setCanScrollNext(
      track.scrollLeft < track.scrollWidth - track.clientWidth - 1,
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const resizeObserver = new ResizeObserver(updateScrollButtons);
    resizeObserver.observe(track);
    updateScrollButtons();

    return () => resizeObserver.disconnect();
  }, [updateScrollButtons]);

  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("[data-review-card]");
    if (!track || !card) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap);
    const distance = card.offsetWidth + (Number.isNaN(gap) ? 0 : gap);
    const behavior = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
      ? "auto"
      : "smooth";

    track.scrollBy({ left: distance * direction, behavior });
  };

  return (
    <div
      role="region"
      aria-label="Avis clients Google"
      aria-roledescription="carrousel"
      className="relative min-w-0"
    >
      <div className="mb-4 flex min-h-11 items-center justify-end gap-4 lg:absolute lg:-top-14 lg:right-0 lg:mb-0 lg:min-h-0">
        {(canScrollPrev || canScrollNext) && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              disabled={!canScrollPrev}
              aria-label="Afficher les avis précédents"
              aria-controls="google-reviews-track"
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:border-brand/40 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Icon name="arrowRight" className="size-4 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              disabled={!canScrollNext}
              aria-label="Afficher les avis suivants"
              aria-controls="google-reviews-track"
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:border-brand/40 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Icon name="arrowRight" className="size-4" />
            </button>
          </div>
        )}
      </div>

      <div
        id="google-reviews-track"
        ref={trackRef}
        onScroll={updateScrollButtons}
        className="review-carousel-track flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth"
      >
        {reviews.map((review) => (
          <article
            key={review.name}
            data-review-card
            className="flex w-[min(84vw,310px)] shrink-0 snap-start flex-col rounded-3xl border border-ink/10 bg-cream p-5 sm:w-[300px]"
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/10 font-semibold text-brand"
              >
                {review.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">
                  {review.name}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink/50">
                  <span>{review.age}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#4285f4]">Google</span>
                </p>
              </div>
            </div>

            <div
              role="img"
              className="mt-4 flex items-center gap-0.5 text-amber-400"
              aria-label={`${review.rating} étoiles sur 5`}
            >
              {Array.from({ length: 5 }, (_, index) => (
                <Icon
                  key={index}
                  name="star"
                  className={
                    index < review.rating
                      ? "size-4 fill-current text-amber-400"
                      : "size-4 fill-none text-ink/20"
                  }
                />
              ))}
            </div>

            <blockquote className="mt-3 min-h-28 flex-1 text-sm leading-relaxed text-ink/80">
              {review.text}
            </blockquote>

            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/65 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              Voir sur Google
              <Icon name="arrowUpRight" className="size-3.5" />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
