import { useTranslations } from 'next-intl';
import Reveal from '@/components/ui/Reveal';
import SplitTitle from '@/components/ui/SplitTitle';

const ITEMS = ['systems', 'custom', 'diagnostic'] as const;

/** Three facts, set very large. */
export default function KeyNumbers() {
  const t = useTranslations('home.numbers');
  return (
    <section aria-label={t('label')} className="bg-nidam-surface pb-10 pt-20 md:pt-28">
      <dl className="mx-auto grid max-w-7xl gap-y-10 px-5 sm:grid-cols-[0.8fr_1.1fr_1fr] sm:gap-x-8 sm:px-6 lg:px-8">
        {ITEMS.map((key, i) => (
          <Reveal key={key} delay={i * 0.1} className="reveal-group flex flex-col">
            <dt className="order-2 mt-2 text-base text-nidam-muted md:text-lg">{t(`${key}_label`)}</dt>
            <dd className="order-1 whitespace-nowrap text-7xl font-semibold leading-none tracking-[-0.05em] text-nidam-navy md:text-[6rem] lg:text-[8rem]">
              <span className={/[\u0600-\u06FF]/.test(t(`${key}_value`)) ? '' : 'ltr-numbers'}><SplitTitle text={t(`${key}_value`)} from={i * 2} /></span>
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
