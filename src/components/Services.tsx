'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { projectsData } from '@/data/projectsData';
import ProjectCover from './ProjectCover';
import ProjectVisual, { type VisualKind } from './ProjectVisual';
import { services, projectCountForService } from '@/data/services';



const featuredIds = ['1', '2', '3', '4', '5', '8'];
const featuredProjects = projectsData.filter((p) => featuredIds.includes(p.id));

export default function Services() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  return (
    <section id="services" className="relative overflow-hidden" style={{ background: 'transparent', padding: '100px 24px 110px' }}>
      <div className="max-w-site mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-[760px] mx-auto mb-[60px]"
        >
          <h2 className="font-heading font-bold tracking-[-0.025em] leading-[1.05] mb-4" style={{ fontSize: 'clamp(30px, 4.4vw, 52px)' }}>
            Our Services & Solutions
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed mb-5">
            From concept to deployment, we build comprehensive digital solutions that drive business growth and user engagement.
          </p>
          <span className="inline-block bg-primary-100 text-primary-800 text-sm font-semibold px-5 py-2.5 rounded-full">
            17 Production Projects Delivered &middot; AI Pipelines to Enterprise SaaS
          </span>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-[90px]">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              onMouseEnter={() => setHoveredService(service.title)}
              onMouseLeave={() => setHoveredService(null)}
              className="surface surface-hover overflow-hidden"
            >
              {/* Live vignette of the thing this service produces */}
              <div className="relative h-[132px] overflow-hidden">
                <ProjectVisual
                  kind={service.visual as VisualKind}
                  active={hoveredService === service.title}
                />
                <span className="absolute right-3 top-3 z-10 rounded-lg bg-black/35 px-2.5 py-1 text-[11.5px] font-semibold text-white backdrop-blur-sm">
                  {projectCountForService(service)} projects
                </span>
              </div>

              <div className="border-b border-hairline px-6 pb-5 pt-5">
                <h3 className="font-heading text-xl font-bold text-ink">{service.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-3">{service.desc}</p>
              </div>

              {/* Features */}
              <div className="p-6">
                <p className="mb-3 text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink-4">
                  What&apos;s included
                </p>
                <ul className="space-y-2.5">
                  {service.features.map((f, fi) => (
                    <motion.li
                      key={f}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.1 + fi * 0.06 }}
                      className="flex items-center gap-2.5 text-sm text-ink-2"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="flex-none" style={{ color: 'var(--brand-deep)' }}>
                        <path d="M5 12l5 5L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {f}
                    </motion.li>
                  ))}
                </ul>
                <Link
                  href={service.slug ? `/${service.slug}` : '/contact'}
                  className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-surface-subtle py-3 text-sm font-semibold text-ink-2 transition-all duration-300 hover:border-[var(--line-brand)] hover:bg-[var(--brand-tint)] hover:text-[var(--brand-deeper)]"
                >
                  {service.slug ? 'Learn more' : 'Discuss this'}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Projects */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h3 className="font-heading font-bold tracking-[-0.02em] mb-3" style={{ fontSize: 'clamp(26px, 3.4vw, 40px)' }}>
            Featured Projects & Demos
          </h3>
          <p className="text-lg text-slate-500 max-w-[600px] mx-auto">
            Explore our portfolio of 17 production projects across AI, SaaS, enterprise, and e-commerce
          </p>
        </motion.div>

        <div id="projects" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              className="card-clear rounded-[20px] shadow-[0_20px_40px_-28px_rgba(15,23,42,0.22)] overflow-hidden hover:-translate-y-1 hover:shadow-[0_28px_50px_-24px_rgba(15,23,42,0.32)] transition-all duration-200"
            >
              <div className="relative overflow-hidden">
                <ProjectCover visual={project.visual as VisualKind} category={project.category} active={hovered === project.id} />
                <span className="absolute top-3 right-3 bg-black/70 text-white px-3 py-1 rounded-full text-xs z-10">
                  {project.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-heading text-lg font-bold text-slate-900">{project.title}</h4>
                  <div className="flex gap-1">
                    {project.technologies.slice(0, 2).map((tech) => (
                      <span key={tech} className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[11px]">{tech}</span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-slate-500 mb-4 line-clamp-2">{project.description}</p>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {Object.entries(project.stats).slice(0, 2).map(([key, value]) => (
                    <div key={key} className="bg-slate-50 rounded-lg p-2.5 text-center">
                      <div className="font-bold text-sm text-primary-600">{value}</div>
                      <div className="text-[11px] text-slate-500 capitalize">{key}</div>
                    </div>
                  ))}
                </div>
                <Link
                  href={`/projects/${project.id}`}
                  className="btn-clear block w-full text-center bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/projects"
            className="btn-clear inline-block bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-3.5 rounded-full shadow-[0_10px_28px_-10px_rgba(2,132,199,0.55)] hover:-translate-y-0.5 transition-all"
          >
            View All 17 Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
