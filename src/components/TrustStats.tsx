'use client';

import { motion } from 'framer-motion';

const stats = [
  { number: '17', label: 'Production Projects' },
  { number: '500+', label: 'Users Served' },
  { number: '3', label: 'AI Pipelines Built' },
  { number: '98%', label: 'Client Satisfaction' },
];

export default function TrustStats() {
  return (
    <section className="bg-white px-6 relative">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.7 }}
        className="max-w-[1180px] mx-auto -translate-y-[46px] bg-white border border-[#e6ebf2] rounded-[22px] shadow-[0_30px_60px_-30px_rgba(15,23,42,0.22)] py-9 px-5 grid grid-cols-2 md:grid-cols-4 gap-3"
      >
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`text-center py-2 px-3 ${i > 0 ? 'md:border-l md:border-[#eef2f7]' : ''}`}
          >
            <div
              className="font-heading font-bold tracking-[-0.02em] bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent"
              style={{ fontSize: 'clamp(34px, 4vw, 48px)' }}
            >
              {stat.number}
            </div>
            <div className="text-sm text-slate-500 font-medium mt-1">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
