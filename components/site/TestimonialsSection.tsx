import {
  FACEBOOK_REVIEWS_URL,
  TESTIMONIALS,
  TESTIMONIALS_SUMMARY,
} from "@/lib/testimonials";

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="scroll-mt-24 bg-[var(--color-pearl)] px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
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

        <ul className="mt-14 grid gap-10 md:grid-cols-2 lg:gap-x-12 lg:gap-y-14">
          {TESTIMONIALS.map((item) => (
            <li key={item.name} className="border-t border-[var(--color-navy)]/12 pt-6">
              <blockquote className="text-base leading-relaxed text-[var(--color-ink)]/75 sm:text-[1.05rem]">
                “{item.quote}”
              </blockquote>
              <footer className="mt-5">
                <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-navy)]">
                  {item.name}
                </p>
                {(item.occasion || item.dateLabel) && (
                  <p className="mt-1 text-sm text-[var(--color-ink)]/55">
                    {[item.occasion, item.dateLabel].filter(Boolean).join(" · ")}
                  </p>
                )}
              </footer>
            </li>
          ))}
        </ul>

        <div className="mt-14">
          <a
            href={FACEBOOK_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Read all on Facebook
          </a>
        </div>
      </div>
    </section>
  );
}
