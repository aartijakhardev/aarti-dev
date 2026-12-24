'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { EASE } from '@/lib/motion';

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
    <nav className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div
        className="mx-auto max-w-site overflow-hidden rounded-2xl transition-all duration-500"
        style={{
          background: lifted ? 'rgba(8,20,40,0.42)' : 'rgba(8,20,40,0.22)',
          backdropFilter: 'blur(22px) saturate(180%)',
          WebkitBackdropFilter: 'blur(22px) saturate(180%)',
          border: '1px solid ' + (lifted ? 'rgba(125,211,252,0.22)' : 'rgba(125,211,252,0.12)'),
          boxShadow: lifted ? '0 18px 44px -24px rgba(0,0,0,0.85)' : '0 12px 34px -26px rgba(0,0,0,0.6)',
        }}
      >
        <div className="flex h-[66px] items-center justify-between px-5 sm:px-7">
          <Link href="/" className="flex items-center" aria-label="Serviwo home">
            <Image
              src="/serviwo.png"
              alt="Serviwo"
              width={280}
              height={80}
              className="h-[34px] w-auto"
              priority
            />
          </Link>

          {/* Desktop */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const on = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className="relative cursor-pointer px-3.5 py-2 text-[14.5px] font-medium transition-colors duration-300"
                  style={{ color: on ? 'var(--brand-deeper)' : 'var(--ink-2)' }}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'var(--brand-tint)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}

            <Link
              href="/contact"
              className="ml-3 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_-10px_rgba(2,132,199,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-[0_14px_30px_-10px_rgba(2,132,199,0.9)]"
            >
              Start Your Project
            </Link>
          </div>

          {/* Mobile trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-hairline-strong bg-white text-ink-2 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {isOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {/* Reading progress */}
        <motion.div
          className="h-[2px] origin-left"
          style={{
            scaleX: progress,
            background: 'linear-gradient(90deg, var(--brand-deeper), var(--brand))',
          }}
        />
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="mt-2 overflow-hidden rounded-2xl border border-hairline bg-white/[.98] backdrop-blur-xl md:hidden"
          >
            <div className="px-6 py-3 pb-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.35, ease: EASE }}
                  className="flex cursor-pointer items-baseline gap-4 border-b border-hairline py-4 last:border-b-0"
                >
                  <span className="w-5 font-mono text-[11px] tabular-nums text-ink-4">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[16px] font-medium text-ink">{link.label}</span>
                </motion.a>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-5 block rounded-full bg-primary-600 py-3.5 text-center font-semibold text-white"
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
