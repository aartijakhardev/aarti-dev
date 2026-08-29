'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { EASE, Reveal } from '@/lib/motion';

/**
 * How we work, as an expanding timeline rather than four static boxes.
 *
 * The stages mirror the hero's delivery pipeline — one canonical process,
 * shown compactly up top and in full here. Each stage carries what it
 * produces and the gate it has to clear, because "we're professional" means
 * nothing next to a specific commitment.
 *
 * Auto-advances, pauses on hover, and every stage is clickable. Collapses to
 * a stacked accordion below `lg`.
 */

type Stage = {
  n: string;
  title: string;
  description: string;
  gets: string[];
  gate: string;
  from: string;
  to: string;
  glow: string;
};

const STAGES: Stage[] = [
  {
    n: '01',
    title: 'Discovery',
    description:
      'We understand your business goals, technical requirements, and user needs through detailed discussions — then turn them into a scope with agreed success criteria, so nobody is guessing what “done” means.',
    gets: ['Scope & success criteria', 'Technical requirements', 'Delivery plan'],
    gate: 'Agreed with you before any design starts',
    from: '#38bdf8',
    to: '#0369a1',
    glow: 'rgba(56,189,248,0.30)',
  },
  {
    n: '02',
    title: 'Architecture',
    description:
      'We design the system architecture, data models and AI pipeline flows before writing any code. This is where the expensive mistakes get caught — while they are still cheap to fix.',
    gets: ['System architecture', 'Data model', 'Pipeline & API design'],
    gate: 'Reviewed and signed off before build',
    from: '#a78bfa',
    to: '#6d28d9',
    glow: 'rgba(167,139,250,0.30)',
  },
  {
    n: '03',
    title: 'Development',
    description:
      'We build iteratively with regular demos and clean code practices, shipping in reviewable slices. You see progress continuously, not in one drop at the end.',
    gets: ['Working increments', 'Regular demos', 'Daily progress updates'],
    gate: 'Every slice demoed before the next begins',
    from: '#34d399',
    to: '#047857',
    glow: 'rgba(52,211,153,0.30)',
  },
  {
    n: '04',
    title: 'QA & Review',
    description:
      'Thorough testing at every stage plus internal code review — the same standard whether it is an AI pipeline, a billing flow or a storefront.',
    gets: ['Test coverage', 'Code review', 'Staging verification'],
    gate: 'Nothing ships unverified',
    from: '#fbbf24',
    to: '#b45309',
    glow: 'rgba(251,191,36,0.28)',
  },
  {
    n: '05',
    title: 'Launch & Support',
    description:
      'We deploy to production, monitor performance, and provide ongoing support as your platform grows — handing over something your team can actually maintain.',
    gets: ['Production deployment', 'Monitoring', 'Ongoing support'],
    gate: 'Documented and handed over properly',
    from: '#fb923c',
    to: '#c2410c',
    glow: 'rgba(251,146,60,0.30)',
  },
];

const DWELL = 5600;

/**
 * The desktop and mobile layouts are structurally different, not just
 * restyled: desktop distributes width between panels with flex-grow, mobile
 * is a plain stacked accordion. Relying on responsive utilities alone meant
 * desktop-only flex sizing (`flex-basis:0`, `h-full`) leaking into a column
 * container, which collapsed every panel to zero height.
 */
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return isDesktop;
}

