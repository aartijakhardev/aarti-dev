'use client';

import { motion } from 'framer-motion';
import { visibleTeam } from '@/data/team';

const roles = [
  {
    title: 'Development',
    desc: 'AI pipelines, SaaS platforms and enterprise applications, built end to end',
    gradient: 'from-blue-500 to-blue-600',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="5" width="16" height="3.6" rx="1.2" fill="#fff" />
        <rect x="4" y="10.2" width="16" height="3.6" rx="1.2" fill="#fff" opacity=".72" />
        <rect x="4" y="15.4" width="16" height="3.6" rx="1.2" fill="#fff" opacity=".46" />
      </svg>
    ),
  },
  {
    title: 'Design',
    desc: 'Clean, conversion-focused interfaces designed in-house across web and mobile',
    gradient: 'from-violet-500 to-violet-600',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 20c4.4 0 8-3.6 8-8s-3.6-8-8-8-8 3.6-8 8 3.6 8 8 8z" stroke="#fff" strokeWidth="1.5" />
        <path d="M12 16c2.2 0 4-1.8 4-4s-1.8-4-4-4-4 1.8-4 4 1.8 4 4 4z" stroke="#fff" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="1.5" fill="#fff" />
      </svg>
    ),
  },
  {
    title: 'Management',
    desc: 'Clear communication, daily updates and on-time delivery, owned by the same team',
    gradient: 'from-green-500 to-green-600',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="7" height="7" rx="1.6" fill="#fff" />
        <rect x="13" y="4" width="7" height="7" rx="1.6" fill="#fff" opacity=".72" />
        <rect x="4" y="13" width="7" height="7" rx="1.6" fill="#fff" opacity=".46" />
        <rect x="13" y="13" width="7" height="7" rx="1.6" fill="#fff" opacity=".3" />
      </svg>
    ),
  },
];

const AVATAR_BG: Record<string, string> = {
  indigo: 'bg-indigo-500',
  blue: 'bg-blue-500',
  violet: 'bg-violet-500',
  teal: 'bg-teal-500',
};

/** Sourced from the team data — the count and the faces stay in step. */
const avatars = visibleTeam.map((m) => ({
  letter: m.initials.charAt(0),
  bg: AVATAR_BG[m.accent] ?? 'bg-slate-500',
  name: m.name,
}));

export default function AboutUs() {
  return (
    <section id="about" className="bg-white" style={{ padding: '100px 24px' }}>
      <div className="max-w-[1180px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-primary-100 text-primary-700 text-xs font-bold tracking-[.06em] uppercase px-4 py-[7px] rounded-full mb-5">
              About Serviwo
            </span>
            <h2 className="font-heading font-bold tracking-[-0.025em] leading-[1.08] mb-6" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
              A Small Team That{' '}
              <span className="text-primary-600">Ships Big Products</span>
            </h2>
            <p className="text-[16.5px] text-slate-500 leading-relaxed mb-5">
              {`Serviwo is a software development agency built around a ${visibleTeam.length}-person core team.`} We keep it deliberately small so every project gets senior-level attention from the people actually doing the work — no account layer, no handoff to a junior bench.
            </p>
            <p className="text-[16.5px] text-slate-500 leading-relaxed mb-8">
              Our work ranges from AI document processing pipelines built with Claude API and OpenAI to enterprise CRM systems, healthcare SaaS platforms, and high-performance e-commerce stores. 17 production projects shipped and running.
            </p>

            {/* Avatar Stack */}
            <div className="flex items-center gap-5">
              <div className="flex">
                {avatars.map((av, i) => (
                  <div
                    key={av.name}
                    className={`w-10 h-10 ${av.bg} rounded-full border-[2.5px] border-white flex items-center justify-center text-white text-sm font-bold`}
                    style={{ marginLeft: i > 0 ? '-14px' : 0, zIndex: avatars.length - i }}
                    title={av.name}
                  >
                    {av.letter}
                  </div>
                ))}
              </div>
              <div>
                <p className="font-semibold text-slate-900">{visibleTeam.length}-person core team</p>
                <p className="text-sm text-slate-500">Product, engineering and design</p>
              </div>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-5"
          >
            {roles.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-start gap-5 bg-slate-50 border border-[#e9eef4] rounded-[16px] p-6 hover:shadow-[0_16px_36px_-24px_rgba(15,23,42,0.3)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className={`flex-none w-12 h-12 rounded-[12px] bg-gradient-to-br ${role.gradient} flex items-center justify-center shadow-md`}>
                  {role.icon}
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-slate-900 mb-1">{role.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{role.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
