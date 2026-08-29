'use client';

import { motion } from 'framer-motion';
import { Counter, EASE } from '@/lib/motion';

/**
 * Every figure here is verifiable against work shown elsewhere on this site.
 *
 * Deliberately no satisfaction score or conversion-lift percentage: for a new
 * agency, an unbackable number costs more trust than it buys. Anything added
 * here must be checkable by a visitor.
 */
const stats = [
  {
    value: 17,
    suffix: '',
    label: 'Production projects',
    note: 'Shipped and running',
  },
  {
    value: 500,
    suffix: '+',
    label: 'Users served',
    note: 'On MESH alone',
  },
  {
    value: 3,
    suffix: '',
    label: 'AI pipelines built',
    note: 'Claude & OpenAI, in production',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Job success score',
    note: 'Top Rated on Upwork',
  },
];

export default function TrustStats() {
  return (
    <section className="relative bg-white px-6">
      <motion.div
        initial={{ opacity: 0, y: 44 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mx-auto grid max-w-site -translate-y-[52px] grid-cols-2 gap-y-6 rounded-4xl border border-hairline bg-white/95 px-5 py-10 backdrop-blur-xl md:grid-cols-4"
        style={{ boxShadow: 'var(--shadow-xl)' }}
      >
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`px-4 text-center ${i > 0 ? 'md:border-l md:border-hairline' : ''}`}
          >
            <div
              className="display brand-gradient"
              style={{ fontSize: 'clamp(34px, 4vw, 48px)' }}
            >
              <Counter to={stat.value} suffix={stat.suffix} />
            </div>
            <div className="mt-1.5 text-[14px] font-semibold text-ink">
              {stat.label}
            </div>
            <div className="mt-0.5 text-[12.5px] text-ink-4">{stat.note}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
