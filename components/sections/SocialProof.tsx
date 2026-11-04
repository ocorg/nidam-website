'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { CheckCircle2, Zap, Star } from 'lucide-react';

interface StatItem {
  icon: React.ReactNode;
  valueKey: string;
  labelKey: string;
}

export default function SocialProof() {
  const t = useTranslations('social_proof');

  const stats: StatItem[] = [
    {
      icon: <CheckCircle2 size={24} className="text-nidam-green-dark" aria-hidden="true" />,
      valueKey: 'stat1_value',
      labelKey: 'stat1_label',
    },
    {
      icon: <Zap size={24} className="text-nidam-green-dark" aria-hidden="true" />,
      valueKey: 'stat2_value',
      labelKey: 'stat2_label',
    },
    {
      icon: <Star size={24} className="text-nidam-green-dark" aria-hidden="true" />,
      valueKey: 'stat3_value',
      labelKey: 'stat3_label',
    },
  ];

  return (
    <div
      className="w-full bg-nidam-green-soft border-y py-6"
      style={{ borderColor: 'rgba(9, 180, 58, 0.2)' }}
      aria-label="Indicateurs clés"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:justify-around gap-6 md:gap-4">
          {stats.map(({ icon, valueKey, labelKey }, i) => (
            <motion.div
              key={valueKey}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="flex items-center gap-3 justify-center md:justify-start"
            >
              {icon}
              <div>
                <p className="text-3xl font-bold text-nidam-navy leading-none ltr-numbers">
                  {t(valueKey)}
                </p>
                <p className="text-sm text-nidam-muted mt-0.5">{t(labelKey)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
