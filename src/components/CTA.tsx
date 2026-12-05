'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { EASE, Magnetic, Reveal } from '@/lib/motion';
import { site } from '@/data/site';

/**
 * Closing call to action.
 *
 * The previous version was a headline and a single button on a flat blue
 * block — a dead end that asked the visitor to start from a blank form. This
 * asks the one question that qualifies an enquiry ("what do you need?") and
 * carries the answer into the contact form via ?type=, so the message arrives
 * already scoped.
 */

const OPTIONS = [
  {
    key: 'ai-pipeline',
    label: 'AI & LLM pipeline',
    hint: 'Document processing, analytics, structured extraction',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="6" r="2.3" fill="currentColor" />
        <circle cx="6" cy="16" r="2.3" fill="currentColor" />
        <circle cx="18" cy="16" r="2.3" fill="currentColor" />
        <path d="M12 8.3 6.3 14M12 8.3 17.7 14M8 16h8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    key: 'saas',
    label: 'SaaS platform',
    hint: 'Multi-tenant, RBAC, billing, real-time',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="5" width="16" height="3.6" rx="1.2" fill="currentColor" />
        <rect x="4" y="10.2" width="16" height="3.6" rx="1.2" fill="currentColor" opacity=".7" />
        <rect x="4" y="15.4" width="16" height="3.6" rx="1.2" fill="currentColor" opacity=".45" />
      </svg>
    ),
  },
  {
    key: 'crm',
    label: 'CRM or internal tools',
    hint: 'Pipelines, dashboards, reporting, automation',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M4 5h16l-6 7v7l-4-2.4V12L4 5z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    key: 'commerce',
    label: 'E-commerce or POS',
    hint: 'Storefronts, payments, inventory, GST billing',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="20" r="1.5" fill="currentColor" />
        <circle cx="18" cy="20" r="1.5" fill="currentColor" />
        <path d="M3 3h2l3.6 11.4a1.5 1.5 0 0 0 1.4 1h7a1.5 1.5 0 0 0 1.4-1L20 7H7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const ASSURANCES = [
  'Reply within one business day',
  'A call before any estimate',
  'An honest no if it is not a fit',
];

export default function CTA() {
  const [picked, setPicked] = useState<string | null>(null);
  const href = picked ? `/contact?type=${picked}` : '/contact';

  return (
    <section className="relative px-6 pb-[clamp(72px,9vw,118px)]" style={{ background: 'var(--bg-subtle)' }}>
      <div
        className="relative mx-auto max-w-site overflow-hidden rounded-[32px]"
        style={{
          background:
            'radial-gradient(900px 520px at 22% -10%, rgba(56,189,248,.30), transparent 58%), radial-gradient(700px 420px at 92% 108%, rgba(124,58,237,.24), transparent 56%), linear-gradient(135deg, #0c4a6e, #075985 55%, #0369a1)',
          padding: 'clamp(36px, 5vw, 64px)',
        }}
      >
        {/* Depth */}
        <div className="grid-lines-dark absolute inset-0" />
        <motion.div
          className="pointer-events-none absolute -left-24 top-[-20%] h-[420px] w-[420px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(125,211,252,.22), transparent 62%)' }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Pitch */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow eyebrow-dark">Start a project</span>
              <h2
                className="display mt-5 text-white"
                style={{ fontSize: 'clamp(30px, 4vw, 46px)' }}
              >
                Tell us what you&apos;re{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: 'linear-gradient(100deg, #bae6fd, #7dd3fc 55%, #38bdf8)' }}
                >
                  trying to build
                </span>
              </h2>
              <p className="mt-5 text-[16.5px] leading-relaxed text-sky-100/70">
                Pick the closest fit and we&apos;ll pick it up from there — or
                just write to us directly. Either way you talk to the engineers
                who would do the work.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-3">
                {ASSURANCES.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-[14.5px] text-sky-50/85">
                    <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-white/15">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Direct routes, for people who never fill in forms */}
            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-wrap gap-2.5 border-t border-white/12 pt-7">
                <a
                  href={site.emailHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[.08] px-4 py-2.5 text-[13.5px] font-medium text-sky-50 transition-colors duration-300 hover:bg-white/[.16]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                  {site.email}
                </a>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[.08] px-4 py-2.5 text-[13.5px] font-medium text-sky-50 transition-colors duration-300 hover:bg-white/[.16]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.81.36 1.61.68 2.38a2 2 0 0 1-.45 2.11L8.09 9.45a16 16 0 0 0 6 6l1.24-1.24a2 2 0 0 1 2.11-.45c.77.32 1.57.55 2.38.68A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {site.phone}
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[.08] px-4 py-2.5 text-[13.5px] font-medium text-sky-50 transition-colors duration-300 hover:bg-white/[.16]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.25 8.24a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 10.4c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01a.92.92 0 0 0-.67.31c-.23.25-.88.86-.88 2.1 0 1.23.9 2.42 1.03 2.59.12.17 1.76 2.69 4.27 3.77.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          {/* Picker */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <p className="mb-4 text-[10.5px] font-bold uppercase tracking-[0.14em] text-sky-200/70">
                What do you need?
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {OPTIONS.map((o, i) => {
                  const on = picked === o.key;
                  return (
                    <motion.button
                      key={o.key}
                      onClick={() => setPicked(on ? null : o.key)}
                      aria-pressed={on}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.55, delay: 0.06 * i, ease: EASE }}
                      whileHover={{ y: -3 }}
                      className="group relative overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-300"
                      style={{
                        borderColor: on ? 'rgba(125,211,252,0.6)' : 'rgba(255,255,255,0.12)',
                        background: on ? 'rgba(125,211,252,0.14)' : 'rgba(255,255,255,0.055)',
                      }}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className="flex h-10 w-10 flex-none items-center justify-center rounded-xl transition-colors duration-300"
                          style={{
                            background: on ? '#7dd3fc' : 'rgba(255,255,255,0.10)',
                            color: on ? '#0c4a6e' : '#bae6fd',
                          }}
                        >
                          {o.icon}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[15px] font-semibold text-white">
                            {o.label}
                          </span>
                          <span className="mt-1 block text-[12.5px] leading-snug text-sky-100/60">
                            {o.hint}
                          </span>
                        </span>
                      </div>

                      {/* Selected tick */}
                      <motion.span
                        className="absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full bg-sky-300"
                        initial={false}
                        animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                      >
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#0c4a6e" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </motion.span>
                    </motion.button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Magnetic>
                  <Link
                    href={href}
                    className="shine inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-[15px] font-bold text-[#0c4a6e] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    {picked ? 'Continue' : 'Request a consultation'}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </Magnetic>

                <motion.span
                  initial={false}
                  animate={{ opacity: picked ? 1 : 0.55 }}
                  className="text-[13px] text-sky-100/70"
                >
                  {picked
                    ? 'We’ll know what you’re after before you write a word.'
                    : 'Optional — you can just send a message.'}
                </motion.span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
