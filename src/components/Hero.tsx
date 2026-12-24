'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { EASE, Magnetic, RevealWords } from '@/lib/motion';
import DeliveryPipeline from './DeliveryPipeline';

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[100svh] items-center overflow-hidden"
      style={{
        padding: '132px 24px 84px',
        background:
          'radial-gradient(1000px 620px at 18% -8%, rgba(2,132,199,.12), transparent 60%), radial-gradient(880px 540px at 88% 6%, rgba(56,189,248,.15), transparent 58%), linear-gradient(180deg, #ffffff 0%, #eef5fb 100%)',
      }}
    >
      <div className="grid-lines mask-radial-top absolute inset-0" />
      <div
        className="pointer-events-none absolute left-1/2 top-[-180px] h-[900px] w-[900px] -translate-x-1/2 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(56,189,248,.13), transparent 60%)',
          animation: 'breathe 14s ease-in-out infinite',
        }}
      />

      <div className="relative z-[2] mx-auto w-full max-w-site">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Statement */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="eyebrow"
            >
              <span className="animate-pulsedot h-2 w-2 flex-none rounded-full bg-primary-500" />
              AI &amp; Full Stack Development Agency
            </motion.div>

            <h1
              className="display mt-7 text-ink"
              style={{ fontSize: 'clamp(38px, 5.6vw, 66px)' }}
            >
              <RevealWords text="We build AI pipelines and" />{' '}
              <span className="brand-gradient">
                <RevealWords text="platforms that ship." delay={0.18} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
              className="measure mt-7 text-ink-2"
              style={{ fontSize: 'clamp(16px, 1.7vw, 18.5px)', lineHeight: 1.7 }}
            >
              A small, senior team building AI document pipelines, multi-tenant
              SaaS, enterprise CRM and e-commerce — architecture through
              deployment.{' '}
              <span className="font-semibold text-ink">
                17 production projects delivered.
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Magnetic>
                <Link href="/contact" className="btn-primary shine">
                  Start Your Project
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </Magnetic>

              <Magnetic>
                <Link href="/projects" className="btn-ghost">
                  See Our Work
                </Link>
              </Magnetic>
            </motion.div>

            {/* Quiet trust line — verifiable only */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-7 text-[13.5px] text-ink-3"
            >
              Top Rated on Upwork · 100% Job Success Score · Clients across
              healthcare, retail, education and B2B
            </motion.p>
          </div>

          {/* How we deliver, running */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="lg:col-span-6"
          >
            <DeliveryPipeline />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
