import { Metadata } from 'next';
import { projectsData } from '@/data/projectsData';
import ProjectDetailClient from '@/components/ProjectDetailClient';
import { notFound } from 'next/navigation';

type Props = {
  params: { id: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projectsData.find(p => p.id === params.id);
  
  if (!project) {
    return {
      title: 'Project not found',
      description: 'The project you are looking for does not exist.'
    };
  }

  // Prefer the keyword-targeted title/description; fall back to the display
  // copy so a project added without SEO fields still gets valid metadata.
  const title = project.seoTitle ?? project.title;
  const description = project.seoDescription ?? project.description;
  const url = `https://www.serviwo.com/projects/${params.id}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      images: [
        {
          url: `${url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${url}/opengraph-image`],
    },
    alternates: {
      canonical: url,
    },
  };
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

export default function ProjectDetail({ params }: Props) {
  const project = projectsData.find(p => p.id === params.id);

  if (!project) {
    notFound();
  }

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.serviwo.com' },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: 'https://www.serviwo.com/projects' },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `https://www.serviwo.com/projects/${project.id}`,
      },
    ],
  };

  const creativeWork = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    about: project.category,
    keywords: project.technologies.join(', '),
    url: `https://www.serviwo.com/projects/${project.id}`,
    creator: { '@type': 'Organization', name: 'Serviwo', url: 'https://www.serviwo.com' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWork) }}
      />
      <ProjectDetailClient project={project} />
    </>
  );
}
