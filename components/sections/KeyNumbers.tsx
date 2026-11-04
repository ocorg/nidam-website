import { useTranslations } from 'next-intl';
import Reveal from '@/components/ui/Reveal';

const ITEMS = ['systems', 'custom', 'diagnostic'] as const;

export default function KeyNumbers() {
  const t = useTranslations('home.numbers');

  return (
    <section aria-label={t('label')} className="bg-nidam-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="grid divide-y divide-nidam-line rounded-[12px] border border-nidam-line bg-white shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse">
          {ITEMS.map((key, i) => (
            <Reveal key={key} delay={i * 0.08} className="flex flex-col items-center gap-1 px-6 py-7 text-center">
              <dt className="order-2 text-sm text-nidam-muted">{t(`${key}_label`)}</dt>
              <dd className="order-1 text-3xl font-bold text-nidam-navy md:text-4xl">{t(`${key}_value`)}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
