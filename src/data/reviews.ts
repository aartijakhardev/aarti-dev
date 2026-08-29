/**
 * Client reviews — real ones only.
 *
 * Every entry below is transcribed from a public Upwork profile. Quote text is
 * verbatim, ratings are exactly as displayed, and endorsement tags are the
 * ones the client actually selected.
 *
 * Rules for adding to this file:
 *   1. Copy the feedback text exactly. Never paraphrase or tidy the grammar.
 *   2. Use the rating shown, even when it is not a 5.
 *   3. Only name a client if Upwork shows the name publicly.
 *   4. A contract with a rating but no written feedback is fine — leave `text`
 *      undefined and the card renders the rating alone.
 *
 * The section renders nothing while this array is empty, so the site is never
 * carrying invented social proof.
 */

export interface Review {
  /** The client's feedback, word for word. Omit if they left a rating only. */
  text?: string;
  /** Contract title as it appears on Upwork. */
  project: string;
  /** Score exactly as displayed. */
  rating?: number;
  /** Contract dates, as shown. */
  period?: string;
  /** Endorsement tags the client selected. */
  endorsements?: string[];
  /** Which member of the team held the contract. */
  freelancer?: string;
  /** Upwork shows feedback on live contracts too — say so rather than imply it closed. */
  status?: 'Completed' | 'In progress';
  source: 'Upwork';
}

/** Public profiles these reviews can be verified against. */
export const reviewProfiles: { name: string; url: string }[] = [
  {
    name: 'Aarti Jakhar',
    url: 'https://www.upwork.com/freelancers/~aartijakhar',
  },
  {
    name: 'Kavita Jakhar',
    url: 'https://www.upwork.com/freelancers/kavitajakhar',
  },
];

/** Aggregate endorsement tags Upwork surfaces under "Insights from completed jobs". */
export const reviewHighlights = [
  'Clear Communicator',
  'Committed to Quality',
  'Professional',
  'Solution Oriented',
];

export const reviews: Review[] = [
  {
    text: 'Amazing working with Kavita. Very fast and meticulous developer',
    project: 'Nodejs developer for online management',
    rating: 5.0,
    period: 'Feb 26, 2026 – present · reviewed Jul 2, 2026',
    freelancer: 'Kavita Jakhar',
    status: 'In progress',
    source: 'Upwork',
  },
  {
    text: 'Aarti was responsive, professional, and dedicated throughout the engagement.',
    project: 'AI-Powered Analysis Platform Development',
    rating: 4.0,
    period: 'Jun 17 – Jun 28, 2026',
    endorsements: ['Professional'],
    freelancer: 'Aarti Jakhar',
    status: 'Completed',
    source: 'Upwork',
  },
  {
    text: 'Great job, thank u so much',
    project: 'NextJS Tailwind front end work',
    rating: 5.0,
    period: 'Feb 5 – May 14, 2026',
    endorsements: ['Committed to Quality', 'Solution Oriented', 'Clear Communicator'],
    freelancer: 'Aarti Jakhar',
    status: 'Completed',
    source: 'Upwork',
  },
  {
    // Five stars, no written feedback left by the client.
    project: 'Frontend Developer Needed for Quiz Funnel UI & Design Implementation',
    rating: 5.0,
    period: 'Apr 13 – Apr 16, 2026',
    freelancer: 'Kavita Jakhar',
    status: 'Completed',
    source: 'Upwork',
  },
  {
    // Five stars, no written feedback left by the client.
    project: 'Web developer needed urgently!',
    rating: 5.0,
    period: 'Mar 29 – May 3, 2026',
    freelancer: 'Aarti Jakhar',
    status: 'Completed',
    source: 'Upwork',
  },
];
