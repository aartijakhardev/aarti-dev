/**
 * The delivery process — shared by the hero pipeline widget, the Process
 * section, and every service pillar page.
 *
 * The two components previously held their own near-duplicate copies with
 * different field names, so the wording had already started to drift. One
 * shape now serves both:
 *
 *   label       short name for steppers and tabs
 *   headline    the one-line claim
 *   description the paragraph
 *   gets        what the client actually receives
 *   gate        the quality gate this stage must clear
 *
 * The gates are the differentiator, so they must read identically everywhere.
 */

export interface Stage {
  n: string;
  label: string;
  headline: string;
  description: string;
  gets: string[];
  gate: string;
  from: string;
  to: string;
  glow: string;
}

export const stages: Stage[] = [
  {
    n: '01',
    label: 'Discovery',
    headline: 'We map the problem before proposing a solution.',
    description:
      'We understand your business goals, technical requirements, and user needs through detailed discussions — then turn them into a scope with agreed success criteria, so nobody is guessing what “done” means.',
    gets: ['Scope & success criteria', 'Technical requirements', 'Delivery plan'],
    gate: 'Agreed with you before any design starts',
    from: '#38bdf8',
    to: '#0369a1',
    glow: 'rgba(56,189,248,0.30)',
  },
  {
    n: '02',
    label: 'Architecture',
    headline: 'System design on paper before a line of code.',
    description:
      'We design the system architecture, data models and AI pipeline flows before writing any code. This is where the expensive mistakes get caught — while they are still cheap to fix.',
    gets: ['System architecture', 'Data model', 'Pipeline & API design'],
    gate: 'Reviewed and signed off before build',
    from: '#a78bfa',
    to: '#6d28d9',
    glow: 'rgba(167,139,250,0.30)',
  },
  {
    n: '03',
    label: 'Development',
    headline: 'Shipped in reviewable slices, with demos throughout.',
    description:
      'We build iteratively with regular demos and clean code practices, shipping in reviewable slices. You see progress continuously, not in one drop at the end.',
    gets: ['Working increments', 'Regular demos', 'Daily progress updates'],
    gate: 'Every slice demoed before the next begins',
    from: '#34d399',
    to: '#047857',
    glow: 'rgba(52,211,153,0.30)',
  },
  {
    n: '04',
    label: 'QA & Review',
    headline: 'Tested and code-reviewed before it goes near production.',
    description:
      'Thorough testing at every stage plus internal code review — the same standard whether it is an AI pipeline, a billing flow or a storefront.',
    gets: ['Test coverage', 'Code review', 'Staging verification'],
    gate: 'Nothing ships unverified',
    from: '#fbbf24',
    to: '#b45309',
    glow: 'rgba(251,191,36,0.28)',
  },
  {
    n: '05',
    label: 'Launch & Support',
    headline: 'Deployed, monitored, and supported as you grow.',
    description:
      'We deploy to production, monitor performance, and provide ongoing support as your platform grows — handing over something your team can actually maintain.',
    gets: ['Production deployment', 'Monitoring', 'Ongoing support'],
    gate: 'Documented and handed over properly',
    from: '#fb923c',
    to: '#c2410c',
    glow: 'rgba(251,146,60,0.30)',
  },
];
