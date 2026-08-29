'use client';

import ProjectVisual, { type VisualKind } from './ProjectVisual';

/**
 * Every project cover is a purpose-built interface vignette rather than a
 * screenshot. At card size a real screenshot is unreadable, and 14 of these
 * projects were falling back to the Serviwo logo — which told a visitor
 * nothing at all. A miniature of the actual product tells them instantly.
 */
export default function ProjectCover({
  visual,
  category,
  className = 'h-48',
  active = false,
}: {
  visual?: VisualKind;
  /** Kept for the caption strip and as a fallback when `visual` is unset. */
  category?: string;
  className?: string;
  active?: boolean;
}) {
  const kind = visual ?? categoryFallback(category);

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <ProjectVisual kind={kind} active={active} />
    </div>
  );
}

/** If a project is ever added without a `visual`, pick something sensible. */
function categoryFallback(category?: string): VisualKind {
  switch (category) {
    case 'AI Platform':
      return 'pipeline';
    case 'Healthcare SaaS':
      return 'roster';
    case 'Enterprise Solution':
      return 'kanban';
    case 'Educational Platform':
      return 'attendance';
    case 'School Landing Page':
      return 'website';
    case 'E-Commerce':
      return 'storefront';
    case 'Subscription Platform':
      return 'deals';
    case 'Industry Solution':
      return 'measure';
    default:
      return 'widgets';
  }
}
