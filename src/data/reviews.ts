/**
 * Client reviews — real ones only.
 *
 * These come from Upwork, where they are publicly verifiable. Paste each
 * review exactly as the client wrote it. Do not paraphrase, do not round a
 * rating up, and do not add a review that is not on a real profile.
 *
 * The section renders nothing at all while this array is empty, so the site
 * is never carrying invented social proof.
 *
 * How to fill this in:
 *   1. Open the Upwork profile → Work History.
 *   2. Copy the feedback text verbatim into `text`.
 *   3. Use whatever attribution Upwork shows publicly. If the client name is
 *      private, keep the job title — never invent a name or company.
 *   4. Set `rating` to the score actually shown (e.g. 5 or 4.9).
 */

export interface Review {
  /** The client's feedback, word for word. */
  text: string;
  /** Job title as it appears on the contract. */
  project: string;
  /** Public client name if shown, otherwise leave undefined. */
  author?: string;
  /** Score exactly as displayed. */
  rating: number;
  /** Where it can be independently checked. */
  source: 'Upwork';
  /** Link to the profile or contract, if public. */
  url?: string;
}

/** Public profile the reviews can be verified against. */
export const reviewSourceUrl = 'https://www.upwork.com/freelancers/kavitajakhar';

export const reviews: Review[] = [
  // Paste real Upwork reviews here, e.g.
  // {
  //   text: 'Exactly what the client wrote, unedited.',
  //   project: 'AI Document Processing Pipeline',
  //   rating: 5,
  //   source: 'Upwork',
  // },
];
