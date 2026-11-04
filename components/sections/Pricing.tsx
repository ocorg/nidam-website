'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { CheckCircle2 } from 'lucide-react';
import { WHATSAPP_URL, CALENDLY_URL } from '@/lib/constants';

/* ── Feature row ─────────────────────────────────────────────────── */
function Feature({ label }: { label: string }) {
  return (
    <li className="flex items-start gap-2">
      <CheckCircle2
        size={18}
        className="text-[#09B43A] flex-shrink-0 mt-0.5"
        aria-hidden="true"
      />
      <span className="text-sm text-[#4A5568]">{label}</span>
    </li>
  );
}

/* ── Pricing section ─────────────────────────────────────────────── */
export default function Pricing() {
  const t = useTranslations('pricing');

  const starterFeatures = [
    t('feature_stocks'),
    t('feature_training_2h'),
    t('feature_docs'),
    t('feature_hosting'),
    t('feature_deploy_14'),
  ];

  const growthFeatures = [
    ...starterFeatures,
    t('feature_3_modules'),
    t('feature_integrations'),
    t('feature_dashboard'),
    t('feature_training_4h'),
    t('feature_support'),
    t('feature_deploy_6w'),
  ];

  const scaleFeatures = [
    ...growthFeatures,
    t('feature_unlimited'),
    t('feature_audit'),
    t('feature_new_staff'),
    t('feature_response'),
  ];

  return (
    <section
      id="pricing"
      className="py-24 bg-white"
      aria-labelledby="pricing-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#09B43A]">
            {t('label')}
          </p>
          <h2
            id="pricing-title"
            className="text-4xl font-bold text-[#1B2D4F] mt-2 max-w-2xl mx-auto"
          >
            {t('title')}
          </h2>
          <p className="text-lg text-[#4A5568] mt-3">{t('subtitle')}</p>
        </motion.div>

        {/* Cards — Growth is elevated via scale-105 on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start md:items-center">

          {/* ── STARTER ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="bg-white border border-[#E2E8F0] rounded-2xl p-8 flex flex-col"
          >
            <h3 className="text-2xl font-bold text-[#1B2D4F]">{t('starter_title')}</h3>
            <p className="text-sm text-[#4A5568] mt-1">{t('starter_tagline')}</p>

            <div className="mt-6">
              <p className="text-3xl font-bold text-[#1B2D4F] ltr-numbers">
                {t('starter_price')}
              </p>
              <p className="text-sm text-[#4A5568]">{t('starter_period')}</p>
              <p className="text-lg font-semibold text-[#09B43A] mt-1 ltr-numbers">
                {t('starter_monthly')}
              </p>
            </div>

            <div className="border-t border-[#E2E8F0] my-6" />

            <ul className="space-y-3 flex-1">
              {starterFeatures.map((f) => <Feature key={f} label={f} />)}
            </ul>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Démarrer avec Starter"
              className="mt-8 block w-full text-center border-2 border-[#1B2D4F] text-[#1B2D4F] rounded-full py-2.5 text-sm font-semibold hover:bg-[#1B2D4F] hover:text-white transition-colors duration-200"
            >
              {t('cta_start')}
            </a>
          </motion.div>

          {/* ── GROWTH (elevated) ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative bg-white border-2 border-[#09B43A] rounded-2xl p-8 flex flex-col shadow-xl md:scale-105 z-10"
          >
            {/* Popular badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="bg-[#09B43A] text-white text-xs font-semibold rounded-full px-4 py-1 whitespace-nowrap">
                {t('growth_badge')}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-[#1B2D4F]">{t('growth_title')}</h3>
            <p className="text-sm text-[#4A5568] mt-1">{t('growth_tagline')}</p>

            <div className="mt-6">
              <p className="text-3xl font-bold text-[#1B2D4F] ltr-numbers">
                {t('growth_price')}
              </p>
              <p className="text-sm text-[#4A5568]">{t('growth_period')}</p>
              <p className="text-lg font-semibold text-[#09B43A] mt-1 ltr-numbers">
                {t('growth_monthly')}
              </p>
            </div>

            <div className="border-t border-[#E2E8F0] my-6" />

            <ul className="space-y-3 flex-1">
              {growthFeatures.map((f) => <Feature key={f} label={f} />)}
            </ul>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Démarrer avec Growth"
              className="mt-8 block w-full text-center bg-[#09B43A] text-white rounded-full py-2.5 text-sm font-semibold hover:bg-[#059429] transition-colors duration-200"
            >
              {t('cta_start')}
            </a>
          </motion.div>

          {/* ── SCALE ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white border border-[#E2E8F0] rounded-2xl p-8 flex flex-col"
          >
            <h3 className="text-2xl font-bold text-[#1B2D4F]">{t('scale_title')}</h3>
            <p className="text-sm text-[#4A5568] mt-1">{t('scale_tagline')}</p>

            <div className="mt-6">
              <p className="text-3xl font-bold text-[#1B2D4F] ltr-numbers">
                {t('scale_price')}
              </p>
              <p className="text-sm text-[#4A5568]">{t('scale_period')}</p>
            </div>

            <div className="border-t border-[#E2E8F0] my-6" />

            <ul className="space-y-3 flex-1">
              {scaleFeatures.map((f) => <Feature key={f} label={f} />)}
            </ul>

            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Prendre rendez-vous pour Scale"
              className="mt-8 block w-full text-center border-2 border-[#1B2D4F] text-[#1B2D4F] rounded-full py-2.5 text-sm font-semibold hover:bg-[#1B2D4F] hover:text-white transition-colors duration-200"
            >
              {t('cta_book')}
            </a>
          </motion.div>
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-sm text-[#4A5568] max-w-2xl mx-auto mt-10 leading-relaxed"
        >
          {t('pricing_note')}
        </motion.p>
      </div>
    </section>
  );
}
