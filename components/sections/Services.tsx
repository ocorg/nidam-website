'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ShoppingCart, Users, Settings2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ServiceCard {
  icon: React.ReactNode;
  titleKey: string;
  descKey: string;
  badgeKey: string;
}

const CARDS: ServiceCard[] = [
  {
    icon: <ShoppingCart size={24} className="text-[#09B43A]" aria-hidden="true" />,
    titleKey: 'card1_title',
    descKey:  'card1_desc',
    badgeKey: 'card1_badge',
  },
  {
    icon: <Users size={24} className="text-[#09B43A]" aria-hidden="true" />,
    titleKey: 'card2_title',
    descKey:  'card2_desc',
    badgeKey: 'card2_badge',
  },
  {
    icon: <Settings2 size={24} className="text-[#09B43A]" aria-hidden="true" />,
    titleKey: 'card3_title',
    descKey:  'card3_desc',
    badgeKey: 'card3_badge',
  },
];

export default function Services() {
  const t = useTranslations('services');

  return (
    <section
      id="services"
      className="py-24 bg-white"
      aria-labelledby="services-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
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
            id="services-title"
            className="text-4xl font-bold text-[#1B2D4F] mt-2"
          >
            {t('title')}
          </h2>
          <p className="text-lg text-[#4A5568] max-w-xl mx-auto mt-3 leading-relaxed">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CARDS.map(({ icon, titleKey, descKey, badgeKey }, i) => (
            <motion.div
              key={titleKey}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col gap-4 bg-white border border-[#E2E8F0] rounded-2xl p-8 cursor-default
                         transition-all duration-200
                         hover:border-[#09B43A] hover:shadow-lg hover:-translate-y-1"
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl bg-[#F0FBF3] flex items-center justify-center flex-shrink-0"
                aria-hidden="true"
              >
                {icon}
              </div>

              {/* Text */}
              <h3 className="text-xl font-bold text-[#1B2D4F]">
                {t(titleKey)}
              </h3>
              <p className="text-[#4A5568] text-sm leading-relaxed flex-1">
                {t(descKey)}
              </p>

              {/* Badge */}
              <div>
                <Badge variant="default">{t(badgeKey)}</Badge>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
