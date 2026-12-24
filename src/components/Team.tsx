'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaUpwork } from 'react-icons/fa6';
import { FaBehance } from 'react-icons/fa6';
import { HiOutlineGlobeAlt } from 'react-icons/hi2';
import { visibleTeam, type TeamMember } from '@/data/team';
import { EASE, Reveal, Spotlight } from '@/lib/motion';

const ACCENTS: Record<
  TeamMember['accent'],
  { from: string; to: string; solid: string; tint: string; soft: string }
> = {
  indigo: {
    from: '#818cf8',
    to: '#4338ca',
    solid: '#4f46e5',
    tint: 'rgba(79,70,229,0.10)',
    soft: 'rgba(99,102,241,0.12)',
  },
  blue: {
    from: '#38bdf8',
    to: '#0369a1',
    solid: '#0284c7',
    tint: 'rgba(2,132,199,0.10)',
    soft: 'rgba(14,165,233,0.12)',
  },
  violet: {
    from: '#a78bfa',
    to: '#6d28d9',
    solid: '#7c3aed',
    tint: 'rgba(124,58,237,0.10)',
    soft: 'rgba(124,58,237,0.12)',
  },
  teal: {
    from: '#2dd4bf',
    to: '#0f766e',
    solid: '#0d9488',
    tint: 'rgba(13,148,136,0.10)',
    soft: 'rgba(20,184,166,0.13)',
  },
};

const LINK_META = {
  linkedin: { icon: FaLinkedin, label: 'LinkedIn' },
  github: { icon: FaGithub, label: 'GitHub' },
  upwork: { icon: FaUpwork, label: 'Upwork' },
  behance: { icon: FaBehance, label: 'Behance' },
  portfolio: { icon: HiOutlineGlobeAlt, label: 'Portfolio' },
} as const;

/* ── Signature motifs ────────────────────────────────────────────────────── */

/**
 * An abstract pattern behind each portrait, chosen to match what that person
 * builds — layers for platform work, connected nodes for AI, a flowing line
 * for delivery. Ties the team section to the vignette language used across
 * the rest of the site instead of leaving a flat colour block.
 */
