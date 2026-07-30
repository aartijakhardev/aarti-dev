'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    step: '01',
    title: 'Discovery',
    description: 'We understand your business goals, technical requirements, and user needs through detailed discussions.',
    gradient: 'from-blue-500 to-blue-600',
    hoverBorder: 'hover:border-blue-500/40',
  },
  {
    step: '02',
    title: 'Architecture',
    description: 'We design the system architecture, data models, and AI pipeline flows before writing any code.',
    gradient: 'from-violet-500 to-violet-600',
    hoverBorder: 'hover:border-violet-500/40',
  },
  {
    step: '03',
    title: 'Development',
    description: 'We build iteratively with regular demos, clean code practices, and thorough testing at every stage.',
    gradient: 'from-green-500 to-green-600',
    hoverBorder: 'hover:border-green-500/40',
  },
  {
    step: '04',
    title: 'Launch & Support',
    description: 'We deploy to production, monitor performance, and provide ongoing support as your platform grows.',
    gradient: 'from-orange-500 to-orange-600',
    hoverBorder: 'hover:border-orange-500/40',
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-gray-900 relative overflow-hidden" style={{ padding: '100px 24px' }}>
      <div className="absolute top-[10%] left-[15%] w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(56,189,248,.08), transparent 60%)' }} />

      <div className="max-w-[1180px] mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-[60px]"
        >
          <span className="inline-block bg-cyan-500/[.12] text-cyan-400 text-xs font-bold tracking-[.06em] uppercase px-4 py-[7px] rounded-full border border-cyan-500/[.24] mb-5">
            How We Work
          </span>
          <h2 className="font-heading font-bold tracking-[-0.025em] text-slate-50 mb-4" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
            From Idea to Production
          </h2>
          <p className="text-[17px] text-slate-400 max-w-[600px] mx-auto">
            A structured process refined across 17 projects to deliver reliable, high-quality software
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-white/[.04] border border-white/[.08] ${item.hoverBorder} rounded-[20px] p-8 hover:-translate-y-1 transition-all duration-200`}
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-[14px] bg-gradient-to-br ${item.gradient} text-white font-heading text-2xl font-bold mb-5`}>
                {item.step}
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-50 mb-3">{item.title}</h3>
              <p className="text-[15px] leading-relaxed text-slate-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
