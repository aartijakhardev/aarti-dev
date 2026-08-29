'use client';

import { motion } from 'framer-motion';
import { FaUpwork } from 'react-icons/fa6';
import { reviews, reviewSourceUrl } from '@/data/reviews';
import { EASE, Reveal, Spotlight } from '@/lib/motion';

/**
 * Client reviews, sourced from Upwork where they are publicly verifiable.
 *
 * This section renders nothing while `reviews` is empty — the site should show
 * no social proof at all rather than social proof it cannot stand behind.
 */

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill={i < Math.round(rating) ? '#f59e0b' : '#e2e8f0'}
          className="flex-none"
          aria-hidden
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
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
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,.10), transparent 62%)' }}
      />

      <div className="relative mx-auto max-w-site">
        <Reveal className="mb-14 text-center">
          <span className="eyebrow">
            <FaUpwork size={12} />
            Verified on Upwork
          </span>
          <h2
            className="display mt-5 text-ink"
            style={{ fontSize: 'clamp(28px, 4vw, 46px)' }}
          >
            What clients say <span className="brand-gradient">in public</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[17px] leading-relaxed text-ink-3">
            Every review below is on our public Upwork profile, left by a client
            after the contract closed. You can check each one yourself.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.div
              key={`${review.project}-${i}`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
            >
              <Spotlight className="surface surface-hover h-full">
                <div className="flex h-full flex-col p-7">
                  <Stars rating={review.rating} />

                  <blockquote className="mt-5 flex-1 text-[15px] leading-[1.75] text-ink-2">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>

                  <div className="mt-6 flex items-end justify-between gap-4 border-t border-hairline pt-5">
                    <div>
                      {review.author && (
                        <p className="text-[14.5px] font-semibold text-ink">
                          {review.author}
                        </p>
                      )}
                      <p className="text-[13px] font-medium text-primary-600">
                        {review.project}
                      </p>
                    </div>
                    <span className="flex flex-none items-center gap-1.5 text-[11.5px] font-semibold text-ink-4">
                      <FaUpwork size={12} />
                      {review.source}
                    </span>
                  </div>
                </div>
              </Spotlight>
            </motion.div>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 text-center">
          <a
            href={reviewSourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <FaUpwork size={15} />
            Verify on Upwork
          </a>
        </Reveal>
      </div>
    </section>
  );
}
