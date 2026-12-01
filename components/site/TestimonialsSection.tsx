import {
  FACEBOOK_REVIEWS_URL,
  TESTIMONIALS,
  TESTIMONIALS_SUMMARY,
} from "@/lib/testimonials";

/** Repeat so the marquee fills wide screens; CSS loops the first half. */
const COPIES = 2;
const TAPE = Array.from({ length: COPIES }, () => TESTIMONIALS).flat();

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="scroll-mt-24 overflow-hidden bg-[var(--color-pearl)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="section-label">Reviews</p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--color-navy)] sm:text-5xl">
              Words from couples we have sung for
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-ink)]/65 sm:text-lg">
              Real recommendations from our Facebook page — the moments that
              matter most, in their own words.
            </p>
          </div>

          <div className="shrink-0">
            <p className="font-[family-name:var(--font-display)] text-5xl font-semibold tracking-tight text-[var(--color-navy)] sm:text-6xl">
              {TESTIMONIALS_SUMMARY.recommendRate}
            </p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-gold-deep)]">
              Recommend · {TESTIMONIALS_SUMMARY.reviewCount} reviews
            </p>
          </div>
        </div>
      </div>

      <div className="reviews-tape mt-14" aria-label="Customer reviews">
        <div className="reviews-tape-track">
          {TAPE.map((item, i) => (
            <figure key={`${item.name}-${i}`} className="reviews-tape-card">
              <blockquote className="text-[0.95rem] leading-relaxed text-[var(--color-ink)]/75 sm:text-base">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-5">
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-navy)]">
                  {item.name}
                </p>
                {(item.occasion || item.dateLabel) && (
                  <p className="mt-1 text-sm text-[var(--color-ink)]/55">
                    {[item.occasion, item.dateLabel].filter(Boolean).join(" · ")}
                  </p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
        <a
          href={FACEBOOK_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          Read all on Facebook
        </a>
      </div>
    </section>
  );
}
