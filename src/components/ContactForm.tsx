'use client';

import { motion } from 'framer-motion';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { site } from '@/data/site';

type FormData = {
  fullName: string;
  email: string;
  message: string;
};

/** Labels for the project types the CTA panel can deep-link with. */
const PROJECT_TYPES: Record<string, string> = {
  'ai-pipeline': 'AI & LLM pipeline',
  saas: 'SaaS platform',
  crm: 'Enterprise CRM / internal tools',
  commerce: 'E-commerce or POS',
  other: 'Something else',
};

function ContactFormInner() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [projectType, setProjectType] = useState('');
  const searchParams = useSearchParams();

  // The CTA panel deep-links here with ?type=..., so the enquiry arrives
  // already knowing what the visitor is after.
  useEffect(() => {
    const key = searchParams.get('type');
    if (key && PROJECT_TYPES[key]) setProjectType(PROJECT_TYPES[key]);
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, projectType }),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        throw new Error(payload.error || 'Something went wrong.');
      }

      setSubmitStatus('success');
      reset();
      setTimeout(() => setSubmitStatus('idle'), 8000);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Could not send. Please email us directly.'
      );
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col-reverse md:grid md:grid-cols-2 gap-12 items-start">
          {/* Left side - Text content (shown second on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight"
              >
                Don&apos;t settle for technology that holds you back
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg md:text-xl text-gray-700 leading-relaxed"
              >
                Your business&apos;s future is too important to trust to just any development shop. 
                Hand over your challenges to the team that&apos;s helped organizations like yours turn 
                operational bottlenecks into sustainable growth.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
            >
              <h3 className="text-2xl font-bold text-gray-900">Why Choose Us?</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary-600 text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Proven Track Record</h4>
                    <p className="text-gray-600">Enterprise experience with CRMs and healthcare systems</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary-600 text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Competitive Pricing</h4>
                    <p className="text-gray-600">Enterprise quality at affordable rates</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary-600 text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">End-to-End Support</h4>
                    <p className="text-gray-600">Comprehensive support from development to maintenance</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Right side - Contact form (shown first on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-2xl p-6 md:p-10 w-full"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">Request a Consultation</h2>
            
            {projectType && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 flex items-center gap-2.5 rounded-xl border border-primary-200 bg-primary-50 px-4 py-3"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="flex-none">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span className="text-sm text-primary-800">
                  Enquiring about <strong className="font-semibold">{projectType}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setProjectType('')}
                  className="ml-auto text-xs font-semibold text-primary-600 underline-offset-2 hover:underline"
                >
                  Change
                </button>
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="FULL NAME"
                  {...register('fullName', { required: 'Name is required' })}
                  className={`w-full px-4 md:px-6 py-3 md:py-4 bg-white/5 text-white border-2 ${
                    errors.fullName ? 'border-red-500' : 'border-white/10'
                  } rounded-xl focus:outline-none focus:border-primary-400 transition-colors placeholder-slate-400 text-sm md:text-base`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-sm text-red-500">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <input
                  type="email"
                  placeholder="EMAIL"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  className={`w-full px-4 md:px-6 py-3 md:py-4 bg-white/5 text-white border-2 ${
                    errors.email ? 'border-red-500' : 'border-white/10'
                  } rounded-xl focus:outline-none focus:border-primary-400 transition-colors placeholder-slate-400 text-sm md:text-base`}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              <div>
                <textarea
                  placeholder="MESSAGE"
                  rows={5}
                  {...register('message', { required: 'Message is required' })}
                  className={`w-full px-4 md:px-6 py-3 md:py-4 bg-white/5 text-white border-2 ${
                    errors.message ? 'border-red-500' : 'border-white/10'
                  } rounded-xl focus:outline-none focus:border-primary-400 transition-colors placeholder-slate-400 resize-none text-sm md:text-base md:rows-6`}
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full bg-primary-400 hover:bg-primary-500 text-white font-bold py-3 md:py-4 px-6 md:px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl uppercase tracking-wide text-sm md:text-base ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? 'Sending...' : 'Request a Consultation'}
              </motion.button>

              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl"
                >
                  Thank you! Our team will get back to you within 24 hours.
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl"
                >
                  {errorMessage || 'Something went wrong. Please try again or email us directly.'}
                </motion.div>
              )}
            </form>

            <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-gray-200">
              <p className="text-gray-600 text-center text-sm md:text-base">
                Or reach out directly at{' '}
                <a href={site.emailHref} className="text-primary-600 font-semibold hover:underline break-all">
                  {site.email}
                </a>
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:border-primary-600 hover:text-primary-600"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.81.36 1.61.68 2.38a2 2 0 0 1-.45 2.11L8.09 9.45a16 16 0 0 0 6 6l1.24-1.24a2 2 0 0 1 2.11-.45c.77.32 1.57.55 2.38.68A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {site.phone}
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:border-emerald-500 hover:text-emerald-600"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.25 8.24a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 10.4c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01a.92.92 0 0 0-.67.31c-.23.25-.88.86-.88 2.1 0 1.23.9 2.42 1.03 2.59.12.17 1.76 2.69 4.27 3.77.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function ContactForm() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ContactFormInner />
    </Suspense>
  );
}
