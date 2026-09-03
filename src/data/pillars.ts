import type { ServiceSlug } from './services';

/**
 * Copy for the service pillar pages.
 *
 * Kept as data rather than JSX so the pages stay thin and the wording can be
 * revised without touching layout. Each entry targets one primary keyword
 * plus its long-tail and local variants.
 *
 * Every claim here must be supported by work already shown on the site — no
 * invented metrics, client names or guarantees.
 */

export interface Pillar {
  slug: ServiceSlug;
  /** Matches the `id` in services.ts. */
  serviceId: string;
  /** <title>. The root layout appends " | Serviwo". */
  metaTitle: string;
  metaDescription: string;
  /** The single <h1>. */
  h1: string;
  /** Opening paragraph, sets the frame. */
  intro: string;
  /** Second paragraph — the differentiator. */
  positioning: { heading: string; body: string };
  /** "What we build" list. */
  capabilities: { heading: string; items: string[] };
  /** Who it's for — helps long-tail matching. */
  audience: { heading: string; items: string[] };
}

export const pillars: Pillar[] = [
  {
    slug: 'ecommerce-development',
    serviceId: 'ecommerce',
    metaTitle: 'E-Commerce Website Development Company',
    metaDescription:
      'Custom e-commerce website development with payment gateways, inventory and order management. Built with Next.js — you own the code, no monthly platform fees. Serving clients across India from Jaipur.',
    h1: 'E-Commerce Website Development Company',
    intro:
      'We build custom online stores for businesses that have outgrown marketplace listings and template builders. Product catalogue, payments, inventory and order management — designed around how your business actually sells, rather than how a template assumes it does.',
    positioning: {
      heading: 'Custom-built, not rented',
      body: 'A hosted platform charges you every month, indefinitely, and limits you to what its plugins allow. We build on Next.js: you own the code, there are no recurring platform fees, and anything your business needs gets built rather than worked around. That matters most for the parts that are specific to you — GST invoicing, credit ledgers, regional delivery rules, bilingual product content.',
    },
    capabilities: {
      heading: 'What we build',
      items: [
        'Product catalogue with search, filtering and categories',
        'Payment gateway integration — Stripe, Razorpay, PayPal, UPI',
        'Cash on delivery and partial payment flows',
        'Order management and fulfilment tracking',
        'Inventory and stock control',
        'Customer accounts, wishlists and order history',
        'Admin dashboard for products, orders and customers',
        'GST-compliant invoicing and tax handling',
        'Mobile-first responsive build',
        'Technical SEO — structured data, sitemaps, page speed',
      ],
    },
    audience: {
      heading: 'Who we build for',
      items: [
        'Retail shops moving online for the first time',
        'D2C brands outgrowing Shopify or WooCommerce',
        'Wholesalers needing B2B pricing and bulk ordering',
        'Manufacturers selling direct to customers',
        'Businesses migrating from a marketplace to their own store',
      ],
    },
  },
  {
    slug: 'crm-development',
    serviceId: 'crm',
    metaTitle: 'CRM Development Company — Custom CRM Software',
    metaDescription:
      'Custom CRM development for sales teams — visual pipelines, automated lead assignment, role-based access and reporting dashboards. Built to your process, not a template. India-based.',
    h1: 'CRM Development Company',
    intro:
      'We build CRM systems around how your sales team actually works. Visual pipelines, automated lead assignment, custom fields and the reporting your managers need — instead of forcing your process to fit a generic product.',
    positioning: {
      heading: 'Built for your process',
      body: 'Off-the-shelf CRM charges per seat forever and still needs configuration to fit. When your qualification stages, territories or approval rules are unusual, you end up paying for software your team works around. A custom CRM encodes your process directly, and the per-seat cost disappears as you grow.',
    },
    capabilities: {
      heading: 'What we build',
      items: [
        'Visual sales pipeline with drag-and-drop stages',
        'Lead capture, scoring and automated assignment rules',
        'Contact, account and deal management',
        'Multi-account management with role-based company switching',
        'Dynamic forms with conditional fields',
        'Quotations, invoicing and payment tracking',
        'Custom analytics dashboards and exportable reports',
        'Activity logging, notes and follow-up reminders',
        'Role-based access control across teams and business units',
        'Email and third-party integrations',
      ],
    },
    audience: {
      heading: 'Who we build for',
      items: [
        'Sales teams whose process does not fit standard CRM products',
        'Companies running multiple business units or brands',
        'Organisations paying rising per-seat licence costs',
        'Teams tracking leads across spreadsheets and inboxes',
        'Businesses needing CRM connected to their own systems',
      ],
    },
  },
  {
    slug: 'erp-development',
    serviceId: 'erp',
    metaTitle: 'ERP Software Development Company — Custom ERP',
    metaDescription:
      'Custom ERP and business software development — inventory, GST billing, POS, multi-branch operations and reporting. Built around your workflow. India-based development team.',
    h1: 'ERP Software Development Company',
    intro:
      'We build operations software that matches how your business runs — inventory, billing, point of sale and reporting in one system, instead of separate tools that never quite reconcile.',
    positioning: {
      heading: 'One system, your workflow',
      body: 'Most businesses end up running inventory in one place, billing in another and reconciliation in a spreadsheet. Custom ERP puts them in one system with a single source of truth, and encodes the rules that are specific to you — GST slabs, udhaar and credit terms, branch-level pricing, seasonal stock cycles.',
    },
    capabilities: {
      heading: 'What we build',
      items: [
        'Inventory and stock control with low-stock alerts',
        'GST billing — tax invoices, cash memos and estimates',
        'Point-of-sale with thermal receipt printing',
        'Customer credit and udhaar ledger tracking',
        'Purchase orders and supplier management',
        'Multi-branch and multi-warehouse operations',
        'Role-based access for owners, managers and staff',
        'Sales, stock and profitability reporting',
        'Barcode and bulk import support',
        'Subscription and licence management for multi-tenant deployments',
      ],
    },
    audience: {
      heading: 'Who we build for',
      items: [
        'Retail chains managing stock across multiple branches',
        'Wholesalers and distributors tracking credit customers',
        'Manufacturers needing production and inventory in one place',
        'Businesses outgrowing Tally or spreadsheet workflows',
        'Companies needing GST-compliant billing built to their rules',
      ],
    },
  },
  {
    slug: 'ai-development',
    serviceId: 'ai',
    metaTitle: 'AI Development Agency — LLM & AI Integration',
    metaDescription:
      'AI development agency building production LLM pipelines with Claude API, OpenAI and Azure OpenAI — document processing, natural language analytics and structured data extraction.',
    h1: 'AI Development Agency',
    intro:
      'We build AI systems that businesses run on in production, not demos. Multi-stage pipelines using Claude API and OpenAI, where the model extracts and deterministic code validates — so the output is reliable enough for the systems downstream to depend on.',
    positioning: {
      heading: 'AI suggests, code validates',
      body: 'The failure mode in most AI features is confident, wrong output reaching production. We design the boundary deliberately: the model handles what it is good at — extraction, classification, language — and deterministic rules verify every result before it moves forward. Anything that fails a check is reprocessed rather than passed on.',
    },
    capabilities: {
      heading: 'What we build',
      items: [
        'Multi-stage document processing pipelines',
        'Structured output parsing with schema validation',
        'Natural language querying over business data',
        'AI-powered classification and data extraction',
        'RAG systems and vector search',
        'Prompt engineering and template systems',
        'Deduplication and conflict resolution logic',
        'Job orchestration with retries and step-level recovery',
        'AI feature integration into existing applications',
        'Claude API, OpenAI and Azure OpenAI integration',
      ],
    },
    audience: {
      heading: 'Who we build for',
      items: [
        'SaaS products adding AI features to an existing platform',
        'Businesses processing large volumes of documents manually',
        'Teams needing plain-English access to their own data',
        'Companies whose AI prototype needs to become production-ready',
        'Organisations where AI output must be verifiable, not approximate',
      ],
    },
  },
  {
    slug: 'custom-software-development',
    serviceId: 'custom',
    metaTitle: 'Custom Software Development Company',
    metaDescription:
      'Custom software development company building web applications, multi-tenant SaaS platforms and business systems with Next.js, React and Node.js. India-based senior team.',
    h1: 'Custom Software Development Company',
    intro:
      'We build web applications and platforms from architecture through deployment. Multi-tenant SaaS, internal business systems, real-time applications — built to your requirements and handed over as something your team can maintain.',
    positioning: {
      heading: 'A small senior team, working directly with you',
      body: 'You work with the engineers writing the code. There is no account layer and no handoff to a junior bench, which means decisions get made in one conversation rather than three. For a project of any complexity, that is usually the difference between a build that lands and one that drifts.',
    },
    capabilities: {
      heading: 'What we build',
      items: [
        'Multi-tenant SaaS platforms',
        'Role-based access control across organisations and teams',
        'Real-time features with WebSockets',
        'REST and GraphQL API development',
        'Subscription billing and payment flows',
        'Admin dashboards and reporting systems',
        'Third-party API and service integrations',
        'Database design and data modelling',
        'Cloud deployment, CI/CD and monitoring',
        'Migration and modernisation of existing applications',
      ],
    },
    audience: {
      heading: 'Who we build for',
      items: [
        'Founders building a product from scratch',
        'Companies whose internal tools have outgrown spreadsheets',
        'Businesses needing software no off-the-shelf product covers',
        'Teams needing additional senior engineering capacity',
        'Organisations modernising a legacy application',
      ],
    },
  },
];

export function getPillar(slug: string) {
  return pillars.find((p) => p.slug === slug);
}
