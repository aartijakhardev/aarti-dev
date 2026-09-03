export const projectsData = [
  {
    id: "1",
    title: "AI Document Processing Pipeline",
    category: "AI Platform",
    seoTitle: "AI Document Processing Pipeline Development",
    seoDescription: "How we built a production AI document pipeline with Claude API — multi-stage extraction, deterministic validation, job orchestration. Case study by Serviwo.",
    description: "Production SaaS platform that processes large documents through a multi-stage AI pipeline using Claude API. Hybrid architecture where AI extracts structured data and deterministic code validates output. Built with Hatchet job orchestration, parallel processing, and comprehensive error recovery.",
    image: "/serviwo.png",
    visual: "pipeline",
    demoUrl: "#",
    githubUrl: "#",
    technologies: ["Claude API", "OpenRouter", "Hatchet", "Supabase", "Node.js", "TypeScript", "Next.js", "Redis", "Docker"],
    coreFeatures: {
      "AI Pipeline": [
        "Multi-stage document ingestion and processing through chained AI stages",
        "Engineered prompts with structured output parsing and validation at every stage",
        "Hybrid AI + deterministic architecture where AI suggests and code validates",
        "Parallel partition processing for speed and accuracy at scale",
        "Prompt template systems with context-aware variable injection"
      ],
      "Data Processing": [
        "Code-based data deduplication with smart conflict resolution rules",
        "AI-powered classification across parallel data partitions",
        "Stage-wise output access with download APIs and UI components",
        "Comprehensive error handling and recovery across pipeline stages",
        "Real-time progress tracking and status updates"
      ],
      "Platform": [
        "Multi-tenant architecture with role-based access control",
        "Job orchestration with Hatchet for reliable pipeline execution",
        "Supabase (PostgreSQL) for structured data storage",
        "Redis caching for performance optimization",
        "Docker deployment on Railway with Vercel frontend"
      ]
    },
    uiFeatures: [
      "Real-time pipeline status dashboard with stage-by-stage progress",
      "Document upload and processing interface with drag-and-drop",
      "Stage-wise output viewer with structured data display",
      "Download APIs for processed results in multiple formats",
      "Error tracking and retry interface for failed pipeline stages"
    ],
    technicalFeatures: [
      "Hatchet job orchestration for reliable multi-stage pipeline execution",
      "Claude API via OpenRouter with structured output parsing",
      "Turborepo monorepo with shared packages and type safety",
      "Vitest testing suite for pipeline logic validation",
      "Docker containerization with Railway deployment"
    ],
    stats: {
      pipeline: "Multi-Stage AI",
      accuracy: "High Accuracy",
      processing: "Parallel",
      architecture: "Hybrid AI+Code"
    },
    keyHighlights: [
      "Production AI pipeline processing real documents at scale",
      "Claude API integration with structured output parsing",
      "Hybrid architecture: AI suggests, deterministic code validates",
      "Hatchet job orchestration for reliable pipeline execution",
      "Parallel processing for speed with validation for accuracy",
      "Supabase + Redis for data storage and caching",
      "Docker deployment with CI/CD pipeline",
      "Comprehensive error recovery across all stages"
    ]
  },
  {
    id: "2",
    title: "Natural Language Analytics Platform",
    category: "AI Platform",
    seoTitle: "Natural Language Analytics Platform Development",
    seoDescription: "Building an AI analytics platform where users query business data in plain English. Azure OpenAI, real-time structured results. Case study by Serviwo.",
    description: "AI-powered platform where users query thousands of records in plain English and receive accurate, structured responses in real time. Full natural language understanding, intelligent data retrieval, context-aware response formatting, and interactive result visualization.",
    image: "/serviwo.png",
    visual: "nlquery",
    demoUrl: "#",
    githubUrl: "#",
    technologies: ["OpenAI", "Azure OpenAI", "React", "Node.js", "PostgreSQL", "Python"],
    coreFeatures: {
      "Natural Language Engine": [
        "Plain English query processing with context-aware understanding",
        "Intelligent data retrieval across thousands of records",
        "Structured response formatting with tables, charts, and summaries",
        "Query history and saved searches for repeat analysis",
        "Context management for multi-turn conversational queries"
      ],
      "Analytics Dashboard": [
        "Interactive data visualizations generated from AI responses",
        "Custom dashboard layouts with configurable widgets",
        "Real-time data refresh with live query results",
        "Export functionality for reports and data extracts",
        "Drill-down capabilities from summary to detailed views"
      ]
    },
    uiFeatures: [
      "Conversational query interface with autocomplete suggestions",
      "Dynamic chart and table rendering based on query results",
      "Responsive dashboard layout with drag-and-drop widgets",
      "Dark/light theme support for comfortable viewing",
      "Mobile-optimized interface for on-the-go analytics"
    ],
    technicalFeatures: [
      "OpenAI and Azure OpenAI integration with prompt optimization",
      "PostgreSQL with optimized query generation from natural language",
      "Real-time WebSocket connections for live data updates",
      "Caching layer for frequently asked queries",
      "Rate limiting and token management for API cost control"
    ],
    stats: {
      queries: "Natural Language",
      records: "Thousands",
      response: "Real-Time",
      accuracy: "High Precision"
    },
    keyHighlights: [
      "Natural language query processing with AI",
      "OpenAI and Azure OpenAI integration",
      "Real-time structured responses from plain English",
      "Interactive data visualizations and dashboards",
      "Context-aware multi-turn conversations",
      "PostgreSQL with AI-generated query optimization"
    ]
  },
  {
    id: "3",
    title: "AI Invoice Analytics Dashboard",
    category: "AI Platform",
    seoTitle: "AI Invoice Analytics Dashboard Development",
    seoDescription: "Custom AI-powered invoice analytics with interactive dashboards and financial insights, built on Azure OpenAI and React. Case study by Serviwo.",
    description: "Intelligent analytics platform that processes financial data through AI, generates personalized insights, and presents interactive dashboards with data visualizations. Users query financial records using natural language and receive structured, actionable reports.",
    image: "/serviwo.png",
    visual: "analytics",
    demoUrl: "#",
    githubUrl: "#",
    technologies: ["Azure OpenAI", "React", "Node.js", "PostgreSQL", "Tailwind CSS", "Recharts"],
    coreFeatures: {
      "AI Analytics": [
        "Natural language queries against financial data",
        "AI-generated insights and trend analysis",
        "Prompt optimization for accurate data retrieval",
        "Structured response formatting for financial reports",
        "Anomaly detection and flagging in financial data"
      ],
      "Dashboard": [
        "Interactive charts and visualizations with Recharts",
        "Revenue trend analysis with period comparisons",
        "Invoice status tracking and payment analytics",
        "Exportable reports in PDF and CSV formats",
        "Custom date range filtering and drill-down views"
      ]
    },
    uiFeatures: [
      "Interactive financial dashboards with real-time data",
      "Natural language search bar for querying financial records",
      "Responsive charts and data tables with sorting/filtering",
      "Clean, modern UI with Tailwind CSS styling"
    ],
    technicalFeatures: [
      "Azure OpenAI integration for financial data analysis",
      "PostgreSQL with optimized financial data schemas",
      "RESTful API with proper authentication and authorization",
      "Data visualization with Recharts library"
    ],
    stats: {
      insights: "AI-Generated",
      data: "Financial",
      visualization: "Interactive",
      queries: "Natural Language"
    },
    keyHighlights: [
      "Azure OpenAI integration for financial analytics",
      "Natural language querying of financial records",
      "Interactive dashboards with Recharts visualizations",
      "AI-generated insights and trend analysis",
      "Exportable reports and custom filtering"
    ]
  },
  {
    id: "4",
    title: "MESH - Healthcare Shift Management SaaS",
    category: "Healthcare SaaS",
    seoTitle: "Healthcare Shift Management SaaS Development",
    seoDescription: "Multi-tenant healthcare SaaS serving 500+ caregivers — shift scheduling, reconciliation, custom billing and three-tier RBAC. Case study by Serviwo.",
    description: "Multi-tenant SaaS platform for healthcare agencies to manage caregiver shifts end-to-end. Role-based access control across companies, facilities, and agencies. Shift reconciliation engine, custom billing logic per company, and real-time punch-in/out with hardware integration. Serving 500+ active caregivers.",
    image: "/serviwo.png",
    visual: "roster",
    demoUrl: "#",
    githubUrl: "#",
    technologies: ["Next.js", "Node.js", "NestJS", "MongoDB", "WebSockets", "TypeScript"],
    coreFeatures: {
      "Shift Management": [
        "End-to-end caregiver shift lifecycle management",
        "Real-time punch-in/out with hardware integration",
        "Shift reconciliation engine for invalid and partial shifts",
        "Support for paper-based and digital agency workflows",
        "Automated scheduling with conflict detection"
      ],
      "Billing & Payroll": [
        "Facility-specific break rules and billing logic",
        "Custom billing rates per company and agency",
        "Automated payroll calculations with overtime rules",
        "Invoice generation and payment tracking",
        "Financial reporting and reconciliation dashboards"
      ],
      "Administration": [
        "RBAC hierarchy across companies, facilities, and agencies",
        "Role-tailored platform behavior for different user types",
        "Multi-tenant data isolation and security",
        "Audit logging for compliance and accountability",
        "Agency onboarding and configuration workflows"
      ]
    },
    uiFeatures: [
      "Real-time shift status dashboard with live updates",
      "Calendar view with drag-and-drop shift assignment",
      "Role-based navigation with context-sensitive menus",
      "Mobile-responsive design for on-the-go shift management",
      "Notification system for shift changes and alerts"
    ],
    technicalFeatures: [
      "NestJS modular backend architecture",
      "WebSocket connections for real-time updates",
      "MongoDB with optimized aggregation pipelines",
      "Multi-tenant data isolation patterns",
      "Hardware integration for physical punch-in devices"
    ],
    stats: {
      caregivers: "500+ Active",
      efficiency: "Automated Ops",
      architecture: "Multi-Tenant",
      realtime: "Live Updates"
    },
    keyHighlights: [
      "Serving 500+ active caregivers across multiple agencies",
      "Multi-tenant SaaS with RBAC across companies and facilities",
      "Shift reconciliation engine for complex billing rules",
      "Real-time punch-in/out with hardware integration",
      "Replaces manual scheduling and invoicing",
      "NestJS + MongoDB + WebSockets architecture"
    ]
  },
  {
    id: "5",
    title: "SwellSign - Document Management & eSignature",
    category: "SaaS Platform",
    seoTitle: "Document Management & eSignature Software",
    seoDescription: "Secure eSignature and document management platform for healthcare — encrypted storage, full audit trails, multi-step signing. Case study by Serviwo.",
    description: "Secure document management and eSignature platform with end-to-end encryption and full audit trails. Multi-step signing lifecycle from draft to archive, webhook-based status updates, and role-based document access control with signer verification.",
    image: "/serviwo.png",
    visual: "signature",
    demoUrl: "#",
    githubUrl: "#",
    technologies: ["Next.js", "Node.js", "MongoDB", "Express", "TypeScript", "Webhooks"],
    coreFeatures: {
      "Document Management": [
        "Multi-step signing lifecycle: draft, review, sign, completed, archived",
        "End-to-end encrypted document storage",
        "Role-based document access control",
        "Full audit trails with timestamp tracking",
        "Webhook-based status updates and notifications"
      ],
      "eSignature": [
        "Digital signature capture and verification",
        "Multi-signer workflows with sequential and parallel signing",
        "Signer identity verification and authentication",
        "Legally binding digital signatures with certificates",
        "Template management for frequently used documents"
      ]
    },
    uiFeatures: [
      "Drag-and-drop document upload interface",
      "Visual signature placement on document pages",
      "Real-time signing status tracking dashboard",
      "Document preview with annotation support"
    ],
    technicalFeatures: [
      "End-to-end encryption for document security",
      "Webhook integration for third-party notifications",
      "MongoDB with document versioning support",
      "RESTful API with comprehensive authentication"
    ],
    stats: {
      security: "End-to-End Encrypted",
      lifecycle: "5-Stage Workflow",
      audit: "Full Audit Trail",
      signing: "Multi-Signer"
    },
    keyHighlights: [
      "PandaDoc-style document management platform",
      "End-to-end encryption with full audit trails",
      "Multi-step signing lifecycle management",
      "Webhook-based status updates",
      "Role-based access control with signer verification"
    ]
  },
  {
    id: "6",
    title: "Enterprise CRM System",
    category: "Enterprise Solution",
    seoTitle: "Enterprise CRM Development — Case Study",
    seoDescription: "Custom CRM development with a visual sales pipeline, automated lead assignment and multi-account role switching. CRM case study by Serviwo.",
    description: "Comprehensive CRM with multi-account management, role-based company switching, visual sales pipeline, dynamic conditional forms, automated lead assignment, and custom analytics dashboards. Built for data-driven sales insight across multiple business units.",
    image: "/serviwo.png",
    visual: "kanban",
    demoUrl: "#",
    githubUrl: "#",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Microservices", "Redux"],
    coreFeatures: {
      "Sales Management": [
        "Visual sales pipeline with drag-and-drop deal management",
        "Multi-account management with role-based company switching",
        "Automated lead assignment with configurable rules",
        "Dynamic conditional forms adapting to business logic",
        "Deal tracking with stage progression and probability scoring"
      ],
      "Analytics & Reporting": [
        "Custom analytics dashboards with real-time data",
        "Customizable reporting with user-selected columns and filters",
        "Sales performance tracking with trend analysis",
        "Lead conversion funnel visualization",
        "Exportable reports in multiple formats"
      ]
    },
    uiFeatures: [
      "Drag-and-drop sales pipeline interface",
      "Multi-account switcher with role-based views",
      "Interactive charts and data visualizations",
      "Advanced search and filtering across all modules"
    ],
    technicalFeatures: [
      "Microservice architecture for scalability",
      "Redux state management for complex data flows",
      "RESTful APIs with proper RBAC middleware",
      "MongoDB with optimized query patterns"
    ],
    stats: {
      conversion: "Automated",
      accounts: "Multi-Account",
      pipeline: "Visual Pipeline",
      automation: "Lead Auto-Assign"
    },
    keyHighlights: [
      "Automated lead assignment and scoring",
      "Multi-account management with company switching",
      "Visual sales pipeline with drag-and-drop",
      "Automated lead assignment with dynamic rules",
      "Custom analytics dashboards and reporting",
      "Microservice architecture for scalability"
    ]
  },
  {
    id: "7",
    title: "B2B Market Research SaaS Platform",
    category: "SaaS Platform",
    seoTitle: "B2B SaaS Dashboard Development — Case Study",
    seoDescription: "Custom B2B SaaS platform with configurable analytics dashboards over thousands of industry reports. Built with Next.js and NestJS. Case study by Serviwo.",
    description: "Data-driven analytical dashboards built on thousands of industry reports. Configurable widget layouts with drag-and-drop, dynamic reporting, real-time data integration from multiple sources, and microservice architecture optimized for high-volume data processing.",
    image: "/serviwo.png",
    visual: "widgets",
    demoUrl: "#",
    githubUrl: "#",
    technologies: ["React", "Next.js", "Node.js", "NestJS", "MongoDB", "Microservices"],
    coreFeatures: {
      "Analytics Platform": [
        "Configurable dashboard with drag-and-drop widget layouts",
        "Dynamic reporting with custom data visualization",
        "Real-time data integration from sales CRM modules",
        "High-volume data processing and aggregation",
        "Industry report analysis with trend insights"
      ],
      "Data Management": [
        "Multi-source data ingestion and normalization",
        "Automated report generation and scheduling",
        "User-selected columns, filters, and chart types",
        "Export functionality for data and visualizations",
        "Role-based data access and sharing controls"
      ]
    },
    uiFeatures: [
      "Configurable grid layouts with drag-and-drop widgets",
      "Interactive charts with drill-down capabilities",
      "Responsive design for desktop and tablet viewing",
      "Advanced filtering and search across report data"
    ],
    technicalFeatures: [
      "NestJS modular backend with microservice architecture",
      "MongoDB aggregation pipelines for complex analytics",
      "Real-time data streaming and WebSocket updates",
      "Performance-optimized for high-volume data sets"
    ],
    stats: {
      reports: "Thousands",
      widgets: "Configurable",
      data: "Real-Time",
      architecture: "Microservices"
    },
    keyHighlights: [
      "Configurable dashboard with drag-and-drop widgets",
      "Built on thousands of industry reports",
      "Real-time data integration and analytics",
      "NestJS + microservice architecture",
      "High-volume data processing optimization"
    ]
  },
  {
    id: "8",
    title: "Stock Management & POS Platform",
    category: "SaaS Platform",
    seoTitle: "Inventory & POS Software Development",
    seoDescription: "Multi-tenant inventory management and POS software with GST billing, udhaar tracking and subscription management. Case study by Serviwo.",
    description: "Multi-tenant SaaS for retail shops with full inventory management, billing and POS system supporting tax invoices, cash memos and estimates. GST calculations, customer credit tracking, role-based access control, bulk CSV import, and admin portal with subscription management. 40+ API endpoints, 32 UI components.",
    image: "/serviwo.png",
    visual: "receipt",
    demoUrl: "https://stock-management-frontend-dusky.vercel.app/",
    githubUrl: "#",
    technologies: ["React 19", "Node.js", "Express", "MongoDB", "TypeScript", "Tailwind CSS"],
    coreFeatures: {
      "Inventory & Billing": [
        "Full CRUD inventory with bulk CSV import (up to 3000 items)",
        "3 bill types: Tax Invoice, Cash Memo, Estimate with auto-increment",
        "GST/CGST/SGST calculations with round-off",
        "Split tender payments: Cash + UPI + Card",
        "Customer udhaar (credit) tracking with FIFO payments",
        "Hold/resume up to 20 bills simultaneously"
      ],
      "Admin & Management": [
        "Multi-tenant architecture with shop-scoped data isolation",
        "RBAC with 12 modules x 4 actions permission matrix",
        "Shop onboarding via invitation with email verification",
        "Subscription management and plan controls",
        "40+ API endpoints with comprehensive middleware"
      ]
    },
    uiFeatures: [
      "Modern POS interface with barcode scanning support",
      "Dashboard with today's KPIs, revenue charts, inventory status",
      "32 production-ready UI components",
      "Thermal receipt generation (80mm print)",
      "Advanced search, filter, and sort across all data"
    ],
    technicalFeatures: [
      "Express 5 with Mongoose 9 on MongoDB Atlas",
      "JWT authentication with refresh token rotation",
      "Rate limiting, bcrypt hashing, session management",
      "React 19 with Vite 8, Tailwind 4, Recharts",
      "40+ REST API endpoints with full CRUD operations"
    ],
    stats: {
      endpoints: "40+ APIs",
      components: "32 UI",
      billTypes: "3 Types",
      modules: "12 RBAC"
    },
    keyHighlights: [
      "Multi-tenant SaaS with subscription management",
      "Full POS with 3 bill types and GST calculations",
      "40+ API endpoints with RBAC permission matrix",
      "32 production-ready UI components",
      "Bulk CSV import for up to 3000 inventory items",
      "Customer credit tracking with FIFO payments"
    ]
  },
  {
    id: "9",
    title: "Real-Time Collaboration Platform",
    category: "Enterprise Solution",
    seoTitle: "Real-Time Collaboration Platform Development",
    seoDescription: "Custom collaboration platform with SSO, screen sharing and WebRTC audio and video calling. Enterprise software case study by Serviwo.",
    description: "Real-time chat and collaboration platform with SSO for secure company-only access. Screen sharing, full audio and video calling capabilities using WebRTC, typing indicators, message threading, and file sharing with preview support.",
    image: "/serviwo.png",
    visual: "call",
    demoUrl: "#",
    githubUrl: "#",
    technologies: ["Next.js", "Socket.IO", "Node.js", "MongoDB", "WebRTC"],
    coreFeatures: {
      "Communication": [
        "Real-time messaging with typing indicators",
        "Message threading and replies",
        "File sharing with preview support",
        "Audio and video calling via WebRTC",
        "Screen sharing for remote collaboration"
      ],
      "Enterprise Features": [
        "SSO for secure company-only access",
        "Channel and group management",
        "User presence and status indicators",
        "Search across messages and shared files",
        "Admin controls and user management"
      ]
    },
    uiFeatures: [
      "Real-time message interface with instant delivery",
      "Video call UI with screen sharing controls",
      "File preview with support for images, PDFs, and documents",
      "Responsive design for desktop and mobile"
    ],
    technicalFeatures: [
      "Socket.IO for real-time bidirectional communication",
      "WebRTC for peer-to-peer audio/video",
      "SSO integration for enterprise authentication",
      "MongoDB for message persistence and search"
    ],
    stats: {
      messaging: "Real-Time",
      calling: "Audio + Video",
      sharing: "Screen Share",
      auth: "SSO Secured"
    },
    keyHighlights: [
      "Real-time messaging with Socket.IO",
      "Audio/video calling via WebRTC",
      "Screen sharing for remote collaboration",
      "SSO for enterprise-grade security",
      "File sharing with preview support"
    ]
  },
  {
    id: "10",
    title: "FinTrack CRM",
    category: "Enterprise Solution",
    seoTitle: "Financial CRM Software Development",
    seoDescription: "Custom financial tracking CRM with asset management, loan tracking, automated PDF reporting and SMS alerts. Case study by Serviwo.",
    description: "Financial tracking platform with client portal, MMP dashboard, and admin CRM. Asset tracking, loan management, automated PDF report generation, SMS notification integration, and multi-level user access for financial advisors and their clients.",
    image: "/serviwo.png",
    visual: "finance",
    demoUrl: "#",
    githubUrl: "#",
    technologies: ["Next.js", "MongoDB", "GCP", "Payment Gateway", "PDF Generation"],
    coreFeatures: {
      "Financial Management": [
        "Asset tracking and portfolio management",
        "Loan management with amortization schedules",
        "Automated PDF report generation",
        "SMS notification integration for alerts",
        "Multi-level user access for advisors and clients"
      ],
      "Client Portal": [
        "Client dashboard with financial overview",
        "Document management and sharing",
        "Payment tracking and history",
        "Advisor communication channel",
        "Portfolio performance visualization"
      ]
    },
    uiFeatures: [
      "Clean financial dashboard with key metrics",
      "Interactive portfolio charts and graphs",
      "PDF report viewer and download interface",
      "Mobile-responsive client portal"
    ],
    technicalFeatures: [
      "GCP deployment with cloud storage",
      "Payment gateway integration",
      "Automated PDF generation pipeline",
      "SMS API integration for notifications"
    ],
    stats: {
      tracking: "Asset + Loan",
      reports: "Auto PDF",
      notifications: "SMS Alerts",
      access: "Multi-Level"
    },
    keyHighlights: [
      "Client portal with financial overview dashboards",
      "Asset tracking and loan management",
      "Automated PDF report generation",
      "SMS notification integration",
      "Multi-level access for advisors and clients"
    ]
  },
  {
    id: "11",
    title: "CSA Admin & User Portal",
    category: "Enterprise Solution",
    seoTitle: "Survey Management Portal Development",
    seoDescription: "Enterprise survey management system with granular role-based access and quarter-based performance tracking across business units. Case study by Serviwo.",
    description: "Enterprise survey management system with centralized admin control, granular role-based user access, and quarter-based performance tracking across multiple business units. Comprehensive reporting with exportable data and trend analysis.",
    image: "/serviwo.png",
    visual: "survey",
    demoUrl: "#",
    githubUrl: "#",
    technologies: ["React", "Node.js", "MongoDB", "Express", "JWT", "GCP"],
    coreFeatures: {
      "Survey Management": [
        "Centralized admin control for survey creation and distribution",
        "Quarter-based performance tracking across business units",
        "Granular role-based access for different user levels",
        "Comprehensive reporting with trend analysis",
        "Exportable data in multiple formats"
      ]
    },
    uiFeatures: [
      "Admin dashboard with survey overview and analytics",
      "User portal with assigned surveys and progress tracking",
      "Interactive charts for performance comparison",
      "Responsive design for all device sizes"
    ],
    technicalFeatures: [
      "JWT authentication with role-based middleware",
      "MongoDB aggregation for performance analytics",
      "GCP deployment with managed services",
      "RESTful API with comprehensive validation"
    ],
    stats: {
      tracking: "Quarter-Based",
      access: "Role-Based",
      reporting: "Comprehensive",
      deployment: "GCP"
    },
    keyHighlights: [
      "Enterprise survey management system",
      "Quarter-based performance tracking",
      "Centralized admin with role-based access",
      "Comprehensive reporting and analytics",
      "GCP deployment with JWT authentication"
    ]
  },
  {
    id: "12",
    title: "EduManage - School Management System",
    category: "Educational Platform",
    seoTitle: "School Management Software Development",
    seoDescription: "Custom school management software with 20+ pages and four user roles — admissions, fees, attendance and analytics. Case study by Serviwo.",
    description: "Comprehensive school management platform with 20+ pages covering complete academic administration, multi-role dashboards, and real-time analytics.",
    image: "/edu-vue-demo.png",
    visual: "attendance",
    demoUrl: "https://edu-vue-demo.vercel.app/",
    githubUrl: "#",
    technologies: ["React 18", "TypeScript", "Tailwind CSS", "Vite", "Recharts"],
    coreFeatures: {
      "Admin Dashboard": [
        "Student Management - Add, edit, view, and manage student records",
        "Teacher Management - Staff database with qualifications and assignments",
        "Fee Management - Payment tracking, overdue alerts, receipt generation",
        "Admission Processing - Multi-step admission forms with document verification",
        "Test Report Analytics - View and analyze all student test results"
      ],
      "Teacher Portal": [
        "My Classes - View assigned classes with schedules and student counts",
        "Student Grades - Enter and manage student performance data",
        "Test Report Creation - Create individual test reports with remarks",
        "Student Attendance - Mark daily attendance with parent notifications"
      ],
      "Parent & Student": [
        "Child Performance - Detailed academic progress and analysis",
        "Fee Status - Payment history, pending amounts, and payment options",
        "Attendance Tracking - Real-time attendance updates and summaries",
        "Marksheet Access - Download official examination results"
      ]
    },
    uiFeatures: [
      "Responsive Design - Works on desktop, tablet, and mobile devices",
      "Dark/Light Themes - Toggle between color schemes",
      "Role-Based Navigation - Different sidebar menus for each user type",
      "Interactive Charts - Data visualization with Recharts library",
      "Multi-Step Forms - Guided admission process with progress indicators"
    ],
    technicalFeatures: [
      "Error Boundaries - Graceful error recovery without app crashes",
      "Performance Optimized - Efficient React components with proper state management",
      "ARIA Compliance - Proper accessibility attributes",
      "Code Splitting - Efficient bundle loading"
    ],
    stats: {
      pages: "20+ Pages",
      userRoles: "4 Roles",
      students: "500+ Students",
      roles: "4 User Roles"
    },
    keyHighlights: [
      "20+ pages covering complete school administration",
      "4 user roles: Admin, Teacher, Parent, Student",
      "Multi-step admission workflows and fee management",
      "Real-time analytics with interactive charts",
      "Mobile responsive with dark/light themes"
    ]
  },
  {
    id: "13",
    title: "Sunrise Education Academy Website",
    category: "School Landing Page",
    seoTitle: "School Website Design & Development",
    seoDescription: "Professional school website with interactive galleries, achievement counters and newsletter integration. Web development case study by Serviwo.",
    description: "Professional school landing page built with Next.js showcasing programs, achievements, and community engagement for Sunrise Education Academy in Losal, Sikar.",
    image: "/Sunrise-Education-Academy-Losal-Sikar.png",
    visual: "website",
    demoUrl: "https://www.sunriselosal.com/",
    githubUrl: "#",
    technologies: ["Next.js", "React", "Tailwind CSS", "JavaScript"],
    coreFeatures: {
      "Homepage Sections": [
        "Hero Section - Welcome message with call-to-action buttons",
        "Gallery Showcase - Interactive photo gallery with categories",
        "Achievement Statistics - Excellence in numbers display",
        "Programs Overview - Academic programs and activities",
        "Testimonials - Parent and student feedback carousel"
      ],
      "Content Management": [
        "Photo Categories - School Events, Activities, Learning",
        "Program Details - Primary Education, STEM, Language Arts, Creative Arts",
        "Statistics Display - Student count, teacher count, programs",
        "Contact Integration - Phone, email, and location details"
      ]
    },
    uiFeatures: [
      "Responsive Design - Works perfectly on all devices",
      "Interactive Gallery - Categorized photo showcase with smooth transitions",
      "Animated Statistics - Eye-catching number counters",
      "Smooth Scrolling - Pleasant navigation experience"
    ],
    technicalFeatures: [
      "Next.js with server-side rendering",
      "SEO Optimized - Meta tags and semantic HTML",
      "Fast Loading - Optimized images and efficient code",
      "Newsletter Integration - Email subscription"
    ],
    stats: {
      students: "400+ Students",
      teachers: "15+ Teachers",
      programs: "10+ Programs",
      experience: "25+ Years"
    },
    keyHighlights: [
      "Professional school website with Next.js",
      "Interactive gallery with categorized photos",
      "Achievement statistics and program showcase",
      "SEO optimized with fast loading",
      "25+ years of educational legacy"
    ]
  },
  {
    id: "14",
    title: "Eatinout - Restaurant Deals Platform",
    category: "Subscription Platform",
    seoTitle: "Subscription Platform Development — Case Study",
    seoDescription: "Restaurant deals subscription platform with tiered membership, payment integration and partner management. Case study by Serviwo.",
    description: "Subscription-based restaurant deals platform connecting diners with exclusive offers. Features Stripe payments, restaurant partnerships, and deal redemption system.",
    image: "/Eatinout.png",
    visual: "deals",
    demoUrl: "https://www.eatinout.co.uk/",
    githubUrl: "#",
    technologies: ["React", "Next.js", "Stripe", "Node.js", "MongoDB"],
    coreFeatures: {
      "User Platform": [
        "Monthly Subscription - £4.99/month with Stripe integration",
        "Deal Browsing - Filter by area, cuisine, and dining type",
        "Code Redemption - Generate unique discount codes",
        "Savings Tracker - Track total savings and deal usage"
      ],
      "Restaurant Dashboard": [
        "Partner Registration - Easy restaurant onboarding",
        "Deal Management - Create and manage exclusive offers",
        "Analytics Dashboard - Track redemption rates and performance",
        "Revenue Tracking - Monitor partnership revenue"
      ],
      "Admin Panel": [
        "Subscription Management - Handle user payments and billing",
        "Restaurant Approval - Review and approve partners",
        "Payment Processing - Manage Stripe transactions",
        "Analytics & Reports - Platform-wide metrics"
      ]
    },
    uiFeatures: [
      "Interactive Map - Location-based restaurant discovery",
      "Advanced Filtering - Search by cuisine, area, and offer type",
      "Subscription Flow - Seamless Stripe checkout",
      "Mobile-optimized deal browsing"
    ],
    technicalFeatures: [
      "Stripe Integration - Secure subscription processing",
      "Geolocation Services - Location-based suggestions",
      "Unique code generation for deal redemption",
      "Email notifications for deals and subscriptions"
    ],
    stats: {
      subscription: "£4.99/month",
      savings: "Up to 50%",
      restaurants: "100+ Partners",
      model: "Subscription"
    },
    keyHighlights: [
      "Stripe subscription billing integration",
      "Multi-platform: User, Restaurant, Admin dashboards",
      "Location-based restaurant discovery",
      "Unique deal code generation and redemption",
      "Up to 50% savings on dining"
    ]
  },
  {
    id: "15",
    title: "Vedariya - Ayurvedic E-Commerce",
    category: "E-Commerce",
    seoTitle: "Ayurvedic E-Commerce Website Development",
    seoDescription: "Custom Ayurvedic skincare e-commerce website built with Next.js — SEO-optimised, conversion-focused and mobile-first. E-commerce case study by Serviwo.",
    description: "Premium Ayurvedic skincare e-commerce store with structured product layouts, SEO-optimized pages, and conversion-driven UI. Reusable component architecture, mobile-first responsive design, and optimized product discovery.",
    image: "/serviwo.png",
    visual: "storefront",
    demoUrl: "https://www.vedariya.com/",
    githubUrl: "#",
    technologies: ["Next.js", "MongoDB", "Tailwind CSS", "Vercel", "SEO"],
    coreFeatures: {
      "E-Commerce": [
        "Product catalog with categories and filtering",
        "SEO-optimized product pages with structured data",
        "Conversion-focused product layouts",
        "Mobile-first responsive shopping experience",
        "Fast page loads with Next.js optimization"
      ]
    },
    uiFeatures: [
      "Premium visual design with brand-consistent styling",
      "Structured product layouts for easy browsing",
      "Mobile-first responsive design",
      "Fast, smooth page transitions"
    ],
    technicalFeatures: [
      "Next.js with server-side rendering for SEO",
      "MongoDB for product data management",
      "Vercel deployment with edge optimization",
      "Structured data markup for search engines"
    ],
    stats: {
      design: "Premium UI",
      seo: "Optimized",
      mobile: "Mobile-First",
      performance: "Fast Loading"
    },
    keyHighlights: [
      "Premium Ayurvedic skincare e-commerce",
      "SEO-optimized with structured data",
      "Conversion-focused product layouts",
      "Mobile-first responsive design",
      "Next.js + Vercel for performance"
    ]
  },
  {
    id: "16",
    title: "Omplywoods - Plywood E-Commerce",
    category: "E-Commerce",
    seoTitle: "Plywood E-Commerce Website Development",
    seoDescription: "Complete e-commerce website for a plywood brand — product catalogue, order management and SEO. E-commerce development case study by Serviwo.",
    description: "Complete e-commerce website for a plywood brand with product catalog, categories, order management, and user-friendly shopping flow. Clean UI/UX optimized for SEO and conversions with high performance scores.",
    image: "/serviwo.png",
    visual: "catalog",
    demoUrl: "https://www.omplywoods.com/",
    githubUrl: "#",
    technologies: ["Next.js", "MongoDB", "Tailwind CSS", "TypeScript", "Vercel"],
    coreFeatures: {
      "E-Commerce Platform": [
        "Product catalog with categories and search",
        "Order management and tracking",
        "User-friendly shopping flow",
        "SEO-optimized pages for organic traffic",
        "High performance with optimized assets"
      ]
    },
    uiFeatures: [
      "Clean, modern product browsing interface",
      "Category-based product navigation",
      "Responsive design for all devices",
      "Fast page loads with optimized images"
    ],
    technicalFeatures: [
      "Next.js with TypeScript for type safety",
      "MongoDB for product and order data",
      "Vercel deployment with edge caching",
      "SEO optimization with meta tags and structured data"
    ],
    stats: {
      design: "Clean UI/UX",
      seo: "SEO Optimized",
      performance: "High Scores",
      responsive: "All Devices"
    },
    keyHighlights: [
      "Complete plywood e-commerce platform",
      "Product catalog with categories and search",
      "SEO optimized for organic traffic",
      "TypeScript + Next.js for reliability",
      "High performance scores"
    ]
  },
  {
    id: "17",
    title: "SilaiConnect - Tailor Management Platform",
    category: "Industry Solution",
    seoTitle: "Tailor Management Software Development",
    seoDescription: "Custom software digitising India's tailoring industry — digital measurements, staged order tracking, WhatsApp notifications. Case study by Serviwo.",
    description: "Platform digitizing India's tailoring industry. Digital measurement profiles, order tracking with multi-stage status updates, fabric and design photo documentation, billing with advance payments, WhatsApp notifications, and location-based tailor discovery.",
    image: "/serviwo.png",
    visual: "measure",
    demoUrl: "https://tailoring-app-orcin.vercel.app/",
    githubUrl: "#",
    technologies: ["Next.js", "Node.js", "MongoDB", "Google Maps", "WhatsApp API"],
    coreFeatures: {
      "Tailor Management": [
        "Digital measurement profiles for multiple garment types",
        "Order tracking: Received, Cutting, Stitching, Finishing, Ready, Delivered",
        "Fabric and design photo documentation per order",
        "Billing with advance payment tracking",
        "WhatsApp notifications for order status updates"
      ],
      "Customer Discovery": [
        "Location-based tailor search with Google Maps",
        "Tailor profiles with portfolio and specialties",
        "Customer measurement history and reorder support",
        "Rating and review system for quality tracking"
      ]
    },
    uiFeatures: [
      "Clean mobile-first interface for tailors",
      "Order status timeline with visual progress",
      "Photo capture for fabric and design references",
      "Map-based tailor discovery interface"
    ],
    technicalFeatures: [
      "Google Maps API for location-based services",
      "WhatsApp Business API for automated notifications",
      "MongoDB for flexible measurement data schemas",
      "Next.js with mobile-optimized rendering"
    ],
    stats: {
      industry: "Tailoring",
      tracking: "6-Stage Orders",
      notifications: "WhatsApp",
      discovery: "Location-Based"
    },
    keyHighlights: [
      "Digitizing India's tailoring industry",
      "Digital measurement profiles for all garment types",
      "6-stage order tracking with status updates",
      "WhatsApp notifications for customer communication",
      "Location-based tailor discovery with Google Maps"
    ]
  }
];

export type Project = typeof projectsData[0];
