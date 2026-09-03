import { projectsData } from './projectsData';

/**
 * Services offered, and the pillar pages they map to.
 *
 * Single source of truth: the homepage services grid, the footer, the service
 * pillar pages and the Organization JSON-LD all read from here, so a service
 * is described the same way everywhere.
 *
 * `slug` drives the flat URL (/ecommerce-development). A service without a
 * slug renders on the homepage but has no page of its own yet.
 */

export type ServiceSlug =
  | 'ecommerce-development'
  | 'crm-development'
  | 'erp-development'
  | 'ai-development'
  | 'custom-software-development';

export interface Service {
  /** Stable key, also used for icon lookup. */
  id: string;
  /** Flat URL segment. Undefined = no pillar page yet. */
  slug?: ServiceSlug;
  /** Short label for the homepage card and nav. */
  title: string;
  /** One line under the title. */
  desc: string;
  /** Bullet list on the homepage card. */
  features: string[];
  /** Which ProjectVisual vignette represents this service. */
  visual: string;
  /** Tailwind gradient, kept for any surface still using it. */
  gradient: string;
  /** Project categories in projectsData that belong to this service. */
  projectCategories: string[];
}

export const services: Service[] = [
  {
    id: 'ecommerce',
    slug: 'ecommerce-development',
    title: 'E-Commerce Development',
    desc: 'Online stores with payment gateways, inventory and order management',
    features: [
      'Product catalogue & search',
      'Stripe, Razorpay & PayPal',
      'Order & inventory management',
      'SEO and mobile-first build',
    ],
    visual: 'storefront',
    gradient: 'from-orange-600 to-orange-700',
    projectCategories: ['E-Commerce', 'Subscription Platform'],
  },
  {
    id: 'crm',
    slug: 'crm-development',
    title: 'CRM Development',
    desc: 'Enterprise CRM systems with visual pipelines and lead automation',
    features: [
      'Visual sales pipeline',
      'Automated lead assignment',
      'Role-based account switching',
      'Custom analytics dashboards',
    ],
    visual: 'kanban',
    gradient: 'from-green-600 to-green-700',
    projectCategories: ['Enterprise Solution'],
  },
  {
    id: 'erp',
    slug: 'erp-development',
    title: 'ERP & Business Systems',
    desc: 'Inventory, billing, POS and operations software built to your workflow',
    features: [
      'Inventory & stock control',
      'GST billing and invoicing',
      'Point-of-sale systems',
      'Multi-branch operations',
    ],
    visual: 'receipt',
    gradient: 'from-amber-600 to-amber-700',
    projectCategories: ['SaaS Platform', 'Industry Solution'],
  },
  {
    id: 'ai',
    slug: 'ai-development',
    title: 'AI & LLM Development',
    desc: 'Production AI pipelines with Claude API, OpenAI and Azure OpenAI',
    features: [
      'Document processing pipelines',
      'Natural language analytics',
      'Structured output parsing',
      'Hybrid AI + deterministic logic',
    ],
    visual: 'pipeline',
    gradient: 'from-violet-600 to-violet-700',
    projectCategories: ['AI Platform'],
  },
  {
    id: 'custom',
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    desc: 'End-to-end web applications and platforms built to your requirements',
    features: [
      'Next.js, React & Node.js',
      'Multi-tenant architecture',
      'Real-time systems',
      'Cloud deployment & CI/CD',
    ],
    visual: 'stack',
    gradient: 'from-blue-600 to-blue-700',
    projectCategories: [
      'Healthcare SaaS',
      'Educational Platform',
      'School Landing Page',
    ],
  },
  {
    id: 'infra',
    // No pillar page — supporting capability rather than a search target.
    title: 'Backend & Infrastructure',
    desc: 'Scalable APIs, job orchestration and cloud deployment',
    features: [
      'REST & GraphQL APIs',
      'Job orchestration and queues',
      'Docker, Redis & databases',
      'CI/CD pipelines',
    ],
    visual: 'infra',
    gradient: 'from-slate-600 to-slate-700',
    projectCategories: [],
  },
];

/** Services that have their own pillar page. */
export const pillarServices = services.filter(
  (s): s is Service & { slug: ServiceSlug } => Boolean(s.slug)
);

export function getService(slug: ServiceSlug) {
  return services.find((s) => s.slug === slug);
}

/**
 * Projects belonging to a service, resolved from projectsData by category.
 * Derived rather than hardcoded so the count can never drift from reality.
 */
export function projectsForService(service: Service) {
  if (service.projectCategories.length === 0) return [];
  return projectsData.filter((p) =>
    service.projectCategories.includes(p.category)
  );
}

export function projectCountForService(service: Service) {
  return projectsForService(service).length;
}
