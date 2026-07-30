'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CTA() {
  return (
    <section style={{ background: '#f6f9fc', padding: '0 24px 100px' }}>
      <div
        className="max-w-[1180px] mx-auto relative overflow-hidden rounded-[32px]"
        style={{
          background: 'radial-gradient(900px 500px at 30% -10%, rgba(56,189,248,.22), transparent 60%), linear-gradient(135deg, #0c4a6e, #075985, #0369a1)',
          padding: 'clamp(48px, 6vw, 90px) clamp(24px, 4vw, 60px)',
        }}
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, #000 20%, transparent 72%)',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, #000 20%, transparent 72%)',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative text-center text-white"
        >
          <h2 className="font-heading font-bold tracking-[-0.025em] mb-5" style={{ fontSize: 'clamp(28px, 4.4vw, 48px)' }}>
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-lg text-white/80 max-w-[700px] mx-auto mb-9 leading-relaxed">
            Your business deserves technology that drives growth, not complexity. Partner with a team that has helped organizations across industries transform operational challenges into competitive advantages.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary-700 font-bold text-base px-10 py-4 rounded-full shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-14px_rgba(0,0,0,0.55)] transition-all"
          >
            Request a Consultation
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
