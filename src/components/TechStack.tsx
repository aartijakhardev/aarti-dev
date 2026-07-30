'use client';

import { motion } from 'framer-motion';

const categories = [
  { label: 'AI', dotColor: 'bg-violet-500', textColor: 'text-violet-300' },
  { label: 'Frontend', dotColor: 'bg-blue-500', textColor: 'text-blue-300' },
  { label: 'Backend', dotColor: 'bg-green-500', textColor: 'text-green-300' },
  { label: 'Database', dotColor: 'bg-orange-500', textColor: 'text-orange-300' },
  { label: 'Infrastructure', dotColor: 'bg-slate-400', textColor: 'text-slate-300' },
  { label: 'Integration', dotColor: 'bg-pink-500', textColor: 'text-pink-300' },
];

type TechCategory = 'frontend' | 'backend' | 'ai' | 'database' | 'infra' | 'integration';

const techs: { name: string; cat: TechCategory }[] = [
  { name: 'Next.js', cat: 'frontend' },
  { name: 'React', cat: 'frontend' },
  { name: 'TypeScript', cat: 'frontend' },
  { name: 'Tailwind CSS', cat: 'frontend' },
  { name: 'Node.js', cat: 'backend' },
  { name: 'NestJS', cat: 'backend' },
  { name: 'Claude API', cat: 'ai' },
  { name: 'OpenAI', cat: 'ai' },
  { name: 'Azure OpenAI', cat: 'ai' },
  { name: 'MongoDB', cat: 'database' },
  { name: 'PostgreSQL', cat: 'database' },
  { name: 'Supabase', cat: 'database' },
  { name: 'Redis', cat: 'infra' },
  { name: 'Docker', cat: 'infra' },
  { name: 'Hatchet', cat: 'infra' },
  { name: 'Stripe', cat: 'integration' },
  { name: 'Socket.IO', cat: 'integration' },
  { name: 'WebRTC', cat: 'integration' },
];

const catStyles: Record<TechCategory, string> = {
  frontend: 'bg-blue-500/[.14] text-blue-300 border-blue-500/[.32]',
  backend: 'bg-green-500/[.14] text-green-300 border-green-500/[.32]',
  ai: 'bg-violet-500/[.14] text-violet-300 border-violet-500/[.34]',
  database: 'bg-orange-500/[.14] text-orange-300 border-orange-500/[.32]',
  infra: 'bg-slate-400/[.14] text-slate-300 border-slate-400/[.28]',
  integration: 'bg-pink-500/[.14] text-pink-300 border-pink-500/[.32]',
};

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
