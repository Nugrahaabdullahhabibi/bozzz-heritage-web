import { BadgeCheck, Star } from 'lucide-react';
import type { Flavor } from '../data/flavors';
import {
  TESTIMONIALS,
  TESTIMONIAL_SUMMARY,
} from '../data/testimonials';

interface TestimonialsSectionProps {
  activeFlavor: Flavor;
}

export function TestimonialsSection({
  activeFlavor,
}: TestimonialsSectionProps) {
  const starColor = activeFlavor.isDarkTheme ? '#FCD34D' : '#D97706';

  return (
    <section
      aria-labelledby="testimonials-title"
      data-testid="testimonials-section"
      className="flex flex-col gap-6 scroll-mt-24"
    >
      {/* Header & Rating Summary */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p
            className="text-xs font-semibold uppercase tracking-[0.14em]"
            style={{ color: activeFlavor.mutedInk }}
          >
            Ulasan Pelanggan
          </p>
          <h2
            id="testimonials-title"
            className="font-display mt-1 text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: activeFlavor.ink }}
          >
            Kata Mereka tentang Bozzz
          </h2>
        </div>

        {/* Summary Rating Card */}
        <div
          data-testid="rating-summary"
          className="inline-flex items-center gap-4 self-start sm:self-auto rounded-2xl border px-5 py-3 shadow-md"
          style={{
            backgroundColor: activeFlavor.modalBg,
            borderColor: activeFlavor.borderColor,
            color: activeFlavor.ink,
          }}
        >
          <div className="flex items-baseline gap-1">
            <span className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums tracking-tight">
              {TESTIMONIAL_SUMMARY.averageRating.toFixed(1)}
            </span>
            <span
              className="text-xs sm:text-sm font-semibold tabular-nums"
              style={{ color: activeFlavor.mutedInk }}
            >
              /{TESTIMONIAL_SUMMARY.maxRating}
            </span>
          </div>

          <div
            className="h-8 w-px"
            style={{ backgroundColor: activeFlavor.borderColor }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-1">
            <div
              className="flex items-center gap-0.5"
              aria-label={`Rating ${TESTIMONIAL_SUMMARY.averageRating} dari ${TESTIMONIAL_SUMMARY.maxRating} bintang`}
            >
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-3.5 w-3.5"
                  style={{ color: starColor, fill: starColor }}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span
              className="text-xs font-medium tabular-nums"
              style={{ color: activeFlavor.mutedInk }}
            >
              dari {TESTIMONIAL_SUMMARY.totalReviewsLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {TESTIMONIALS.map((review) => (
          <article
            key={review.id}
            data-testid={`testimonial-card-${review.id}`}
            className="group flex h-full flex-col rounded-2xl border p-5 sm:p-6 shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-xl"
            style={{
              backgroundColor: activeFlavor.modalBg,
              borderColor: activeFlavor.borderColor,
              color: activeFlavor.ink,
            }}
          >
            {/* Stars + Verified Badge */}
            <div className="flex items-center justify-between gap-2">
              <div
                className="flex items-center gap-0.5"
                aria-label={`${review.rating} dari 5 bintang`}
              >
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-3.5 w-3.5"
                    style={{ color: starColor, fill: starColor }}
                    aria-hidden="true"
                  />
                ))}
              </div>

              {review.verified && (
                <span
                  className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap"
                  style={{
                    backgroundColor: activeFlavor.surfaceBg,
                    borderColor: activeFlavor.borderColor,
                    color: activeFlavor.ink,
                  }}
                >
                  <BadgeCheck
                    className="h-3 w-3 shrink-0"
                    style={{
                      color: activeFlavor.isDarkTheme ? '#6EE7B7' : '#047857',
                    }}
                    aria-hidden="true"
                  />
                  <span>Pembeli Terverifikasi</span>
                </span>
              )}
            </div>

            {/* Quote */}
            <blockquote
              className="mt-4 flex-1 text-xs sm:text-sm leading-relaxed"
              style={{ color: activeFlavor.mutedInk }}
            >
              “{review.quote}”
            </blockquote>

            {/* Customer Info & Favorite Flavor */}
            <div
              className="mt-5 border-t pt-3.5"
              style={{ borderColor: activeFlavor.borderColor }}
            >
              <p className="font-display text-sm font-bold">
                {review.customerName}
              </p>
              <p
                className="mt-0.5 text-xs"
                style={{ color: activeFlavor.mutedInk }}
              >
                Favorit:{' '}
                <strong
                  className="font-semibold"
                  style={{ color: activeFlavor.ink }}
                >
                  {review.favoriteFlavor}
                </strong>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
