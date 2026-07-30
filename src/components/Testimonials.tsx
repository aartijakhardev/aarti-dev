'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    text: 'The hybrid AI pipeline processes our documents with remarkable accuracy. The combination of AI extraction with deterministic validation gives us confidence in the output quality.',
    author: 'AI Document Pipeline Client',
    role: 'SaaS Platform',
  },
  {
    text: 'MESH transformed how we manage caregiver shifts. The reconciliation engine alone saved us hours of manual work every week, and the real-time updates keep everyone coordinated.',
    author: 'Healthcare Agency Manager',
    role: 'MESH Platform',
  },
  {
    text: 'Our conversion rate improved by 40% after implementing this CRM. The automated lead assignment and visual pipeline changed how our sales team operates.',
    author: 'Sales Director',
    role: 'Enterprise CRM',
  },
  {
    text: 'The POS system handles everything our shop needs. GST calculations, credit tracking, and the bulk import saved us days of manual data entry.',
    author: 'Retail Shop Owner',
    role: 'Stock Management & POS',
  },
  {
    text: 'Being able to query our data in plain English transformed how our team makes decisions. No more waiting for custom reports.',
    author: 'Analytics Platform User',
    role: 'NL Analytics Platform',
  },
  {
    text: 'EduManage transformed our school administration completely. The multi-role system and real-time analytics have increased our efficiency by 60%.',
    author: 'Principal, Modern Academy',
    role: 'EduManage',
  },
];

const StarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#facc15" className="flex-none">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden" style={{ background: '#f6f9fc', padding: '100px 24px' }}>
      <div className="max-w-[1180px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-[60px]"
        >
          <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-bold tracking-[.06em] uppercase px-4 py-[7px] rounded-full mb-5">
            Client Feedback
          </span>
          <h2 className="font-heading font-bold tracking-[-0.025em] leading-[1.05] mb-4" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
            What Our Clients Say
          </h2>
          <p className="text-lg text-slate-500">
            Real feedback from real projects across AI, SaaS, healthcare, and enterprise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white border border-[#e9eef4] rounded-[20px] p-8 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)] transition-all duration-200"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <StarIcon key={j} />
                ))}
              </div>
              <p className="text-[15px] leading-relaxed text-slate-600 mb-6 italic">
                &ldquo;{item.text}&rdquo;
              </p>
              <div className="border-t border-[#eef2f7] pt-4">
                <p className="font-semibold text-slate-900 text-[15px]">{item.author}</p>
                <p className="text-sm text-primary-600">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
