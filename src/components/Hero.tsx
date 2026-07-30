'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  const handleServicesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        padding: '150px 24px 90px',
        background: 'radial-gradient(1000px 620px at 20% -6%, rgba(2,132,199,.13), transparent 60%), radial-gradient(860px 540px at 90% 8%, rgba(56,189,248,.16), transparent 58%), linear-gradient(180deg, #ffffff 0%, #eef5fb 100%)',
      }}
    >
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(2,132,199,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(2,132,199,.06) 1px, transparent 1px)',
          backgroundSize: '54px 54px',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 60% at 50% 0%, #000 5%, transparent 72%)',
          maskImage: 'radial-gradient(ellipse 90% 60% at 50% 0%, #000 5%, transparent 72%)',
        }}
      />
      {/* Top glow */}
      <div className="absolute top-[-160px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(56,189,248,.12), transparent 60%)' }} />

      <div className="relative max-w-[1180px] mx-auto w-full text-center z-[2]">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 bg-primary-100 border border-primary-600/[.24] text-primary-700 px-4 py-2 pl-3 rounded-full text-[13px] font-semibold tracking-[.01em] mb-[30px] whitespace-nowrap"
        >
          <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulsedot flex-none" />
          AI-Powered Software Development Agency
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-bold leading-[1.02] tracking-[-0.03em] text-slate-900 mb-[26px]"
          style={{ fontSize: 'clamp(38px, 6.6vw, 78px)' }}
        >
          We Build AI Pipelines
          <br />
          <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-primary-400 bg-clip-text text-transparent">
            &amp; Full Stack Platforms
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-[680px] mx-auto mb-10 text-slate-500 leading-relaxed"
          style={{ fontSize: 'clamp(16px, 1.9vw, 20px)' }}
        >
          From AI document processing pipelines and natural language analytics to enterprise CRM, healthcare SaaS, and scalable web platforms. 17 production projects delivered.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap gap-4 justify-center mb-[74px]"
        >
          <Link
            href="/contact"
            className="text-white font-bold text-base px-8 py-4 rounded-full shadow-[0_14px_34px_-10px_rgba(2,132,199,0.55)] hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-10px_rgba(2,132,199,0.7)] transition-all"
            style={{ background: 'linear-gradient(180deg, #0ea5e9, #0284c7)' }}
          >
            Start Your Project
          </Link>
          <a
            href="#services"
            onClick={handleServicesClick}
            className="bg-white text-primary-700 font-semibold text-base px-8 py-4 rounded-full border border-[#cddcea] shadow-[0_6px_18px_-12px_rgba(15,23,42,0.3)] hover:bg-primary-50 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            View Services
          </a>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-[960px] mx-auto text-left">
          {[
            {
              title: 'AI Integration',
              desc: 'Claude API, OpenAI, and Azure OpenAI pipelines with structured output parsing.',
              iconBg: 'bg-violet-100 border-violet-200',
              iconColor: 'text-violet-600',
              delay: 0.15,
              icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="6" r="2.3" fill="currentColor" />
                  <circle cx="6" cy="16" r="2.3" fill="currentColor" />
                  <circle cx="18" cy="16" r="2.3" fill="currentColor" />
                  <path d="M12 8.3 6.3 14M12 8.3 17.7 14M8 16h8" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              ),
            },
            {
              title: 'Full Stack Platforms',
              desc: 'Next.js, React, Node.js, NestJS with MongoDB, PostgreSQL, and Supabase.',
              iconBg: 'bg-blue-100 border-blue-200',
              iconColor: 'text-blue-600',
              delay: 0.25,
              icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="5" width="16" height="3.6" rx="1.2" fill="currentColor" />
                  <rect x="4" y="10.2" width="16" height="3.6" rx="1.2" fill="currentColor" opacity=".72" />
                  <rect x="4" y="15.4" width="16" height="3.6" rx="1.2" fill="currentColor" opacity=".46" />
                </svg>
              ),
            },
            {
              title: 'Production Scale',
              desc: 'Multi-tenant SaaS, microservices, Docker, Redis, and job orchestration.',
              iconBg: 'bg-primary-100 border-primary-200',
              iconColor: 'text-primary-600',
              delay: 0.35,
              icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="13" width="4" height="7" rx="1.2" fill="currentColor" />
                  <rect x="10" y="8.5" width="4" height="11.5" rx="1.2" fill="currentColor" />
                  <rect x="16" y="4.5" width="4" height="15.5" rx="1.2" fill="currentColor" />
                </svg>
              ),
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + card.delay }}
              className="bg-white border border-[#e6eef6] rounded-[18px] p-[26px] shadow-[0_20px_44px_-32px_rgba(15,23,42,0.35)] hover:-translate-y-1.5 hover:border-[#bfe0f5] hover:shadow-[0_30px_54px_-30px_rgba(2,132,199,0.4)] transition-all duration-300"
            >
              <div className={`w-[46px] h-[46px] rounded-xl ${card.iconBg} border ${card.iconColor} flex items-center justify-center mb-4 animate-floaty`} style={{ animationDelay: `${i * 0.5}s` }}>
                {card.icon}
              </div>
              <h3 className="font-heading text-lg font-semibold text-slate-900 mb-2">{card.title}</h3>
              <p className="text-sm leading-[1.55] text-slate-500">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
