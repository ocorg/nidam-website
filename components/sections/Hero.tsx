'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { MessageCircle } from 'lucide-react';
import ZelligePattern from '@/components/ui/ZelligePattern';
import { whatsappUrl } from '@/content/site';

/* ── Browser-chrome SaaS mockup ─────────────────────────────────── */
function BrowserMockup() {
  const bars = [58, 42, 80, 52, 68, 38, 90];

  return (
    <div className="rounded-2xl shadow-2xl overflow-hidden bg-white border border-nidam-line">
      {/* Browser chrome */}
      <div className="bg-nidam-navy px-4 py-3 flex items-center gap-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-nidam-navy-deep rounded-full px-4 py-1.5">
          <span className="text-[10px] text-white/30 select-none">
            nidam-terminal.vercel.app
          </span>
        </div>
      </div>

      {/* Dashboard layout */}
      <div className="flex" style={{ height: '300px' }}>
        {/* Sidebar */}
        <div className="w-12 bg-nidam-navy flex flex-col items-center pt-4 pb-4 gap-4 flex-shrink-0">
          {/* Active nav item */}
          <div
            className="w-8 h-8 rounded-xl bg-nidam-green-dark flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="grid grid-cols-2 gap-0.5">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="w-1.5 h-1.5 bg-white rounded-sm" />
              ))}
            </div>
          </div>
          {/* Inactive nav items */}
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-7 h-1.5 bg-white/15 rounded-full"
              aria-hidden="true"
            />
          ))}
        </div>

        {/* Main area */}
        <div className="flex-1 bg-nidam-surface p-4 overflow-hidden">
          {/* Page title placeholder */}
          <div className="flex items-center justify-between mb-3">
            <div className="w-24 h-2.5 bg-nidam-navy/25 rounded-full" aria-hidden="true" />
            <div className="w-16 h-6 bg-nidam-green-dark/80 rounded-full" aria-hidden="true" />
          </div>

          {/* KPI cards */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[
              { label: 'Ventes', val: '142', color: 'bg-nidam-green-dark/70' },
              { label: 'Stock',  val: '1 247', color: 'bg-nidam-navy/50' },
              { label: 'Profit', val: '+18%',  color: 'bg-nidam-green-dark/50' },
            ].map(({ label, color }) => (
              <div
                key={label}
                className="bg-white rounded-xl p-2.5 shadow-sm border border-gray-100"
                aria-hidden="true"
              >
                <div className="text-[8px] text-gray-400 mb-1">{label}</div>
                <div className={`h-4 w-10 ${color} rounded`} />
              </div>
            ))}
          </div>

          {/* Bar chart */}
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <div className="w-14 h-2 bg-gray-200 rounded-full mb-3" aria-hidden="true" />
            <div
              className="flex items-end gap-1.5"
              style={{ height: '72px' }}
              aria-label="Graphique de performance simulé"
            >
              {bars.map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t transition-all ${
                    i === bars.length - 1
                      ? 'bg-nidam-green-dark'
                      : 'bg-nidam-navy/20'
                  }`}
                  style={{ height: `${h}%` }}
                  aria-hidden="true"
                />
              ))}
            </div>
            <div className="flex gap-1.5 mt-1.5" aria-hidden="true">
              {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
                <div key={i} className="flex-1 text-center text-[7px] text-gray-300">
                  {d}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Hero section ────────────────────────────────────────────────── */
export default function Hero() {
  const t = useTranslations('hero');
  const tWa = useTranslations('whatsapp');

  return (
    <section
      className="relative min-h-screen flex items-center bg-white overflow-hidden pt-16 md:pt-20"
      aria-labelledby="hero-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-hero gap-12 lg:gap-16 items-center">

          {/* ── Left: Text ────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {/* Live badge */}
            <div className="inline-flex items-center gap-2 bg-nidam-green-soft border border-green-200 rounded-full px-4 py-1.5 mb-6">
              <span
                className="w-2 h-2 rounded-full bg-nidam-green-dark animate-pulse flex-shrink-0"
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-green-700">
                {t('badge')}
              </span>
            </div>

            {/* Headline */}
            <h1
              id="hero-title"
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-nidam-navy leading-tight"
            >
              {t('title')}
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-nidam-muted max-w-lg mt-4 leading-relaxed">
              {t('subtitle')}
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href={whatsappUrl(tWa('prefill'))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-nidam-green-dark text-white rounded-full px-6 py-3 font-semibold hover:bg-nidam-green-darker transition-colors duration-200 text-sm"
              >
                <MessageCircle size={18} aria-hidden="true" />
                {t('cta_primary')}
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border-2 border-nidam-navy text-nidam-navy rounded-full px-6 py-3 font-semibold hover:bg-nidam-navy hover:text-white transition-colors duration-200 text-sm"
              >
                {t('cta_secondary')}
              </a>
            </div>
          </motion.div>

          {/* ── Right: Visual ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="relative flex items-center justify-center"
          >
            {/* Zellige pattern background for this column */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl" aria-hidden="true">
              <ZelligePattern id="hero" opacity={0.08} color="rgb(0 173 60)" />
            </div>

            {/* Browser mockup with hover rotation */}
            <motion.div
              initial={{ rotate: 3 }}
              whileHover={{ rotate: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative z-10 w-full max-w-lg"
            >
              <BrowserMockup />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
