'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { CheckCircle2 } from 'lucide-react';
import { whatsappUrl } from '@/content/site';

/* ── Feature row ─────────────────────────────────────────────────── */
function Feature({ label }: { label: string }) {
  return (
    <li className="flex items-start gap-2">
      <CheckCircle2
        size={18}
        className="text-nidam-green-dark flex-shrink-0 mt-0.5"
        aria-hidden="true"
      />
      <span className="text-sm text-nidam-muted">{label}</span>
    </li>
  );
}

/* ── Pricing section ─────────────────────────────────────────────── */
export default function Pricing() {
  const t = useTranslations('pricing');
  const tWa = useTranslations('whatsapp');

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
          <p className="text-sm font-semibold uppercase tracking-widest text-nidam-green-dark">
            {t('label')}
          </p>
          <h2
            id="pricing-title"
            className="text-4xl font-bold text-nidam-navy mt-2 max-w-2xl mx-auto"
          >
            {t('title')}
          </h2>
          <p className="text-lg text-nidam-muted mt-3">{t('subtitle')}</p>
        </motion.div>

        {/* Cards — Growth is elevated via scale-105 on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start md:items-center">

          {/* ── STARTER ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="bg-white border border-nidam-line rounded-2xl p-8 flex flex-col"
          >
            <h3 className="text-2xl font-bold text-nidam-navy">{t('starter_title')}</h3>
            <p className="text-sm text-nidam-muted mt-1">{t('starter_tagline')}</p>

            <div className="mt-6">
              <p className="text-3xl font-bold text-nidam-navy ltr-numbers">
                {t('starter_price')}
              </p>
              <p className="text-sm text-nidam-muted">{t('starter_period')}</p>
              <p className="text-lg font-semibold text-nidam-green-dark mt-1 ltr-numbers">
                {t('starter_monthly')}
              </p>
            </div>

            <div className="border-t border-nidam-line my-6" />

            <ul className="space-y-3 flex-1">
              {starterFeatures.map((f) => <Feature key={f} label={f} />)}
            </ul>

            <a
              href={whatsappUrl(tWa('prefill'))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block w-full text-center border-2 border-nidam-navy text-nidam-navy rounded-full py-2.5 text-sm font-semibold hover:bg-nidam-navy hover:text-white transition-colors duration-200"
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
            className="relative bg-white border-2 border-nidam-green rounded-2xl p-8 flex flex-col shadow-xl md:scale-105 z-10"
          >
            {/* Popular badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="bg-nidam-green-dark text-white text-xs font-semibold rounded-full px-4 py-1 whitespace-nowrap">
                {t('growth_badge')}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-nidam-navy">{t('growth_title')}</h3>
            <p className="text-sm text-nidam-muted mt-1">{t('growth_tagline')}</p>

            <div className="mt-6">
              <p className="text-3xl font-bold text-nidam-navy ltr-numbers">
                {t('growth_price')}
              </p>
              <p className="text-sm text-nidam-muted">{t('growth_period')}</p>
              <p className="text-lg font-semibold text-nidam-green-dark mt-1 ltr-numbers">
                {t('growth_monthly')}
              </p>
            </div>

            <div className="border-t border-nidam-line my-6" />

            <ul className="space-y-3 flex-1">
              {growthFeatures.map((f) => <Feature key={f} label={f} />)}
            </ul>

            <a
              href={whatsappUrl(tWa('prefill'))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block w-full text-center bg-nidam-green-dark text-white rounded-full py-2.5 text-sm font-semibold hover:bg-nidam-green-darker transition-colors duration-200"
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
            className="bg-white border border-nidam-line rounded-2xl p-8 flex flex-col"
          >
            <h3 className="text-2xl font-bold text-nidam-navy">{t('scale_title')}</h3>
            <p className="text-sm text-nidam-muted mt-1">{t('scale_tagline')}</p>

            <div className="mt-6">
              <p className="text-3xl font-bold text-nidam-navy ltr-numbers">
                {t('scale_price')}
              </p>
              <p className="text-sm text-nidam-muted">{t('scale_period')}</p>
            </div>

            <div className="border-t border-nidam-line my-6" />

            <ul className="space-y-3 flex-1">
              {scaleFeatures.map((f) => <Feature key={f} label={f} />)}
            </ul>

            <a
              href={whatsappUrl(tWa('prefill'))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block w-full text-center border-2 border-nidam-navy text-nidam-navy rounded-full py-2.5 text-sm font-semibold hover:bg-nidam-navy hover:text-white transition-colors duration-200"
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
          className="text-center text-sm text-nidam-muted max-w-2xl mx-auto mt-10 leading-relaxed"
        >
          {t('pricing_note')}
        </motion.p>
      </div>
    </section>
  );
}
