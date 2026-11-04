'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import Logo from '@/components/ui/Logo';

export default function About() {
  const t = useTranslations('about');

  return (
    <section
      id="about"
      className="py-24 bg-white"
      aria-labelledby="about-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-about gap-12 items-center">

          {/* ── Left: Text ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-nidam-green-dark">
              {t('label')}
            </p>

            <h2
              id="about-title"
              className="text-3xl font-bold text-nidam-navy mt-2"
            >
              {t('title')}
            </h2>

            <p className="text-nidam-muted mt-4 leading-relaxed">
              {t('p1')}
            </p>
            <p className="text-nidam-muted mt-3 leading-relaxed">
              {t('p2')}
            </p>

            {/* Stats */}
            <div className="flex gap-8 mt-8">
              <div>
                <p className="text-4xl font-bold text-nidam-green-dark ltr-numbers">
                  {t('counter1_value')}
                </p>
                <p className="text-sm text-nidam-muted mt-0.5">{t('counter1_label')}</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-nidam-green-dark ltr-numbers">
                  {t('counter2_value')}
                </p>
                <p className="text-sm text-nidam-muted mt-0.5">{t('counter2_label')}</p>
              </div>
            </div>

            {/* Link */}
            <a
              href="#services"
              aria-label={t('cta_link')}
              className="inline-flex items-center gap-2 mt-6 text-nidam-green-dark font-semibold hover:underline group"
            >
              {t('cta_link')}
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 rtl:group-hover:translate-x-0"
              />
            </a>
          </motion.div>

          {/* ── Right: Visual card ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="bg-white rounded-2xl border border-nidam-line shadow-lg overflow-hidden">
              {/* Top: logo on green surface */}
              <div className="bg-nidam-green-soft py-10 flex justify-center items-center">
                <Logo variant="emblem" className="h-20" />
              </div>

              {/* Bottom: tech stack */}
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-nidam-muted mb-4">
                  {t('stack_title')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Next.js',
                    'TypeScript',
                    'Tailwind CSS',
                    'Supabase',
                    'Vercel',
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium border border-nidam-navy text-nidam-navy rounded-full px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
