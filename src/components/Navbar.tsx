'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { EASE } from '@/lib/motion';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { href: '#experience', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#team', label: 'Team' },
  { href: '#about', label: 'About' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const [active, setActive] = useState('');
  const [hovered, setHovered] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 40,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track which section the reader is actually in
  useEffect(() => {
    if (pathname !== '/') {
      setActive('');
      return;
    }
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive('#' + visible.target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.2, 0.5] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  // Lock scroll behind the mobile sheet
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    setIsOpen(false);

    const scrollTo = () =>
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (pathname !== '/') {
      router.push('/' + href);
      // Give the route a beat to mount before scrolling
      setTimeout(scrollTo, 320);
    } else {
      scrollTo();
    }
  };

  return (
    // A floating glass bar: inset from the edges, fully rounded, see-through.
    // The wrapper ignores the pointer so the page stays clickable beside it.
    <nav className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className="pointer-events-auto relative mx-auto max-w-site overflow-hidden rounded-full transition-all duration-500"
        style={{
          background: lifted || isOpen ? 'var(--nav-bg-lifted)' : 'var(--nav-bg)',
          backdropFilter: 'blur(18px) saturate(140%)',
          WebkitBackdropFilter: 'blur(18px) saturate(140%)',
          border: '1px solid ' + (lifted ? 'var(--line-strong)' : 'var(--card-line)'),
          boxShadow:
            'inset 0 1px 0 var(--nav-sheen)' + (lifted ? ', var(--nav-shadow)' : ''),
        }}
      >
        <div className="flex h-[60px] items-center justify-between gap-3 pl-5 pr-2.5 md:grid md:grid-cols-[1fr_auto_1fr] md:pl-6">
          <Link
            href="/"
            className="flex items-center justify-self-start transition-opacity duration-300 hover:opacity-80"
            aria-label="Serviwo home"
          >
            <Image
              src="/serviwo-logo.png"
              alt="Serviwo"
              width={280}
              height={80}
              className="h-[26px] w-auto"
              priority
            />
          </Link>

          {/* Desktop links — one segmented group, centred in the bar */}
          <div
            className="hidden items-center gap-0.5 rounded-full border border-hairline p-1 md:flex"
            style={{ background: 'var(--bg-subtle)' }}
            onMouseLeave={() => setHovered(null)}
          >
            {navLinks.map((link) => {
              const on = active === link.href;
              const over = hovered === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  onMouseEnter={() => setHovered(link.href)}
                  onFocus={() => setHovered(link.href)}
                  onBlur={() => setHovered(null)}
                  aria-current={on ? 'true' : undefined}
                  className="relative cursor-pointer rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-300"
                  style={{ color: on ? 'var(--brand-deeper)' : over ? 'var(--ink)' : 'var(--ink-2)' }}
                >
                  {/* Follows the pointer */}
                  {over && !on && (
                    <motion.span
                      layoutId="nav-hover"
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'var(--bg-muted)' }}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  {/* Marks the section being read */}
                  {on && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: 'var(--brand-tint)',
                        boxShadow: 'inset 0 0 0 1px var(--line-brand)',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-self-end gap-2">
            <ThemeToggle />

            <Link
              href="/contact"
              className="btn-clear group hidden h-10 items-center gap-2.5 rounded-full pl-5 pr-1.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 lg:inline-flex"
            >
              Start Your Project
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full"
                style={{ background: 'var(--brand-tint)' }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>

            {/* Mobile trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-strong bg-transparent text-ink-2 transition-colors duration-300 hover:border-[var(--line-brand)] hover:text-[var(--brand-deeper)] md:hidden"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {isOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Reading progress — a hairline of brand light along the bar's foot */}
        <motion.div
          className="absolute inset-x-7 bottom-0 h-[2px] origin-left rounded-full"
          style={{
            scaleX: progress,
            background: 'linear-gradient(90deg, var(--brand-deeper), var(--brand))',
          }}
        />
      </div>

      {/* Mobile sheet — its own floating card under the bar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="pointer-events-auto mx-auto mt-2 max-w-site origin-top overflow-hidden rounded-[26px] border border-hairline-strong backdrop-blur-xl md:hidden"
            style={{ background: 'var(--sheet)', boxShadow: 'var(--nav-shadow)' }}
          >
            <div className="px-5 pb-5 pt-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.35, ease: EASE }}
                  className="flex cursor-pointer items-center gap-4 border-b border-hairline py-4 last:border-b-0"
                >
                  <span className="w-5 font-mono text-[11px] tabular-nums text-ink-4">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className="flex-1 text-[16px] font-medium"
                    style={{ color: active === link.href ? 'var(--brand-deeper)' : 'var(--ink)' }}
                  >
                    {link.label}
                  </span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-ink-4"
                    aria-hidden
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </motion.a>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="btn-clear mt-4 block rounded-full py-3.5 text-center font-semibold"
              >
                Start Your Project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
