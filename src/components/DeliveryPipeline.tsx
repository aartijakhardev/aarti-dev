'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE } from '@/lib/motion';

/**
 * The hero centrepiece: how a Serviwo project runs from kickoff to launch.
 *
 * For a young agency the buying question is never "can you code" — it is
 * "will this actually land". So rather than listing capabilities, this walks
 * a project through five stages, showing what gets produced at each one and
 * the gate it has to clear before anything moves forward.
 *
 * Auto-advances on load, pauses on hover, and every stage is clickable.
 * Content mirrors the Process section further down the page.
 */

type Stage = {
  n: string;
  label: string;
  title: string;
  body: string;
  deliverables: string[];
  gate: string;
};

const STAGES: Stage[] = [
  {
    n: '01',
    label: 'Discovery',
    title: 'We map the problem before proposing a solution.',
    body: 'Your goals, the technical constraints and what your users actually need — turned into a scope with agreed success criteria, so nobody is guessing what "done" means.',
    deliverables: ['Scope & success criteria', 'Technical requirements', 'Delivery plan'],
    gate: 'Agreed with you before any design starts',
  },
  {
    n: '02',
    label: 'Architecture',
    title: 'System design on paper before a line of code.',
    body: 'Data models, service boundaries, access control and AI pipeline flows are designed up front. This is where the expensive mistakes get caught — while they are still cheap.',
    deliverables: ['System architecture', 'Data model', 'Pipeline & API design'],
    gate: 'Reviewed and signed off before build',
  },
  {
    n: '03',
    label: 'Build',
    title: 'Shipped in reviewable slices, with demos throughout.',
    body: 'We build iteratively against the agreed architecture, with clean, typed code and a working demo at every milestone. You see progress continuously, not at the end.',
    deliverables: ['Working increments', 'Regular demos', 'Daily progress updates'],
    gate: 'Every slice demoed before the next begins',
  },
  {
    n: '04',
    label: 'QA & Review',
    title: 'Tested and code-reviewed before it goes near production.',
    body: 'Thorough testing at every stage plus internal code review — the same standard whether it is an AI pipeline, a billing flow or a storefront.',
    deliverables: ['Test coverage', 'Code review', 'Staging verification'],
    gate: 'Nothing ships unverified',
  },
  {
    n: '05',
    label: 'Launch & Support',
    title: 'Deployed, monitored, and supported as you grow.',
    body: 'We deploy to production, watch performance in the real world, and stay on for ongoing support — handing over something your team can actually maintain.',
    deliverables: ['Production deployment', 'Monitoring', 'Ongoing support'],
    gate: 'Documented and handed over properly',
  },
];

const DWELL = 5200;

