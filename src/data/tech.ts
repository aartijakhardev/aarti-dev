/**
 * Technology stack, shared between the homepage TechStack section and the
 * service pillar pages.
 *
 * Each entry carries the service ids it is relevant to, so a pillar page can
 * show only the stack that actually applies to it rather than the full list.
 */

export type TechCategory =
  | 'frontend'
  | 'backend'
  | 'ai'
  | 'database'
  | 'infra'
  | 'integration';

export interface Tech {
  name: string;
  cat: TechCategory;
  /** Service ids from services.ts this technology is used for. */
  services: string[];
}

export const techCategories: {
  key: TechCategory;
  label: string;
  dotColor: string;
  textColor: string;
}[] = [
  { key: 'ai', label: 'AI', dotColor: 'bg-violet-500', textColor: 'text-violet-300' },
  { key: 'frontend', label: 'Frontend', dotColor: 'bg-blue-500', textColor: 'text-blue-300' },
  { key: 'backend', label: 'Backend', dotColor: 'bg-green-500', textColor: 'text-green-300' },
  { key: 'database', label: 'Database', dotColor: 'bg-orange-500', textColor: 'text-orange-300' },
  { key: 'infra', label: 'Infrastructure', dotColor: 'bg-slate-400', textColor: 'text-slate-300' },
  { key: 'integration', label: 'Integration', dotColor: 'bg-pink-500', textColor: 'text-pink-300' },
];

export const catStyles: Record<TechCategory, string> = {
  frontend: 'bg-blue-500/[.14] text-blue-300 border-blue-500/[.32]',
  backend: 'bg-green-500/[.14] text-green-300 border-green-500/[.32]',
  ai: 'bg-violet-500/[.14] text-violet-300 border-violet-500/[.34]',
  database: 'bg-orange-500/[.14] text-orange-300 border-orange-500/[.32]',
  infra: 'bg-slate-400/[.14] text-slate-300 border-slate-400/[.28]',
  integration: 'bg-pink-500/[.14] text-pink-300 border-pink-500/[.32]',
};

const ALL = ['ecommerce', 'crm', 'erp', 'ai', 'custom', 'infra'];

export const techs: Tech[] = [
  { name: 'Next.js', cat: 'frontend', services: ALL },
  { name: 'React', cat: 'frontend', services: ALL },
  { name: 'TypeScript', cat: 'frontend', services: ALL },
  { name: 'Tailwind CSS', cat: 'frontend', services: ['ecommerce', 'crm', 'custom'] },
  { name: 'Node.js', cat: 'backend', services: ALL },
  { name: 'NestJS', cat: 'backend', services: ['crm', 'erp', 'custom', 'infra'] },
  { name: 'Claude API', cat: 'ai', services: ['ai'] },
  { name: 'OpenAI', cat: 'ai', services: ['ai'] },
  { name: 'Azure OpenAI', cat: 'ai', services: ['ai'] },
  { name: 'MongoDB', cat: 'database', services: ALL },
  { name: 'PostgreSQL', cat: 'database', services: ['ai', 'crm', 'erp', 'custom'] },
  { name: 'Supabase', cat: 'database', services: ['ai', 'custom'] },
  { name: 'Redis', cat: 'infra', services: ['ai', 'erp', 'custom', 'infra'] },
  { name: 'Docker', cat: 'infra', services: ['ai', 'custom', 'infra'] },
  { name: 'Hatchet', cat: 'infra', services: ['ai', 'infra'] },
  { name: 'Stripe', cat: 'integration', services: ['ecommerce', 'erp', 'custom'] },
  { name: 'Razorpay', cat: 'integration', services: ['ecommerce', 'erp'] },
  { name: 'Socket.IO', cat: 'integration', services: ['crm', 'custom'] },
  { name: 'WebRTC', cat: 'integration', services: ['custom'] },
];

/** Stack relevant to one service, for use on a pillar page. */
export function techsForService(serviceId: string) {
  return techs.filter((t) => t.services.includes(serviceId));
}
