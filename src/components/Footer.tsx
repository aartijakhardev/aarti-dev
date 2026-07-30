'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';

export default function Footer() {
  const router = useRouter();
  const pathname = usePathname();

  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      if (pathname !== '/') {
        router.push('/' + href);
      } else {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-[1180px] mx-auto px-6 py-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Description + Team Links */}
          <div className="md:col-span-1">
            <div className="mb-5">
              <Image
                src="/amazing.png"
                alt="Serviwo"
                width={280}
                height={80}
                className="h-[26px] w-auto"
              />
            </div>
            <p className="text-slate-400 text-[15px] leading-relaxed mb-6">
              Software development agency specializing in AI document processing pipelines, LLM integrations, enterprise CRM, healthcare SaaS, and full stack web platforms.
            </p>

            {/* Aarti */}
            <p className="text-slate-500 text-xs font-semibold tracking-wide uppercase mb-2.5">Aarti Jakhar</p>
            <div className="flex flex-wrap gap-2 mb-5">
              <a href="https://github.com/aartiJakhar" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-slate-400 text-[13px] font-medium bg-white/[.06] border border-white/[.10] rounded-full px-3.5 py-1.5 hover:bg-white/[.12] hover:text-slate-200 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10z"/></svg>
                GitHub
              </a>
              <a href="https://in.linkedin.com/in/aarti-jakhar-developer" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-slate-400 text-[13px] font-medium bg-white/[.06] border border-white/[.10] rounded-full px-3.5 py-1.5 hover:bg-white/[.12] hover:text-slate-200 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 18V9.8H5.9V18h2.44zm-1.22-9.31c.85 0 1.38-.56 1.38-1.27-.02-.72-.53-1.27-1.36-1.27-.84 0-1.38.55-1.38 1.27s.53 1.27 1.36 1.27zm4.7 9.31v-4.57c0-.25.02-.49.09-.67.19-.49.63-.99 1.37-.99.97 0 1.36.74 1.36 1.82V18h2.44v-4.71c0-2.52-1.35-3.7-3.14-3.7-1.47 0-2.12.82-2.48 1.38h.02V9.8H9.38c.03.67 0 8.2 0 8.2h2.44z"/></svg>
                LinkedIn
              </a>
              <a href="mailto:aarti.jakhar.dev@gmail.com" className="inline-flex items-center gap-1.5 text-slate-400 text-[13px] font-medium bg-white/[.06] border border-white/[.10] rounded-full px-3.5 py-1.5 hover:bg-white/[.12] hover:text-slate-200 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
                Email
              </a>
            </div>

            {/* Kavita */}
            <p className="text-slate-500 text-xs font-semibold tracking-wide uppercase mb-2.5">Kavita Jakhar</p>
            <div className="flex flex-wrap gap-2">
              <a href="https://github.com/kavijakhar" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-slate-400 text-[13px] font-medium bg-white/[.06] border border-white/[.10] rounded-full px-3.5 py-1.5 hover:bg-white/[.12] hover:text-slate-200 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10z"/></svg>
                GitHub
              </a>
              <a href="https://www.upwork.com/freelancers/kavitajakhar" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-slate-400 text-[13px] font-medium bg-white/[.06] border border-white/[.10] rounded-full px-3.5 py-1.5 hover:bg-white/[.12] hover:text-slate-200 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.56 4.14a5.13 5.13 0 0 0-4.89 3.53c-.92-1.84-1.6-4.05-2-5.53H8v8.27c0 1.4-1.13 2.54-2.53 2.54S2.93 11.8 2.93 10.4V2.14H.07v8.27A5.4 5.4 0 0 0 5.47 15.8 5.4 5.4 0 0 0 10.87 10.41V8.97c.4 1.08.93 2.17 1.6 3.12l-1.37 8.05h2.93l1-5.87c.93.57 2 .93 3.13.93 2.93 0 5.33-2.4 5.33-5.53a5.37 5.37 0 0 0-4.93-5.53z"/></svg>
                Upwork
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-5">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-slate-400 hover:text-primary-400 transition-colors text-[15px]">Home</Link>
              </li>
              {['experience', 'services', 'projects', 'process', 'about'].map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => handleHashClick(e, `#${id}`)}
                    className="text-slate-400 hover:text-primary-400 transition-colors text-[15px] cursor-pointer capitalize"
                  >
                    {id}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-primary-400 transition-colors text-[15px]">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-5">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:aarti.jakhar.dev@gmail.com" className="flex items-center gap-3 text-slate-400 hover:text-primary-400 transition-colors text-[15px]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="flex-none">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                  aarti.jakhar.dev@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+917877265097" className="flex items-center gap-3 text-slate-400 hover:text-primary-400 transition-colors text-[15px]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="flex-none">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.81.36 1.61.68 2.38a2 2 0 0 1-.45 2.11L8.09 9.45a16 16 0 0 0 6 6l1.24-1.24a2 2 0 0 1 2.11-.45c.77.32 1.57.55 2.38.68A2 2 0 0 1 22 16.92z" />
                  </svg>
                  +91 7877 265097
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-8 text-center text-slate-500 text-sm">
          &copy; 2026 Serviwo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
