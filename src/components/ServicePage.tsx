import Link from 'next/link';
import { getService, projectsForService } from '@/data/services';
import { techsForService } from '@/data/tech';
import { stages } from '@/data/process';
import { site, guarantees } from '@/data/site';
import type { Pillar } from '@/data/pillars';

/**
 * Shared layout for the service pillar pages.
 *
 * Deliberately a server component with no client JS: these pages exist to be
 * crawled and to rank, so every word is in the initial HTML and nothing waits
 * on hydration. Styling reuses the existing design tokens — no new UI
 * patterns introduced.
 */
export default function ServicePage({ pillar }: { pillar: Pillar }) {
  const service = getService(pillar.slug);
  const projects = service ? projectsForService(service) : [];
  const techs = techsForService(pillar.serviceId);

  return (
    <>
      {/* Hero */}
      <section
        className="px-6 pb-16 pt-32"
        style={{
          background:
            'radial-gradient(900px 500px at 20% -10%, rgba(2,132,199,.10), transparent 60%), linear-gradient(180deg, #ffffff 0%, #f7fafc 100%)',
        }}
      >
        <div className="mx-auto max-w-site">
          {/* Breadcrumb — also the visible counterpart to the JSON-LD */}
          <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-ink-3">
            <Link href="/" className="hover:text-primary-600">
              Home
            </Link>
            <span className="mx-2 text-ink-4">/</span>
            <span className="text-ink-2">{service?.title}</span>
          </nav>

          <h1
            className="display max-w-[20ch] text-ink"
            style={{ fontSize: 'clamp(30px, 4.4vw, 50px)' }}
          >
            {pillar.h1}
          </h1>

          <p className="measure mt-6 text-[17px] leading-[1.75] text-ink-2">
            {pillar.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              Start your project
            </Link>
            <Link href="/projects" className="btn-ghost">
              See our work
            </Link>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section-y bg-white px-6">
        <div className="mx-auto max-w-site">
          <h2
            className="display text-ink"
            style={{ fontSize: 'clamp(24px, 3.2vw, 36px)' }}
          >
            {pillar.capabilities.heading}
          </h2>
          <ul className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {pillar.capabilities.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15.5px] text-ink-2">
                <svg
                  className="mt-1 flex-none"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--brand-deep)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Positioning */}
      <section className="section-y px-6" style={{ background: 'var(--bg-subtle)' }}>
        <div className="mx-auto max-w-site">
          <h2
            className="display text-ink"
            style={{ fontSize: 'clamp(24px, 3.2vw, 36px)' }}
          >
            {pillar.positioning.heading}
          </h2>
          <p className="measure mt-6 text-[16.5px] leading-[1.8] text-ink-2">
            {pillar.positioning.body}
          </p>

          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {guarantees.map((g) => (
              <li key={g} className="flex items-start gap-3 text-[15px] text-ink-2">
                <span
                  className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full"
                  style={{ background: 'var(--brand)' }}
                  aria-hidden
                />
                {g}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Audience */}
      <section className="section-y bg-white px-6">
        <div className="mx-auto max-w-site">
          <h2
            className="display text-ink"
            style={{ fontSize: 'clamp(24px, 3.2vw, 36px)' }}
          >
            {pillar.audience.heading}
          </h2>
          <ul className="mt-8 space-y-3">
            {pillar.audience.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15.5px] text-ink-2">
                <svg
                  className="mt-1 flex-none"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--brand-deep)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related work — internal links into the cluster */}
      {projects.length > 0 && (
        <section className="section-y px-6" style={{ background: 'var(--bg-subtle)' }}>
          <div className="mx-auto max-w-site">
            <h2
              className="display text-ink"
              style={{ fontSize: 'clamp(24px, 3.2vw, 36px)' }}
            >
              Projects we&apos;ve delivered
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="surface surface-hover block p-6"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-primary-600">
                    {p.category}
                  </span>
                  <h3 className="mt-2 font-heading text-[18px] font-bold text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-[14.5px] leading-relaxed text-ink-3">
                    {p.description}
                  </p>
                  <span className="mt-4 inline-block text-[13.5px] font-semibold text-primary-600">
                    Read the case study →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process */}
      <section className="section-y bg-white px-6">
        <div className="mx-auto max-w-site">
          <h2
            className="display text-ink"
            style={{ fontSize: 'clamp(24px, 3.2vw, 36px)' }}
          >
            How we deliver
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stages.map((s) => (
              <li key={s.n}>
                <span className="text-[12px] font-bold tabular-nums text-primary-600">
                  {s.n}
                </span>
                <h3 className="mt-1 font-heading text-[17px] font-bold text-ink">
                  {s.label}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-3">
                  {s.description}
                </p>
                <p className="mt-2.5 text-[13px] font-medium text-primary-700">
                  {s.gate}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stack */}
      <section className="section-y px-6" style={{ background: 'var(--bg-subtle)' }}>
        <div className="mx-auto max-w-site">
          <h2
            className="display text-ink"
            style={{ fontSize: 'clamp(24px, 3.2vw, 36px)' }}
          >
            Technology we use
          </h2>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {techs.map((t) => (
              <li
                key={t.name}
                className="rounded-full border border-hairline bg-white px-4 py-2 text-[14px] font-medium text-ink-2"
              >
                {t.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Close */}
      <section className="section-y bg-white px-6">
        <div className="mx-auto max-w-site">
          <h2
            className="display max-w-[18ch] text-ink"
            style={{ fontSize: 'clamp(26px, 3.6vw, 40px)' }}
          >
            Let&apos;s talk about your project
          </h2>
          <p className="measure mt-5 text-[16.5px] leading-relaxed text-ink-2">
            Tell us what you need and we&apos;ll give you a straight answer on
            scope, timeline and whether we&apos;re the right fit. Based in{' '}
            {site.city}, working with clients across {site.country} and
            internationally.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn-primary">
              Start your project
            </Link>
            <a href={site.emailHref} className="btn-ghost">
              {site.email}
            </a>
            <a href={site.phoneHref} className="btn-ghost">
              {site.phone}
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
