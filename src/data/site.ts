/**
 * Site-wide constants and homepage hero copy.
 *
 * Anything repeated across pages — the canonical URL, contact details, the
 * headline claims — lives here so it can never drift between the homepage,
 * the pillar pages, the footer and the structured data.
 */

export const site = {
  name: 'Serviwo',
  url: 'https://www.serviwo.com',
  /** Kept separate: metadataBase and canonical must agree on the www form. */
  domain: 'serviwo.com',
  tagline: 'AI & Full Stack Development Agency',
  email: 'hello@serviwo.com',
  emailHref: 'mailto:hello@serviwo.com',
  phone: '+91 78520 81962',
  phoneHref: 'tel:+917852081962',
  whatsapp: 'https://wa.me/917852081962',
  /** City is used in page copy. No LocalBusiness schema until a verified
   *  Google Business Profile exists — publishing unverified NAP data is
   *  worse than publishing none. */
  city: 'Jaipur',
  region: 'Rajasthan',
  country: 'India',
} as const;

/** Verifiable figures only. Anything added here must be checkable. */
export const proof = {
  projectsDelivered: 17,
  usersServed: '500+',
  aiPipelines: 3,
  jobSuccess: '100%',
} as const;

export const hero = {
  eyebrow: 'AI & Full Stack Development Agency',
  headline: 'We build AI pipelines and',
  headlineAccent: 'platforms that ship.',
  subhead:
    'A small, senior team building AI document pipelines, multi-tenant SaaS, enterprise CRM and e-commerce — architecture through deployment.',
  proofLine: '17 production projects delivered.',
  primaryCta: { label: 'Start Your Project', href: '/contact' },
  secondaryCta: { label: 'See Our Work', href: '/projects' },
  trustLine:
    'Top Rated on Upwork · 100% Job Success Score · Clients across healthcare, retail, education and B2B',
} as const;

/** What every engagement includes, reused on each pillar page. */
export const guarantees = [
  'Direct access to the engineers building it',
  'Daily progress updates, no chasing',
  'Clean, documented, maintainable code',
  'Support after launch, not just delivery',
] as const;
