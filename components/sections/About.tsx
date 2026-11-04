'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import NiDamIcon from '@/components/ui/NiDamIcon';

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
            <p className="text-sm font-semibold uppercase tracking-widest text-[#09B43A]">
              {t('label')}
            </p>

            <h2
              id="about-title"
              className="text-3xl font-bold text-[#1B2D4F] mt-2 rtl:text-right"
            >
              {t('title')}
            </h2>

            <p className="text-[#4A5568] mt-4 leading-relaxed rtl:text-right">
              {t('p1')}
            </p>
            <p className="text-[#4A5568] mt-3 leading-relaxed rtl:text-right">
              {t('p2')}
            </p>

            {/* Stats */}
            <div className="flex gap-8 mt-8 rtl:flex-row-reverse">
              <div>
                <p className="text-4xl font-bold text-[#09B43A] ltr-numbers">
                  {t('counter1_value')}
                </p>
                <p className="text-sm text-[#4A5568] mt-0.5">{t('counter1_label')}</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-[#09B43A] ltr-numbers">
                  {t('counter2_value')}
                </p>
                <p className="text-sm text-[#4A5568] mt-0.5">{t('counter2_label')}</p>
              </div>
            </div>

            {/* Link */}
            <a
              href="#services"
              aria-label={t('cta_link')}
              className="inline-flex items-center gap-2 mt-6 text-[#09B43A] font-semibold hover:underline group rtl:flex-row-reverse"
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
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-lg overflow-hidden">
              {/* Top: logo on green surface */}
              <div className="bg-[#F0FBF3] py-10 flex justify-center items-center">
                <NiDamIcon size={80} />
              </div>

              {/* Bottom: tech stack */}
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#4A5568] mb-4">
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
                      className="text-xs font-medium border border-[#1B2D4F] text-[#1B2D4F] rounded-full px-3 py-1"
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
