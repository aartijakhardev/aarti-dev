'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectVisual, { type VisualKind } from './ProjectVisual';

const experienceRows = [
  {
    tag: 'AI Platform',
    tagBg: 'bg-purple-100 text-purple-700',
    title: 'AI Document Processing Pipeline',
    visual: 'pipeline' as VisualKind,
    description: 'Production SaaS platform with a multi-stage AI pipeline using Claude API. Hybrid architecture where AI extracts structured data and deterministic code validates output — with Hatchet job orchestration and parallel processing.',
    bullets: [
      'Claude API with structured output parsing',
      'Hybrid AI + deterministic validation',
      'Hatchet job orchestration with Redis',
      'Parallel partition processing at scale',
    ],
    bulletColor: 'bg-violet-600',
    cardGradient: 'from-violet-600 to-violet-800',
    statMain: 'Multi-Stage AI',
    statSub: 'Production AI Pipeline · Claude API',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="6" r="2.6" fill="#fff" />
        <circle cx="6" cy="16" r="2.6" fill="#fff" />
        <circle cx="18" cy="16" r="2.6" fill="#fff" />
        <path d="M12 8.6 6.3 13.8M12 8.6 17.7 13.8M8 16h8" stroke="#fff" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    tag: 'Enterprise CRM',
    tagBg: 'bg-blue-100 text-blue-700',
    title: 'CRM for Lead Management',
    visual: 'kanban' as VisualKind,
    description: 'Enterprise-grade CRM with intelligent lead scoring, automated follow-up workflows and a visual sales pipeline — used by sales teams across multiple business units.',
    bullets: [
      'Smart lead tracking & scoring algorithms',
      'Automated follow-up sequences',
      'Visual sales pipeline with drag & drop',
      'Custom analytics dashboards',
    ],
    bulletColor: 'bg-blue-600',
    cardGradient: 'from-blue-600 to-blue-800',
    statMain: 'Multi-Unit',
    statSub: 'Sales teams across business units',
    reversed: true,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M4 5h16l-6 7v7l-4-2.4V12L4 5z" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    tag: 'Healthcare SaaS',
    tagBg: 'bg-green-100 text-green-700',
    title: 'Healthcare Management System',
    visual: 'roster' as VisualKind,
    description: 'A healthcare platform serving 500+ caregivers, with shift reconciliation against real punch events, custom billing logic and digital signature workflows — replacing manual scheduling and invoicing.',
    bullets: [
      'Intelligent shift scheduling system',
      'Automated invoicing & payments',
      'Digital signature workflows',
      'Real-time staff coordination',
    ],
    bulletColor: 'bg-green-600',
    cardGradient: 'from-green-600 to-green-800',
    statMain: '500+ Users',
    statSub: 'Active caregivers on MESH',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="10" y="4" width="4" height="16" rx="1.4" fill="#fff" />
        <rect x="4" y="10" width="16" height="4" rx="1.4" fill="#fff" />
      </svg>
    ),
  },
];

