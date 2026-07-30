'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const navLinks = [
    { href: '#experience', label: 'Experience' },
    { href: '#services', label: 'Services' },
    { href: '#projects', label: 'Projects' },
    { href: '#process', label: 'Process' },
    { href: '#about', label: 'About' },
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      router.push('/' + href);
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/[.78] backdrop-blur-2xl border-b border-[#e6ebf2]">
      <div className="max-w-[1180px] mx-auto px-6 h-[66px] flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="/serviwo.png"
            alt="Serviwo"
            width={280}
            height={80}
            className="h-[26px] w-auto"
            priority
          />
        </Link>

        <div className="hidden md:flex items-center gap-[34px]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="text-slate-700 text-[14.5px] font-medium hover:text-primary-600 transition-colors cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/contact"
            className="bg-primary-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-[0_6px_20px_-8px_rgba(2,132,199,0.7)] hover:bg-primary-700 hover:-translate-y-px transition-all"
          >
            Start Your Project
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden inline-flex items-center justify-center w-[42px] h-[42px] rounded-[10px] border border-slate-200 bg-slate-50 text-slate-700"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/[.97] border-t border-[#eef2f7]"
          >
            <div className="flex flex-col gap-1 px-6 py-3 pb-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    handleClick(e, link.href);
                    setIsOpen(false);
                  }}
                  className="text-slate-700 font-medium py-3 cursor-pointer"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 text-center bg-primary-600 text-white font-semibold py-3 rounded-full"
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
