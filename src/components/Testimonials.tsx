'use client';

import { motion } from 'framer-motion';
import { FaUpwork } from 'react-icons/fa6';
import { reviews, reviewHighlights, reviewProfiles } from '@/data/reviews';
import { EASE, Reveal, Spotlight } from '@/lib/motion';

/**
 * Client reviews, transcribed from public Upwork profiles.
 *
 * Independently checkable feedback is the strongest asset a young agency has,
 * so the design leans into the source rather than hiding it: the platform is
 * named on every card, ratings are shown exactly as given (including the 4.0),
 * and the section links out so a prospect can verify it themselves.
 *
 * Renders nothing while `reviews` is empty.
 */

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < Math.floor(rating);
        const partial = !filled && i < rating;
        return (
          <svg
            key={i}
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill={filled || partial ? '#f59e0b' : '#e2e8f0'}
            opacity={partial ? 0.45 : 1}
            className="flex-none"
            aria-hidden
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        );
      })}
      <span className="ml-1.5 text-[12.5px] font-bold tabular-nums text-ink-2">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export default function Testimonials() {
  if (reviews.length === 0) return null;

  return (
    <section
      id="reviews"
      className="section-y relative overflow-hidden px-6"
      style={{ background: 'var(--bg-subtle)' }}
    >
      <div
        className="pointer-events-none absolute left-[-8%] top-[12%] h-[460px] w-[460px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,.11), transparent 62%)' }}
      />

      <div className="relative mx-auto max-w-site">
        <Reveal className="mb-12 text-center">
          <span className="eyebrow">
            <FaUpwork size={12} />
            Verified on Upwork
          </span>
          <h2 className="display mt-5 text-ink" style={{ fontSize: 'clamp(28px, 4vw, 46px)' }}>
            What clients say <span className="brand-gradient">in public</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[17px] leading-relaxed text-ink-3">
            Every review below sits on a public Upwork profile, written by the
            client. Nothing here is written by us — check any of it yourself.
          </p>
        </Reveal>

        {/* Aggregate endorsements Upwork surfaces from completed contracts */}
        {reviewHighlights.length > 0 && (
          <Reveal delay={0.08} className="mb-10">
            <div className="mx-auto flex max-w-[760px] flex-wrap items-center justify-center gap-2">
              <span className="mr-1 text-[12px] font-bold uppercase tracking-[0.1em] text-ink-4">
                Clients said
              </span>
              {reviewHighlights.map((h, i) => (
                <motion.span
                  key={h}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.05 * i, ease: EASE }}
                  className="rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold"
                  style={{
                    borderColor: 'var(--line-brand)',
                    background: 'var(--brand-tint)',
                    color: 'var(--brand-deeper)',
                  }}
                >
                  {h}
                </motion.span>
              ))}
            </div>
          </Reveal>
        )}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.div
              key={`${review.project}-${i}`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.65, delay: i * 0.09, ease: EASE }}
            >
              <Spotlight className="surface surface-hover h-full">
                <div className="flex h-full flex-col p-7">
                  <div className="flex items-start justify-between gap-3">
                    {review.rating != null && <Stars rating={review.rating} />}
                    <span className="flex flex-none flex-col items-end gap-1">
                      <span className="flex items-center gap-1.5 text-[11px] font-bold text-ink-4">
                        <FaUpwork size={12} />
                        {review.source}
                      </span>
                      {review.status === 'In progress' && (
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-emerald-700">
                          Live contract
                        </span>
                      )}
                    </span>
                  </div>

                  {review.text ? (
                    <blockquote className="mt-5 flex-1 text-[15px] leading-[1.75] text-ink-2">
                      &ldquo;{review.text}&rdquo;
                    </blockquote>
                  ) : (
                    <p className="mt-5 flex-1 text-[14px] italic leading-[1.7] text-ink-4">
                      Rated by the client, no written feedback left.
                    </p>
                  )}

                  {review.endorsements && review.endorsements.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {review.endorsements.map((e) => (
                        <span
                          key={e}
                          className="rounded-full border border-hairline bg-surface-subtle px-2.5 py-1 text-[11px] font-semibold text-ink-3"
                        >
                          {e}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 border-t border-hairline pt-5">
                    <p className="text-[14px] font-semibold leading-snug text-ink">
                      {review.project}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[12.5px] text-ink-4">
                      {review.freelancer && (
                        <span className="font-medium text-primary-600">
                          {review.freelancer}
                        </span>
                      )}
                      {review.freelancer && review.period && <span>·</span>}
                      {review.period && <span>{review.period}</span>}
                    </p>
                  </div>
                </div>
              </Spotlight>
            </motion.div>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {reviewProfiles.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <FaUpwork size={15} />
                Verify · {p.name}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