const skills = [
  {
    name: 'AI Pipelines', sub: 'Claude & OpenAI',
    gradient: 'from-violet-500 to-violet-600',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="6" r="2.2" fill="currentColor"/><circle cx="6" cy="16" r="2.2" fill="currentColor"/><circle cx="18" cy="16" r="2.2" fill="currentColor"/><path d="M12 8.2 6.4 14M12 8.2 17.6 14M8 16h8" stroke="currentColor" strokeWidth="1.4"/></svg>,
  },
  {
    name: 'LLM Analytics', sub: 'NL querying',
    gradient: 'from-orange-500 to-orange-600',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="4" y="13" width="3.5" height="7" rx="1" fill="currentColor"/><rect x="10.2" y="9" width="3.5" height="11" rx="1" fill="currentColor"/><rect x="16.4" y="5" width="3.5" height="15" rx="1" fill="currentColor"/></svg>,
  },
  {
    name: 'Database Design', sub: 'Scalable systems',
    gradient: 'from-pink-500 to-pink-600',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="6" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.5"/><path d="M5 6v12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" stroke="currentColor" strokeWidth="1.5"/><path d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" stroke="currentColor" strokeWidth="1.5"/></svg>,
  },
  {
    name: 'Job Orchestration', sub: 'Hatchet & queues',
    gradient: 'from-blue-500 to-blue-600',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="4" y="5.5" width="16" height="14.5" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M4 10h16M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.5"/></svg>,
  },
  {
    name: 'Payment Systems', sub: 'Stripe & gateways',
    gradient: 'from-green-500 to-green-600',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M3 10h18" stroke="currentColor" strokeWidth="1.5"/></svg>,
  },
  {
    name: 'Mobile First', sub: 'Responsive design',
    gradient: 'from-indigo-500 to-indigo-600',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="7" y="3" width="10" height="18" rx="2.4" stroke="currentColor" strokeWidth="1.5"/><path d="M10.5 18h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  },
];

const whyPartner = [
  {
    title: 'Lightning-Fast Delivery',
    desc: 'We respect your time. Projects delivered on schedule, every single time, without compromising on quality or attention to detail.',
    gradient: 'from-primary-400 to-primary-500',
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M13 3 5 13h5l-1 8 8-10h-5l1-8z" fill="#fff"/></svg>,
  },
  {
    title: 'Uncompromising Quality',
    desc: 'Clean, scalable, maintainable code backed by rigorous testing. Your platform performs flawlessly from day one and scales as you grow.',
    gradient: 'from-green-400 to-green-600',
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3l7 3v5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3z" stroke="#fff" strokeWidth="1.7" strokeLinejoin="round"/><path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  },
  {
    title: 'Partnership Beyond Launch',
    desc: 'Your success is our success. We provide dedicated ongoing support, training, and guidance to ensure you thrive.',
    gradient: 'from-violet-400 to-violet-600',
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="8" cy="9" r="2.6" stroke="#fff" strokeWidth="1.6"/><circle cx="16" cy="9" r="2.6" stroke="#fff" strokeWidth="1.6"/><path d="M4 19c0-2.5 1.8-4 4-4s4 1.5 4 4M12 19c0-2.5 1.8-4 4-4s4 1.5 4 4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  },
];

export default function Experience() {
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <section
      id="experience"
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ffffff, #f6f9fc)', padding: '70px 24px 110px' }}
    >
      <div className="absolute top-[6%] -left-[6%] w-[420px] h-[420px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(56,189,248,.10), transparent 62%)' }} />

      <div className="max-w-[1180px] mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-[720px] mx-auto mb-[66px]"
        >
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-bold tracking-[.06em] uppercase px-4 py-[7px] rounded-full mb-5">
            Real-World Experience
          </span>
          <h2 className="font-heading font-bold tracking-[-0.025em] leading-[1.05] mb-[18px]" style={{ fontSize: 'clamp(30px, 4.4vw, 52px)' }}>
            Proven Track Record of Success
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            From AI document processing pipelines to healthcare SaaS platforms, we&apos;ve delivered solutions that drive real business results.
          </p>
        </motion.div>

        {/* Experience Rows */}
        <div className="flex flex-col gap-[22px] mb-[90px]">
          {experienceRows.map((row, i) => (
            <motion.div
              key={row.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              onMouseEnter={() => setHovered(row.title)}
              onMouseLeave={() => setHovered(null)}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white border border-[#e9eef4] rounded-3xl shadow-[0_24px_50px_-34px_rgba(15,23,42,0.28)] transition-shadow duration-500 hover:shadow-[0_34px_64px_-30px_rgba(15,23,42,0.36)]"
              style={{ padding: 'clamp(24px, 3vw, 40px)' }}
            >
              {/* Live vignette of the system itself */}
              <div className={`${row.reversed ? 'md:order-2' : ''} overflow-hidden rounded-[20px] border border-hairline`}>
                <div className="relative h-[196px]">
                  <ProjectVisual kind={row.visual} active={hovered === row.title} />
                </div>
                <div className="flex items-baseline justify-between gap-4 bg-white px-5 py-4">
                  <span className="font-heading text-[22px] font-bold tracking-[-0.02em] text-ink">
                    {row.statMain}
                  </span>
                  <span className="text-right text-[12.5px] leading-tight text-ink-3">
                    {row.statSub}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className={row.reversed ? 'md:order-1' : ''}>
                <span className={`inline-block ${row.tagBg} text-xs font-bold px-3 py-[5px] rounded-full mb-3.5`}>
                  {row.tag}
                </span>
                <h3 className="font-heading font-bold tracking-[-0.02em] mb-3.5" style={{ fontSize: 'clamp(22px, 2.6vw, 30px)' }}>
                  {row.title}
                </h3>
                <p className="text-[15.5px] leading-relaxed text-slate-500 mb-5">{row.description}</p>
                <div className="grid gap-[11px]">
                  {row.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-3">
                      <span className={`w-[7px] h-[7px] rounded-full ${row.bulletColor} flex-none`} />
                      <span className="text-[14.5px] text-slate-700">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-[38px]"
        >
          <h3 className="font-heading font-bold tracking-[-0.02em] mb-2.5" style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>
            Technical Expertise
          </h3>
          <p className="text-base text-slate-500">Technologies and skills we master to deliver exceptional results</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-[100px]">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="surface surface-hover group relative overflow-hidden p-6 text-center"
            >
              {/* Brand wash that rises on hover */}
              <span
                className="pointer-events-none absolute inset-x-0 bottom-0 h-0 transition-all duration-500 group-hover:h-full"
                style={{ background: 'linear-gradient(0deg, var(--brand-tint), transparent)' }}
              />
              <motion.div
                className={`relative mx-auto mb-3 flex h-[46px] w-[46px] items-center justify-center rounded-xl bg-gradient-to-br ${skill.gradient} text-white`}
                whileHover={{ rotate: -6, scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              >
                {skill.icon}
              </motion.div>
              <div className="relative text-[15px] font-bold text-ink">{skill.name}</div>
              <div className="relative mt-[3px] text-[12.5px] text-ink-4">{skill.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Why Partner With Us */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h3
            className="font-heading font-bold tracking-[-0.025em] bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent mb-3"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
          >
            Why Partner With Us?
          </h3>
          <p className="text-lg text-slate-500">Excellence isn&apos;t just a promise — it&apos;s our commitment to every project</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[22px]">
          {whyPartner.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white border border-[#e9eef4] rounded-[20px] p-8 hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-28px_rgba(15,23,42,0.4)] transition-all duration-200"
            >
              <div className={`w-[52px] h-[52px] rounded-[14px] bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-[18px]`}>
                {item.icon}
              </div>
              <h4 className="font-heading text-xl font-bold mb-2.5">{item.title}</h4>
              <p className="text-[15px] leading-relaxed text-slate-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