export default function Process() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isDesktop = useIsDesktop();

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    timer.current = setTimeout(() => setActive((n) => (n + 1) % STAGES.length), DWELL);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [active, paused, reduced]);

  const current = STAGES[active];

  return (
    <section
      id="process"
      className="section-y relative overflow-hidden px-6"
      style={{
        background:
          'radial-gradient(900px 520px at 15% 0%, #16283f 0%, transparent 55%), radial-gradient(760px 460px at 88% 12%, #1b2b46 0%, transparent 52%), linear-gradient(180deg, #0b1626 0%, #070f1c 100%)',
      }}
    >
      {/* Depth layers */}
      <div className="grid-lines-dark mask-radial-top absolute inset-0" />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[-140px] h-[560px] w-[900px] -translate-x-1/2 rounded-full"
        animate={{ background: `radial-gradient(circle, ${current.glow}, transparent 62%)` }}
        transition={{ duration: 1.1, ease: EASE }}
        style={{ filter: 'blur(24px)', opacity: 0.55 }}
      />

      <div className="relative mx-auto max-w-site">
        <Reveal className="mb-14 text-center">
          <span className="eyebrow eyebrow-dark">How we work</span>
          <h2
            className="display mt-5 text-white"
            style={{ fontSize: 'clamp(30px, 4.4vw, 52px)' }}
          >
            From idea to{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(100deg, #7dd3fc, #38bdf8 50%, #0ea5e9)' }}
            >
              production
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-[640px] text-[17px] leading-relaxed text-slate-400">
            A structured process refined across 17 projects. Every stage has a
            defined output and a gate it must clear before the next one starts.
          </p>
        </Reveal>

        {/* Progress rail */}
        <Reveal delay={0.08}>
          <div className="relative mx-auto mb-10 max-w-[860px] px-2">
            <div className="absolute inset-x-2 top-[9px] h-[2px] rounded-full bg-white/10" />
            <motion.div
              className="absolute left-2 top-[9px] h-[2px] rounded-full"
              style={{ background: 'linear-gradient(90deg, #38bdf8, #0ea5e9)' }}
              initial={false}
              animate={{ width: `calc(${(active / (STAGES.length - 1)) * 100}% - 0px)` }}
              transition={{ duration: 0.7, ease: EASE }}
            />

            <div className="relative flex justify-between">
              {STAGES.map((s, i) => {
                const done = i <= active;
                return (
                  <button
                    key={s.n}
                    onClick={() => setActive(i)}
                    className="group flex flex-col items-center gap-2.5"
                    aria-label={`Stage ${s.n}: ${s.title}`}
                    aria-current={i === active ? 'step' : undefined}
                  >
                    <span className="relative flex h-5 w-5 items-center justify-center">
                      {i === active && (
                        <motion.span
                          className="absolute inset-[-7px] rounded-full"
                          style={{ background: s.glow }}
                          animate={{ scale: [1, 1.25, 1], opacity: [0.8, 0.3, 0.8] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      )}
                      <span
                        className="relative h-[11px] w-[11px] rounded-full border-2 transition-all duration-500"
                        style={{
                          borderColor: done ? '#38bdf8' : 'rgba(255,255,255,0.28)',
                          background: done ? '#38bdf8' : 'transparent',
                        }}
                      />
                    </span>
                    <span
                      className="hidden text-[11.5px] font-semibold transition-colors duration-300 sm:block"
                      style={{ color: i === active ? '#fff' : 'rgba(148,163,184,0.75)' }}
                    >
                      {s.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Expanding accordion */}
        <Reveal delay={0.12}>
          <div
            className={
              isDesktop ? 'flex h-[352px] flex-row gap-3' : 'flex flex-col gap-3'
            }
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {STAGES.map((s, i) => {
              const on = i === active;
              return (
                <motion.div
                  key={s.n}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  animate={isDesktop ? { flexGrow: on ? 4.2 : 1 } : { flexGrow: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="relative cursor-pointer overflow-hidden rounded-3xl border transition-colors duration-500"
                  style={{
                    flexBasis: isDesktop ? 0 : 'auto',
                    minWidth: 0,
                    borderColor: on ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.07)',
                    background: on
                      ? 'rgba(255,255,255,0.055)'
                      : 'rgba(255,255,255,0.022)',
                    boxShadow: on ? `0 30px 70px -34px ${s.glow}` : 'none',
                  }}
                >
                  {/* Accent edge */}
                  <motion.span
                    className="absolute inset-x-0 top-0 h-[3px]"
                    style={{ background: `linear-gradient(90deg, ${s.from}, ${s.to})` }}
                    initial={false}
                    animate={{ opacity: on ? 1 : 0.3 }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Auto-advance bar */}
                  {on && !paused && !reduced && (
                    <motion.span
                      key={`bar-${active}`}
                      className="absolute bottom-0 left-0 h-[2px]"
                      style={{ background: `linear-gradient(90deg, ${s.from}, ${s.to})` }}
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: DWELL / 1000, ease: 'linear' }}
                    />
                  )}

                  <div className={isDesktop ? 'flex h-full flex-col p-7' : 'flex flex-col p-6'}>
                    {/* Numeral */}
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-11 w-11 flex-none items-center justify-center rounded-xl font-heading text-[17px] font-bold text-white transition-all duration-500"
                        style={{
                          background: on
                            ? `linear-gradient(140deg, ${s.from}, ${s.to})`
                            : 'rgba(255,255,255,0.07)',
                        }}
                      >
                        {s.n}
                      </span>

                      {/* Title shows inline on mobile always, on desktop only when open */}
                      <h3
                        className={
                          'flex-1 font-heading text-[19px] font-bold tracking-[-0.02em] text-white ' +
                          (on ? 'lg:block' : 'lg:hidden')
                        }
                      >
                        {s.title}
                      </h3>

                      {/* Mobile-only expand indicator */}
                      <motion.svg
                        className="flex-none text-slate-400 lg:hidden"
                        animate={{ rotate: on ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </motion.svg>
                    </div>

                    {/* Vertical title for collapsed desktop panels */}
                    {!on && isDesktop && (
                      <div className="mt-6 flex flex-1">
                        <span
                          className="font-heading text-[15px] font-bold tracking-[0.02em] text-slate-400"
                          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        >
                          {s.title}
                        </span>
                      </div>
                    )}

                    <AnimatePresence mode="wait">
                      {on && (
                        <motion.div
                          key={s.n}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.4, delay: 0.12, ease: EASE }}
                          className="mt-5 flex flex-1 flex-col lg:min-w-[260px]"
                        >
                          <p className="measure text-[14.5px] leading-[1.75] text-slate-300">
                            {s.description}
                          </p>

                          <p className="mt-5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500">
                            What you get
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {s.gets.map((g, gi) => (
                              <motion.span
                                key={g}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.22 + gi * 0.07, duration: 0.4 }}
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[.06] px-3 py-1.5 text-[12px] font-medium text-slate-200"
                              >
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={s.from} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M20 6 9 17l-5-5" />
                                </svg>
                                {g}
                              </motion.span>
                            ))}
                          </div>

                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.42, duration: 0.5 }}
                            className="mt-auto flex items-start gap-2.5 rounded-xl border border-white/12 bg-white/[.05] px-3.5 py-3"
                          >
                            <svg className="mt-px flex-none" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={s.from} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                            <span className="text-[12.5px] font-medium leading-snug text-slate-200">
                              {s.gate}
                            </span>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Reveal>

        {/* Close */}
        <Reveal delay={0.16} className="mt-12 text-center">
          <p className="text-[15px] text-slate-400">
            Every project runs this way, whatever its size — the gates do not get skipped.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-[15px] font-bold text-[#0b1626] transition-transform duration-300 hover:-translate-y-0.5"
          >
            Start with a discovery call
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
