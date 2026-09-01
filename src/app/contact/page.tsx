import ContactForm from "@/components/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Serviwo | AI & Full Stack Development",
  description: "Get in touch to discuss your AI pipeline, SaaS platform, or enterprise web application project. Free consultation for AI document processing, LLM integration, CRM, and healthcare platforms.",
  openGraph: {
    title: "Contact Serviwo | AI & Full Stack Development",
    description: "Get in touch to discuss your AI pipeline, SaaS platform, or enterprise web application project. Free consultation available.",
    url: "https://serviwo.com/contact",
    type: "website",
    images: [
      {
        url: "https://serviwo.com/serviwo.png",
        width: 4000,
        height: 1000,
        alt: "Contact Serviwo - AI & Full Stack Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Serviwo | AI & Full Stack Development",
    description: "Discuss your AI pipeline, SaaS platform, or enterprise web application project with our team.",
    images: ["https://serviwo.com/serviwo.png"],
  },
  alternates: {
    canonical: "https://serviwo.com/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <ContactForm />
    </div>
  );
}