export default function DeliveryPipeline() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    timer.current = setTimeout(
      () => setActive((n) => (n + 1) % STAGES.length),
      DWELL
    );
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [active, paused, reduced]);

  const select = useCallback((i: number) => setActive(i), []);

  const current = STAGES[active];
  const delivered = active === STAGES.length - 1;
  const progress = ((active + 1) / STAGES.length) * 100;

  return (
    <div
      className="overflow-hidden rounded-4xl border border-hairline bg-white"
      style={{ boxShadow: 'var(--shadow-xl)' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Chrome */}
      <div
        className="flex items-center justify-between border-b border-hairline px-5 py-3.5"
        style={{ background: 'var(--bg-subtle)' }}
      >
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden>
            {['#f87171', '#fbbf24', '#4ade80'].map((c) => (
              <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c, opacity: 0.55 }} />
            ))}
          </span>
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink-4">
            How we deliver
          </span>
        </div>

        <span
          className="flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors duration-500"
          style={{
            background: delivered ? 'rgba(5,150,105,0.10)' : 'var(--brand-tint)',
            color: delivered ? '#059669' : 'var(--brand-deeper)',
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              background: delivered ? '#059669' : 'var(--brand)',
              animation: delivered ? 'none' : 'breathe 1.5s ease-in-out infinite',
            }}
          />
          {delivered ? 'Delivered' : 'In progress'}
        </span>
      </div>

      <div className="grid sm:grid-cols-[168px_1fr]">
        {/* Vertical stepper with a filling spine */}
        <ol
          className="relative flex overflow-x-auto border-b border-hairline sm:block sm:overflow-visible sm:border-b-0 sm:border-r"
          style={{ background: 'linear-gradient(180deg, #fbfdff, #f5fafd)' }}
        >
          {/* Spine track (desktop only) */}
          <span
            className="absolute left-[31px] top-7 hidden w-[2px] sm:block"
            style={{ bottom: 28, background: 'var(--line)' }}
            aria-hidden
          />
          {/* Spine fill */}
          <motion.span
            className="absolute left-[31px] top-7 hidden w-[2px] origin-top sm:block"
            style={{
              background: 'linear-gradient(180deg, var(--brand), var(--brand-deeper))',
              bottom: 28,
            }}
            initial={false}
            animate={{ scaleY: active / (STAGES.length - 1) }}
            transition={{ duration: 0.6, ease: EASE }}
            aria-hidden
          />

          {STAGES.map((stage, i) => {
            const done = i < active;
            const on = i === active;

            return (
              <li key={stage.n} className="relative flex-none sm:flex-auto">
                <button
                  onClick={() => select(i)}
                  aria-current={on ? 'step' : undefined}
                  className="flex w-full items-center gap-3 px-4 py-3.5 text-left sm:px-5"
                >
                  {/* Node */}
                  <span className="relative z-10 flex h-[18px] w-[18px] flex-none items-center justify-center">
                    {on && (
                      <motion.span
                        className="absolute inset-[-6px] rounded-full"
                        style={{ background: 'var(--brand-tint)' }}
                        animate={{ scale: [1, 1.18, 1], opacity: [0.9, 0.4, 0.9] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    )}
                    <span
                      className="relative flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 transition-all duration-500"
                      style={{
                        borderColor: done || on ? 'var(--brand-deep)' : 'var(--line-strong)',
                        background: done
                          ? 'var(--brand-deep)'
                          : on
                            ? '#fff'
                            : '#fff',
                      }}
                    >
                      {done ? (
                        <motion.svg
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </motion.svg>
                      ) : on ? (
                        <span
                          className="h-[7px] w-[7px] rounded-full"
                          style={{ background: 'var(--brand-deep)' }}
                        />
                      ) : null}
                    </span>
                  </span>

                  <span className="min-w-0">
                    <span
                      className="block text-[10px] font-bold tabular-nums tracking-[0.12em] transition-colors duration-300"
                      style={{ color: done || on ? 'var(--brand-deep)' : 'var(--ink-4)' }}
                    >
                      {stage.n}
                    </span>
                    <span
                      className="block whitespace-nowrap text-[13px] font-semibold transition-colors duration-300"
                      style={{ color: on ? 'var(--ink)' : done ? 'var(--ink-2)' : 'var(--ink-4)' }}
                    >
                      {stage.label}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Detail */}
        <div className="relative min-h-[286px] p-6 sm:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.n}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.42, ease: EASE }}
            >
              <h3 className="display text-[clamp(18px,2.1vw,23px)] text-ink">
                {current.title}
              </h3>

              <p className="mt-3.5 text-[14.5px] leading-[1.7] text-ink-2">
                {current.body}
              </p>

              {/* What you actually get */}
              <p className="mt-6 text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink-4">
                What you get
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {current.deliverables.map((d, i) => (
                  <motion.span
                    key={d}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.4, ease: EASE }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-subtle px-3 py-1.5 text-[12px] font-medium text-ink-2"
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--brand-deep)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    {d}
                  </motion.span>
                ))}
              </div>

              {/* The gate — the quality promise for this stage */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-6 flex items-start gap-2.5 rounded-xl border px-3.5 py-3"
                style={{
                  borderColor: 'var(--line-brand)',
                  background: 'var(--brand-tint)',
                }}
              >
                <svg className="mt-px flex-none" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--brand-deeper)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span className="text-[12.5px] font-medium leading-snug" style={{ color: 'var(--brand-ink)' }}>
                  {current.gate}
                </span>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Footer: overall progress */}
      <div className="flex items-center gap-4 border-t border-hairline px-5 py-3.5" style={{ background: 'var(--bg-subtle)' }}>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: 'var(--line)' }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, var(--brand), var(--brand-deeper))' }}
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: EASE }}
          />
        </div>

        <span className="flex-none text-[11px] font-bold tabular-nums text-ink-4">
          {active + 1}/{STAGES.length}
        </span>

        <button
          onClick={() => select(0)}
          className="flex flex-none items-center gap-1.5 rounded-full border border-hairline bg-white px-3 py-1.5 text-[11px] font-semibold text-ink-3 transition-colors duration-300 hover:border-[var(--line-brand)] hover:text-[var(--brand-deeper)]"
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          Replay
        </button>
      </div>
    </div>
  );
}
