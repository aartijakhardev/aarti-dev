/**
 * The people behind Serviwo.
 *
 * Everything here must be verifiable — a visitor should be able to click
 * through to a real profile and find the same person. Do not add a member
 * who does not exist, and do not inflate a role.
 *
 * Photos: drop a file in /public/team/ and set `photo`. Until a real photo
 * exists, leave `photo` undefined and the card falls back to a designed
 * monogram rather than a broken image or a stock face.
 *
 * `draft: true` keeps an incomplete member out of the rendered section, so a
 * half-filled profile can never reach a visitor by accident.
 */

export interface TeamMember {
  name: string;
  role: string;
  /** One line on what they own day to day. */
  focus: string;
  /** Two or three sentences, written like a person, not a bio generator. */
  bio: string;
  /** Areas of responsibility, shown as a short list. */
  owns: string[];
  skills: string[];
  photo?: string;
  links: {
    linkedin?: string;
    github?: string;
    upwork?: string;
    behance?: string;
    portfolio?: string;
  };
  /** Monogram fallback shown until a photo exists. */
  initials: string;
  accent: 'indigo' | 'blue' | 'violet' | 'teal';
  /** Background motif behind the portrait. */
  motif: 'growth' | 'layers' | 'nodes' | 'flow';
  /** Hide until the details below are confirmed. */
  draft?: boolean;
}

export const team: TeamMember[] = [
  {
    name: 'Ramswarup Jakhar',
    role: 'Founder',
    focus: 'Product strategy, client partnerships and business growth',
    bio: 'Founded Serviwo to build and launch SaaS products. Sets product direction, scopes engagements with clients, and stays involved from the first conversation through to launch — so what gets built matches what the business actually needed.',
    owns: ['Product strategy', 'Client partnerships', 'Business growth'],
    skills: [
      'Product Strategy',
      'SaaS',
      'Business Growth',
      'Digital Transformation',
      'Custom Software',
    ],
    // photo: '/team/ramswarup-jakhar.jpg',
    links: {
      // TODO: add Ramswarup's LinkedIn profile URL.
    },
    initials: 'RJ',
    accent: 'indigo',
    motif: 'growth',
  },
  {
    name: 'Aarti Jakhar',
    role: 'Full Stack Developer',
    focus: 'Enterprise CRM, healthcare SaaS and AI pipelines',
    bio: 'Builds the platform side of Serviwo — multi-tenant architecture, role-based access and the reporting layers that enterprise teams live in. Works end to end, from data model to deployed application.',
    owns: ['Platform architecture', 'Enterprise CRM builds', 'Healthcare SaaS'],
    skills: ['Next.js', 'React', 'Node.js', 'NestJS', 'MongoDB'],
    // photo: '/team/aarti-jakhar.jpg',
    links: {
      linkedin: 'https://in.linkedin.com/in/aarti-jakhar-developer',
      github: 'https://github.com/aartiJakhar',
    },
    initials: 'AJ',
    accent: 'blue',
    motif: 'layers',
  },
  {
    name: 'Kavita Jakhar',
    role: 'AI & Full Stack Developer',
    focus: 'AI integration, SaaS platforms and e-commerce',
    bio: 'Leads the AI work — multi-stage Claude and OpenAI pipelines with deterministic validation, so output can be trusted by the systems downstream. Top Rated on Upwork with a 100% Job Success Score.',
    owns: ['AI & LLM pipelines', 'SaaS platforms', 'E-commerce & payments'],
    skills: ['Claude API', 'OpenAI', 'Next.js', 'TypeScript', 'Supabase'],
    // photo: '/team/kavita-jakhar.jpg',
    links: {
      linkedin: 'https://www.linkedin.com/in/kavita-jakhar-webdeveloper',
      github: 'https://github.com/kavijakhar',
      upwork: 'https://www.upwork.com/freelancers/kavitajakhar',
    },
    initials: 'KJ',
    accent: 'violet',
    motif: 'nodes',
  },
  {
    name: 'Rashmi Rewar',
    role: 'UI/UX Designer',
    focus: 'Product design, design systems and developer handoff',
    bio: 'Owns design end to end — research and wireframes through to design systems and pixel-accurate handoff. Designed this site, plus a SaaS landing page and a shop-management PWA used by 50+ auto-parts shops across India.',
    owns: ['Product UI & UX', 'Design systems', 'Developer handoff'],
    skills: ['Figma', 'Design Systems', 'Prototyping', 'User Research', 'Responsive UI'],
    // photo: '/team/rashmi-rewar.jpg',
    links: {
      linkedin: 'https://www.linkedin.com/in/rashmi-rewar-020064359/',
      behance: 'https://behance.net/rashmirewar',
    },
    initials: 'RR',
    accent: 'teal',
    motif: 'flow',
  },
];

/** Only fully-confirmed members reach the site. */
export const visibleTeam = team.filter((m) => !m.draft);