function Motif({ motif, active }: { motif: TeamMember['motif']; active: boolean }) {
  if (motif === 'growth') {
    const bars = [30, 46, 34, 60, 74];
    return (
      <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        {bars.map((h, i) => (
          <motion.rect
            key={i}
            x={26 + i * 32}
            width="16"
            rx="4"
            fill="#fff"
            initial={{ height: 0, y: 82 }}
            whileInView={{ height: h, y: 82 - h }}
            viewport={{ once: true }}
            animate={active ? { opacity: [0.45, 0.85, 0.45] } : { opacity: 0.6 }}
            transition={
              active
                ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.18 }
                : { duration: 0.6, delay: 0.1 + i * 0.08 }
            }
          />
        ))}
        <motion.path
          d="M30 58 62 44 94 52 126 30 158 18"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: 'easeInOut' }}
        />
      </svg>
    );
  }

  if (motif === 'nodes') {
    const nodes = [
      { cx: 60, cy: 26 },
      { cx: 30, cy: 66 },
      { cx: 92, cy: 62 },
      { cx: 140, cy: 30 },
      { cx: 170, cy: 68 },
    ];
    return (
      <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <g stroke="#fff" strokeWidth="1" opacity="0.35">
          <path d="M60 26 30 66M60 26 92 62M92 62 140 30M140 30 170 68" fill="none" />
        </g>
        {nodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r="4"
            fill="#fff"
            opacity={0.75}
            animate={active ? { opacity: [0.35, 0.95, 0.35] } : {}}
            transition={
              active
                ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.28 }
                : { duration: 0.4 }
            }
          />
        ))}
      </svg>
    );
  }

  if (motif === 'layers') {
    return (
      <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        {[0, 1, 2].map((i) => (
          <motion.rect
            key={i}
            x={26 + i * 10}
            y={22 + i * 20}
            width={148 - i * 20}
            height="12"
            rx="6"
            fill="#fff"
            opacity={0.5 - i * 0.13}
            animate={active ? { x: [26 + i * 10, 34 + i * 10, 26 + i * 10] } : {}}
            transition={
              active
                ? { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.22 }
                : { duration: 0.4 }
            }
          />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
      <motion.path
        d="M0 72 C 40 72, 44 30, 82 30 S 128 66, 158 44 200 20 200 20"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />
      {[40, 100, 160].map((cx, i) => (
        <motion.circle
          key={cx}
          cx={cx}
          cy={i === 0 ? 54 : i === 1 ? 34 : 44}
          r="4"
          fill="#fff"
          opacity={0.75}
          animate={active ? { opacity: [0.35, 0.95, 0.35] } : {}}
          transition={
            active
              ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }
              : { duration: 0.4 }
          }
        />
      ))}
    </svg>
  );
}

/* ── Card ────────────────────────────────────────────────────────────────── */

function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  const [active, setActive] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const a = ACCENTS[member.accent];

  const links = (Object.keys(LINK_META) as (keyof typeof LINK_META)[])
    .filter((k) => member.links[k])
    .map((k) => ({ key: k, href: member.links[k] as string, ...LINK_META[k] }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.75, delay: index * 0.13, ease: EASE }}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      <Spotlight className="surface surface-hover h-full overflow-hidden" color={a.tint}>
        {/* Motif band */}
        <div
          className="relative h-[112px] overflow-hidden"
          style={{ background: `linear-gradient(140deg, ${a.from}, ${a.to})` }}
        >
          <div
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.10) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />
          <Motif motif={member.motif} active={active} />

          <span className="absolute right-4 top-3.5 text-[11px] font-bold tabular-nums tracking-[0.14em] text-white/55">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Portrait — overlaps the band, the way a real profile card does */}
        <div className="relative px-6">
          <motion.div
            className="absolute -top-[42px] left-6"
            animate={active ? { y: -4 } : { y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div
              className="flex h-[84px] w-[84px] items-center justify-center overflow-hidden rounded-2xl border-[3px] border-white"
              style={{
                background: member.photo ? '#fff' : `linear-gradient(145deg, ${a.from}, ${a.to})`,
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              {member.photo ? (
                <Image
                  src={member.photo}
                  alt={member.name}
                  width={168}
                  height={168}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <span className="font-heading text-[30px] font-bold tracking-[-0.03em] text-white">
                  {member.initials}
                </span>
              )}
            </div>
          </motion.div>

          {/* Links sit opposite the portrait */}
          <div className="flex justify-end gap-1.5 pt-3.5">
            {links.map((l) => {
              const Icon = l.icon;
              return (
                <a
                  key={l.key}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on ${l.label}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-transparent text-ink-3 transition-all duration-300 hover:-translate-y-0.5"
                  style={{ boxShadow: 'var(--shadow-xs)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = a.solid;
                    e.currentTarget.style.borderColor = a.solid;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--ink-3)';
                    e.currentTarget.style.borderColor = 'var(--line)';
                  }}
                >
                  <Icon size={14} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="px-6 pb-6 pt-5">
          <h3 className="font-heading text-[20px] font-bold tracking-[-0.02em] text-ink">
            {member.name}
          </h3>
          <p className="mt-0.5 text-[14px] font-medium text-ink-3">{member.role}</p>

          <p
            className="mt-4 rounded-lg px-3 py-2 text-[13px] font-semibold leading-snug"
            style={{ background: a.soft, color: `color-mix(in srgb, ${a.solid} 62%, var(--ink))` }}
          >
            {member.focus}
          </p>

          <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-2">{member.bio}</p>

          {/* Owns */}
          <ul className="mt-5 space-y-2">
            {member.owns.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.18 + i * 0.07, duration: 0.45, ease: EASE }}
                className="flex items-center gap-2.5 text-[13.5px] text-ink-2"
              >
                <span className="h-1.5 w-1.5 flex-none rounded-full" style={{ background: a.solid }} />
                {item}
              </motion.li>
            ))}
          </ul>

          {/* Stack — collapsed by default, so the card stays scannable */}
          <button
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="mt-5 flex w-full items-center justify-between border-t border-hairline pt-4 text-[12px] font-bold uppercase tracking-[0.1em] text-ink-4 transition-colors duration-300 hover:text-ink-2"
          >
            Stack
            <motion.svg
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </motion.svg>
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.38, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap gap-1.5 pt-4">
                  {member.skills.map((s, i) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.04 }}
                      className="rounded-full border border-hairline bg-surface-subtle px-2.5 py-1 text-[11.5px] font-medium text-ink-3"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Spotlight>
    </motion.div>
  );
}

/* ── Section ─────────────────────────────────────────────────────────────── */

export default function Team() {
  if (visibleTeam.length === 0) return null;

  return (
    <section id="team" className="section-y relative overflow-hidden px-6">
      <div
        className="pointer-events-none absolute right-[-10%] top-[8%] h-[540px] w-[540px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,.11), transparent 62%)' }}
      />
      <div
        className="pointer-events-none absolute bottom-[6%] left-[-8%] h-[420px] w-[420px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,.07), transparent 64%)' }}
      />

      <div className="relative mx-auto max-w-site">
        <Reveal className="mb-14 text-center">
          <span className="eyebrow">
            {visibleTeam.length} engineer{visibleTeam.length === 1 ? '' : 's'} · no middle layer
          </span>
          <h2 className="display mt-5 text-ink" style={{ fontSize: 'clamp(28px, 4vw, 46px)' }}>
            The people who&apos;ll actually{' '}
            <span className="brand-gradient">build it</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[17px] leading-relaxed text-ink-3">
            Serviwo is deliberately small. You work directly with the engineers
            writing the code — no account layer, no handoff to a junior team.
          </p>
        </Reveal>

        <div
          className={`mx-auto grid gap-6 ${
            visibleTeam.length >= 3
              ? 'md:grid-cols-2 lg:grid-cols-3'
              : 'max-w-[840px] md:grid-cols-2'
          }`}
        >
          {visibleTeam.map((member, i) => (
            <MemberCard key={member.name} member={member} index={i} />
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mx-auto mt-10 flex max-w-[860px] flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-full border border-hairline bg-surface-subtle px-8 py-5">
            {[
              'Direct access to every engineer',
              'No account managers',
              'Daily progress updates',
            ].map((item) => (
              <span key={item} className="flex items-center gap-2 text-[13.5px] font-medium text-ink-2">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--brand-deep)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
