import { Metadata } from 'next';
import { projectsData } from '@/data/projectsData';
import ProjectsListClient from '@/components/ProjectsListClient';

export const metadata: Metadata = {
  title: 'Our Projects | AI Pipelines, SaaS, Enterprise & E-Commerce',
  description:
    'Browse 17 production projects: AI document processing pipelines, natural language analytics, healthcare SaaS, enterprise CRM, e-commerce platforms, and more. Built with Claude API, OpenAI, Next.js, React, Node.js.',
  openGraph: {
    title: 'Our Projects | Serviwo',
    description:
      '17 production projects spanning AI pipelines, healthcare SaaS, enterprise CRM, and e-commerce. Built with modern full stack technologies.',
    url: 'https://www.serviwo.com/projects',
    type: 'website',
    images: [
      {
        url: 'https://www.serviwo.com/serviwo.png',
        width: 4000,
        height: 1000,
        alt: 'Serviwo Projects Portfolio',
      },
    ],
  },
  alternates: {
    canonical: 'https://www.serviwo.com/projects',
  },
};

export default function ProjectsPage() {
  return <ProjectsListClient projects={projectsData} />;
}
