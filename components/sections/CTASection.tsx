'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { MessageCircle, CalendarDays } from 'lucide-react';
import ZelligePattern from '@/components/ui/ZelligePattern';
import { WHATSAPP_URL, CALENDLY_URL } from '@/lib/constants';

export default function CTASection() {
  const t = useTranslations('cta_section');

  return (
    <section
      className="relative overflow-hidden bg-[#1B2D4F] py-24"
      aria-labelledby="cta-title"
    >
      <ZelligePattern id="cta" color="white" opacity={0.04} />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
        {/* Title */}
        <motion.h2
          id="cta-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-white leading-tight"
        >
          {t('title')}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg text-white/70 mt-4 leading-relaxed"
        >
          {t('subtitle')}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-4 justify-center mt-10 rtl:flex-row-reverse"
        >
          {/* WhatsApp */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Écrire sur WhatsApp"
            className="inline-flex items-center gap-2 bg-white text-[#1B2D4F] font-semibold rounded-full px-7 py-3.5 text-sm
                       hover:bg-[#F0FBF3] transition-colors duration-200"
          >
            <MessageCircle size={18} aria-hidden="true" />
            {t('whatsapp_cta')}
          </a>

          {/* Calendly */}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Réserver un créneau"
            className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white font-semibold rounded-full px-7 py-3.5 text-sm
                       hover:bg-white/10 transition-colors duration-200"
          >
            <CalendarDays size={18} aria-hidden="true" />
            {t('calendly_cta')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
