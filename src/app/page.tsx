import Hero from "@/components/Hero";
import TrustStats from "@/components/TrustStats";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import AboutUs from "@/components/AboutUs";
import Team from "@/components/Team";
import CTA from "@/components/CTA";
import type { Metadata } from "next";
import { visibleTeam } from "@/data/team";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "AI & Full Stack Development Agency | Serviwo",
  description: "Software development agency building AI document processing pipelines, LLM-powered analytics, enterprise CRM, healthcare SaaS, and scalable web platforms. Claude API, OpenAI, Next.js, React, Node.js. 17 production projects delivered.",
  openGraph: {
    title: "AI & Full Stack Development Agency | Serviwo",
    description: "Software development agency building AI document processing pipelines, LLM-powered analytics, enterprise CRM, healthcare SaaS, and scalable web platforms. 17 production projects delivered.",
    url: "https://www.serviwo.com",
    type: "website",
    images: [
      {
        url: "https://www.serviwo.com/serviwo.png",
        width: 4000,
        height: 1000,
        alt: "Serviwo - AI & Full Stack Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI & Full Stack Development Agency | Serviwo",
    description: "Building AI document processing pipelines, LLM-powered analytics, enterprise CRM, healthcare SaaS, and scalable web platforms.",
    images: ["https://www.serviwo.com/serviwo.png"],
  },
  alternates: {
    canonical: "https://www.serviwo.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Serviwo",
  url: "https://www.serviwo.com",
  logo: "https://www.serviwo.com/serviwo.png",
  description:
    "Software development agency specializing in AI document processing pipelines, LLM integrations, enterprise CRM, healthcare SaaS, and full stack web platforms.",
  sameAs: [
    "https://github.com/aartiJakhar",
    "https://github.com/kavijakhar",
  ],
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    value: visibleTeam.length,
  },
  founder: visibleTeam
    .filter((m) => m.role.toLowerCase().includes("founder"))
    .map((m) => ({
      "@type": "Person",
      name: m.name,
      jobTitle: m.role,
      ...(Object.values(m.links).filter(Boolean).length
        ? { sameAs: Object.values(m.links).filter(Boolean) }
        : {}),
    })),
  employee: visibleTeam.map((m) => ({
    "@type": "Person",
    name: m.name,
    jobTitle: m.role,
    description: m.focus,
    ...(Object.values(m.links).filter(Boolean).length
      ? { sameAs: Object.values(m.links).filter(Boolean) }
      : {}),
  })),
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  email: site.email,
  telephone: site.phone,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: site.phone,
    email: site.email,
    availableLanguage: ["English", "Hindi"],
  },
  knowsAbout: [
    "AI Document Processing",
    "Claude API Integration",
    "OpenAI Integration",
    "Full Stack Development",
    "Enterprise CRM",
    "Healthcare SaaS",
    "Next.js",
    "React",
    "Node.js",
    "NestJS",
    "TypeScript",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software Development Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI & LLM Pipeline Development",
          description:
            "Production AI pipelines with Claude API, OpenAI, and Azure OpenAI for document processing, natural language analytics, and structured data extraction.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Full Stack Web Application Development",
          description:
            "End-to-end web applications with Next.js, React, Node.js, NestJS, and cloud infrastructure.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Enterprise SaaS Development",
          description:
            "Multi-tenant SaaS platforms with CRM, healthcare shift management, and billing systems.",
        },
      },
    ],
  },
};

const webSiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Serviwo",
  url: "https://www.serviwo.com",
  publisher: { "@type": "Organization", name: "Serviwo", url: "https://www.serviwo.com" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteLd) }}
      />
      <Hero />
      <TrustStats />
      <Experience />
      <TechStack />
      <Services />
      <Process />
      <Testimonials />
      <AboutUs />
      <Team />
      <CTA />
    </>
  );
}

