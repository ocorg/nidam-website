'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { MessageCircle, FileText } from 'lucide-react';
import { Link } from '@/lib/navigation';
import ZelligePattern from '@/components/ui/ZelligePattern';
import { whatsappUrl } from '@/content/site';

export default function CTASection() {
  const t = useTranslations('cta_section');
  const tWa = useTranslations('whatsapp');
  const tNav = useTranslations('nav');

  return (
    <section
      className="relative overflow-hidden bg-nidam-navy py-24"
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
          className="flex flex-wrap gap-4 justify-center mt-10"
        >
          {/* WhatsApp */}
          <a
            href={whatsappUrl(tWa('prefill'))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-nidam-navy font-semibold rounded-full px-7 py-3.5 text-sm
                       hover:bg-nidam-green-soft transition-colors duration-200"
          >
            <MessageCircle size={18} aria-hidden="true" />
            {t('whatsapp_cta')}
          </a>

          {/* Request a quote */}
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white font-semibold rounded-full px-7 py-3.5 text-sm
                       hover:bg-white/10 transition-colors duration-200"
          >
            <FileText size={18} aria-hidden="true" />
            {tNav('cta')}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
