import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LiquidGround from "@/components/LiquidGround";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteUrl = "https://www.serviwo.com";
const siteName = "Serviwo - AI & Full Stack Development Agency";
const siteDescription = "Software development agency specializing in AI document processing pipelines, LLM integrations (Claude API, OpenAI), enterprise CRM, healthcare SaaS, and full stack web platforms. 17 production projects delivered using Next.js, React, Node.js, NestJS, and cloud infrastructure.";

const themeScript =
  "try{var d=document.documentElement;if(localStorage.getItem('theme')==='light')d.classList.remove('dark');" +
  // The entrance plays once per visit (per tab), and never with reduced motion,
  // data saver, a slow connection or a low-memory phone, nor without a
  // graphics chip (WebGL on the processor would freeze the page). The wordmark
  // is requested here so it is ready when React starts.
  "var n=navigator,c=n.connection||{},s=sessionStorage;" +
  "if(!s.getItem('serviwo.intro')&&!document.hidden" +
  "&&!matchMedia('(prefers-reduced-motion: reduce)').matches" +
  "&&!c.saveData&&!/2g|3g/.test(c.effectiveType||'')" +
  "&&!(n.deviceMemory<=4&&matchMedia('(max-width: 768px)').matches)){" +
  "s.setItem('serviwo.intro','1');" +
  "var g=document.createElement('canvas').getContext('webgl2',{failIfMajorPerformanceCaveat:true})," +
  "x=g&&g.getExtension('WEBGL_debug_renderer_info'),l=g&&g.getExtension('WEBGL_lose_context');" +
  "if(g&&!/swiftshader|llvmpipe|software/i.test(x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'')){" +
  "d.classList.add('intro');new Image().src='/serviwo-logo.png'}" +
  "l&&l.loseContext()}}catch(e){}";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1626" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Serviwo | AI & Full Stack Development Agency",
    template: "%s | Serviwo"
  },
  description: siteDescription,
  keywords: [
    "AI development agency",
    "AI document processing pipeline",
    "Claude API integration",
    "OpenAI developer",
    "LLM application development",
    "full stack developer",
    "Next.js developer",
    "React developer",
    "Node.js developer",
    "NestJS developer",
    "TypeScript developer",
    "CRM development",
    "healthcare SaaS",
    "enterprise web applications",
    "SaaS development",
    "multi-tenant SaaS",
    "custom web applications",
    "Hatchet job orchestration",
    "Supabase developer",
    "AI pipeline development"
  ],
  authors: [{ name: "Serviwo" }],
  creator: "Serviwo",
  publisher: "Serviwo",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Serviwo | AI & Full Stack Development Agency",
    description: siteDescription,
    siteName: siteName,
    images: [
      {
        url: `${siteUrl}/serviwo.png`,
        width: 4000,
        height: 1000,
        alt: "Serviwo - AI & Full Stack Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Serviwo | AI & Full Stack Development Agency",
    description: siteDescription,
    images: [`${siteUrl}/serviwo.png`],
    creator: "@serviwo",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${plusJakartaSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Dark is the default; a saved light choice, and the entrance, are applied before first paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-body antialiased">
        <LiquidGround
          glow
          className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-screen w-full"
          style={{ height: "100lvh" }}
        />
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
