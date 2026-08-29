'use client';

import { motion } from 'framer-motion';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';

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
                  className={`w-full px-4 md:px-6 py-3 md:py-4 bg-gray-100 border-2 ${
                    errors.fullName ? 'border-red-500' : 'border-transparent'
                  } rounded-xl focus:outline-none focus:border-primary-500 transition-colors placeholder-gray-400 text-sm md:text-base`}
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
                  className={`w-full px-4 md:px-6 py-3 md:py-4 bg-gray-100 border-2 ${
                    errors.email ? 'border-red-500' : 'border-transparent'
                  } rounded-xl focus:outline-none focus:border-primary-500 transition-colors placeholder-gray-400 text-sm md:text-base`}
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
                  className={`w-full px-4 md:px-6 py-3 md:py-4 bg-gray-100 border-2 ${
                    errors.message ? 'border-red-500' : 'border-transparent'
                  } rounded-xl focus:outline-none focus:border-primary-500 transition-colors placeholder-gray-400 resize-none text-sm md:text-base md:rows-6`}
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
                <a href="mailto:aarti.jakhar.dev@gmail.com" className="text-primary-600 font-semibold hover:underline break-all">
                  aarti.jakhar.dev@gmail.com
                </a>
              </p>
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
