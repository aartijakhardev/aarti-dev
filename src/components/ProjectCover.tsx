'use client';

import Image from 'next/image';

const categoryStyles: Record<string, { gradient: string; icon: JSX.Element }> = {
  'AI Platform': {
    gradient: 'from-violet-600 via-violet-700 to-purple-800',
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-white/30"><circle cx="12" cy="6" r="2.6" fill="currentColor"/><circle cx="6" cy="16" r="2.6" fill="currentColor"/><circle cx="18" cy="16" r="2.6" fill="currentColor"/><path d="M12 8.6 6.3 13.8M12 8.6 17.7 13.8M8 16h8" stroke="currentColor" strokeWidth="1.5"/></svg>,
  },
  'Healthcare SaaS': {
    gradient: 'from-green-600 via-green-700 to-emerald-800',
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-white/30"><rect x="10" y="4" width="4" height="16" rx="1.4" fill="currentColor"/><rect x="4" y="10" width="16" height="4" rx="1.4" fill="currentColor"/></svg>,
  },
  'SaaS Platform': {
    gradient: 'from-blue-600 via-blue-700 to-indigo-800',
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-white/30"><rect x="4" y="5" width="16" height="3.6" rx="1.2" fill="currentColor"/><rect x="4" y="10.2" width="16" height="3.6" rx="1.2" fill="currentColor" opacity=".7"/><rect x="4" y="15.4" width="16" height="3.6" rx="1.2" fill="currentColor" opacity=".4"/></svg>,
  },
  'Enterprise Solution': {
    gradient: 'from-slate-600 via-slate-700 to-gray-800',
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-white/30"><path d="M4 5h16l-6 7v7l-4-2.4V12L4 5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>,
  },
  'Educational Platform': {
    gradient: 'from-indigo-600 via-indigo-700 to-blue-800',
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-white/30"><path d="M12 3L2 8.5l10 5.5 10-5.5L12 3z" fill="currentColor"/><path d="M4 10.5v5l8 4.5 8-4.5v-5" stroke="currentColor" strokeWidth="1.4"/></svg>,
  },
  'School Landing Page': {
    gradient: 'from-cyan-600 via-cyan-700 to-teal-800',
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-white/30"><path d="M12 3L2 8.5l10 5.5 10-5.5L12 3z" fill="currentColor"/><path d="M4 10.5v5l8 4.5 8-4.5v-5" stroke="currentColor" strokeWidth="1.4"/></svg>,
  },
  'E-Commerce': {
    gradient: 'from-orange-600 via-orange-700 to-amber-800',
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-white/30"><circle cx="9" cy="20" r="1.5" fill="currentColor"/><circle cx="18" cy="20" r="1.5" fill="currentColor"/><path d="M3 3h2l3.6 11.4a1.5 1.5 0 0 0 1.4 1h7a1.5 1.5 0 0 0 1.4-1L20 7H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  },
  'Subscription Platform': {
    gradient: 'from-rose-600 via-rose-700 to-pink-800',
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-white/30"><rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M3 10h18" stroke="currentColor" strokeWidth="1.5"/></svg>,
  },
  'Industry Solution': {
    gradient: 'from-teal-600 via-teal-700 to-emerald-800',
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-white/30"><rect x="4" y="4" width="7" height="7" rx="1.6" fill="currentColor"/><rect x="13" y="4" width="7" height="7" rx="1.6" fill="currentColor" opacity=".7"/><rect x="4" y="13" width="7" height="7" rx="1.6" fill="currentColor" opacity=".5"/><rect x="13" y="13" width="7" height="7" rx="1.6" fill="currentColor" opacity=".3"/></svg>,
  },
};

const fallback = categoryStyles['SaaS Platform'];
const PLACEHOLDER = '/serviwo.png';

export default function ProjectCover({
  image,
  title,
  category,
  className = 'h-48',
}: {
  image: string;
  title: string;
  category: string;
  className?: string;
}) {
  const isPlaceholder = image === PLACEHOLDER;

  if (!isPlaceholder) {
    return (
      <Image
        src={image}
        alt={title}
        width={400}
        height={192}
        className={`w-full ${className} object-cover`}
      />
    );
  }

  const style = categoryStyles[category] || fallback;

  return (
    <div className={`w-full ${className} bg-gradient-to-br ${style.gradient} flex items-center justify-center relative overflow-hidden`}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, #000 20%, transparent 72%)',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, #000 20%, transparent 72%)',
        }}
      />
      <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/[.06]" />
      <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-white/[.04]" />
      <div className="relative flex flex-col items-center gap-2">
        {style.icon}
        <span className="text-white/50 text-xs font-semibold tracking-wider uppercase">{category}</span>
      </div>
    </div>
  );
}
