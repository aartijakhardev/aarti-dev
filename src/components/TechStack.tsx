'use client';

import { motion } from 'framer-motion';
import {
  techs,
  techCategories as categories,
  catStyles,
  type TechCategory,
} from '@/data/tech';



export default function TechStack() {
  return (
    <section className="bg-gray-900 py-[100px] px-6 relative overflow-hidden">
      <div className="absolute -top-[120px] -right-[80px] w-[520px] h-[520px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(56,189,248,.10), transparent 62%)' }} />

      <div className="max-w-[1080px] mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-11"
        >
          <h2 className="font-heading font-bold tracking-[-0.025em] text-slate-50 mb-3.5" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
            Technologies We Work With
          </h2>
          <p className="text-[17px] text-slate-400 max-w-[560px] mx-auto">
            Production-tested tools and frameworks powering all 17 of our projects
          </p>
        </motion.div>

        {/* Category legend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-[18px] mb-11"
        >
          {categories.map((c) => (
            <span key={c.label} className={`inline-flex items-center gap-2 text-[13px] font-semibold ${c.textColor}`}>
              <span className={`w-2.5 h-2.5 rounded-full ${c.dotColor}`} />
              {c.label}
            </span>
          ))}
        </motion.div>

        {/* Tech pills */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 max-w-[880px] mx-auto"
        >
          {techs.map((tech) => (
            <span
              key={tech.name}
              className={`px-5 py-2.5 rounded-full text-[14.5px] font-semibold border hover:-translate-y-[3px] transition-transform duration-200 ${catStyles[tech.cat]}`}
            >
              {tech.name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
