'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/** A long, decisive ease-out. Content settles rather than bounces. */
export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ─────────────────────────────── Reveal ─────────────────────────────────── */

/** Standard scroll-in for any block. One curve across the whole site. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ──────────────────────────── Word reveal ───────────────────────────────── */

/**
 * Lifts a headline in word by word with a slight blur — reads as typesetting
 * settling into place rather than a block fading in.
 */
export function RevealWords({
  text,
  className,
  style,
  delay = 0,
}: {
  text: string;
  className?: string;
  style?: CSSProperties;
  delay?: number;
}) {
  const words = text.split(' ');
  return (
    <motion.span
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.04, delayChildren: delay } },
      }}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '0.95em', opacity: 0, filter: 'blur(5px)' },
              visible: {
                y: 0,
                opacity: 1,
                filter: 'blur(0px)',
                transition: { duration: 0.8, ease: EASE },
              },
            }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/* ─────────────────────────────── Counter ────────────────────────────────── */

/**
 * Counts a figure up when it scrolls into view. Honours reduced motion.
 * When the figure lands it drops a ring into the liquid ground beneath it.
 */
export function Counter({
  to,
  suffix = '',
  prefix = '',
  duration = 1500,
  delay = 0,
  className,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  /** Milliseconds to wait before counting, so a row of figures lands in turn. */
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(to);
      return;
    }
    let raf = 0;
    let start: number | null = null;
    const tick = (ts: number) => {
      if (start === null) start = ts + delay;
      const p = Math.min(Math.max((ts - start) / duration, 0), 1);
      setN(Math.round((1 - Math.pow(1 - p, 4)) * to));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      window.dispatchEvent(
        new CustomEvent('liquid:ring', {
          detail: { x: r.left + r.width / 2, y: r.top + r.height / 2, strength: 1.4 },
        })
      );
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, delay]);

  return (
    <span ref={ref} className={`tnum ${className ?? ''}`}>
      {prefix}
      {n}
      {suffix}
    </span>
  );
}

/* ────────────────────────────── Magnetic ────────────────────────────────── */

/** Pulls a control gently toward the cursor. Mouse only. */
export function Magnetic({
  children,
  strength = 0.25,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.4 });

  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className ?? ''}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ────────────────────────────── Spotlight ───────────────────────────────── */

/** A soft brand-tinted light tracking the cursor, so cards feel lit. */
export function Spotlight({
  children,
  className,
  style,
  radius = 420,
  color = 'rgba(14,165,233,0.10)',
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  radius?: number;
  color?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-9999);
  const my = useMotionValue(-9999);
  const [lit, setLit] = useState(false);

  const background = useTransform(
    [mx, my],
    ([px, py]) =>
      `radial-gradient(${radius}px circle at ${px}px ${py}px, ${color}, transparent 70%)`
  );

  return (
    <div
      ref={ref}
      className={`relative ${className ?? ''}`}
      style={style}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
        setLit(true);
      }}
      onPointerLeave={() => setLit(false)}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-500"
        style={{ background, opacity: lit ? 1 : 0 }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

/* ────────────────────────────── Parallax ────────────────────────────────── */

/** Drifts content slightly against the scroll to give a section depth. */
export function Parallax({
  children,
  distance = 40,
  className,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const smooth = useSpring(y, { stiffness: 110, damping: 30, mass: 0.5 });

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: smooth }}>{children}</motion.div>
    </div>
  );
}

/* ──────────────────────────── 3D tilt card ──────────────────────────────── */

/** Subtle perspective tilt toward the cursor. */
export function TiltCard({
  children,
  className,
  max = 6,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 20 });
  const sry = useSpring(ry, { stiffness: 220, damping: 20 });

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * max * 2);
        rx.set(-py * max * 2);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
