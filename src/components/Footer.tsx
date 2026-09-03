'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { FaGithub, FaLinkedin, FaUpwork, FaBehance } from 'react-icons/fa6';
import { visibleTeam } from '@/data/team';
import { pillarServices } from '@/data/services';

const QUICK_LINKS = [
  { href: '#experience', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#process', label: 'Process' },
  { href: '#team', label: 'Team' },
  { href: '#about', label: 'About' },
];

const LINK_ICONS = {
  linkedin: FaLinkedin,
  github: FaGithub,
  upwork: FaUpwork,
  behance: FaBehance,
  portfolio: FaGithub,
} as const;

export default function Footer() {
  const router = useRouter();
  const pathname = usePathname();

  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const scrollTo = () =>
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (pathname !== '/') {
      router.push('/' + href);
      setTimeout(scrollTo, 320);
    } else {
      scrollTo();
    }
  };

  return (
    <footer
      className="relative overflow-hidden text-white"
      style={{
        background:
          'radial-gradient(800px 400px at 12% 0%, #14263c 0%, transparent 58%), linear-gradient(180deg, #0b1626 0%, #070f1c 100%)',
      }}
    >
      {/* Hairline of brand light along the top edge */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(56,189,248,.55) 30%, rgba(125,211,252,.35) 55%, transparent)',
        }}
      />
      <div className="grid-lines-dark absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-site px-6 pb-10 pt-[72px]">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Identity */}
          <div className="lg:col-span-4">
            <Image
              src="/amazing.png"
              alt="Serviwo"
              width={280}
              height={80}
              className="h-[26px] w-auto"
            />
            <p className="measure mt-5 text-[15px] leading-relaxed text-slate-400">
              Software development agency building AI document processing
              pipelines, LLM integrations, enterprise CRM, healthcare SaaS and
              full stack web platforms.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[14px] font-bold text-[#0b1626] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Start your project
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>

          {/* Services — pillar pages. Internal links from every page on the
              site, which is what actually passes authority to them. */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Services
            </h4>
            <ul className="mt-5 space-y-3">
              {pillarServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${s.slug}`}
                    className="text-[15px] text-slate-400 transition-colors hover:text-sky-300"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigate */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Navigate
            </h4>
            <ul className="mt-5 space-y-3">
              <li>
                <Link href="/" className="text-[15px] text-slate-400 transition-colors hover:text-sky-300">
                  Home
                </Link>
              </li>
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => handleHashClick(e, l.href)}
                    className="cursor-pointer text-[15px] text-slate-400 transition-colors hover:text-sky-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-[15px] text-slate-400 transition-colors hover:text-sky-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Contact
            </h4>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href="mailto:aarti.jakhar.dev@gmail.com"
                  className="group flex items-start gap-3 text-[14.5px] text-slate-400 transition-colors hover:text-sky-300"
                >
                  <svg className="mt-0.5 flex-none" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                  <span className="break-all">aarti.jakhar.dev@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+917877265097"
                  className="flex items-center gap-3 text-[14.5px] text-slate-400 transition-colors hover:text-sky-300"
                >
                  <svg className="flex-none" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.81.36 1.61.68 2.38a2 2 0 0 1-.45 2.11L8.09 9.45a16 16 0 0 0 6 6l1.24-1.24a2 2 0 0 1 2.11-.45c.77.32 1.57.55 2.38.68A2 2 0 0 1 22 16.92z" />
                  </svg>
                  +91 7877 265097
                </a>
              </li>
              <li className="flex items-center gap-2.5 pt-1 text-[13.5px] text-slate-500">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Taking new projects
              </li>
            </ul>
          </div>

          {/* The team, sourced from one place */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
              The team
            </h4>
            <ul className="mt-5 space-y-4">
              {visibleTeam.map((m) => {
                const links = (Object.keys(LINK_ICONS) as (keyof typeof LINK_ICONS)[])
                  .filter((k) => m.links[k])
                  .map((k) => ({ key: k, href: m.links[k] as string, Icon: LINK_ICONS[k] }));

                return (
                  <li key={m.name}>
                    <p className="text-[14.5px] font-semibold text-slate-200">{m.name}</p>
                    <p className="mt-0.5 text-[12.5px] text-slate-500">{m.role}</p>
                    <div className="mt-2 flex gap-1.5">
                      {links.map(({ key, href, Icon }) => (
                        <a
                          key={key}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${m.name} on ${key}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/12 bg-white/[.06] text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-300"
                        >
                          <Icon size={12} />
                        </a>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-[13.5px] text-slate-500">
            © {new Date().getFullYear()} Serviwo. All rights reserved.
          </p>
          <p className="text-[13px] text-slate-600">
            AI pipelines · SaaS platforms · Enterprise systems · Commerce
          </p>
        </div>
      </div>
    </footer>
  );
}
