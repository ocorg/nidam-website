import { use } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Search, PencilRuler, Rocket, GraduationCap, LifeBuoy, Users, PlayCircle, FileText, CalendarCheck, ChevronDown } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import Tiers from '@/components/sections/Tiers';
import Process from '@/components/sections/Process';
import CTASection from '@/components/sections/CTASection';
import { PRICING, formatPrice } from '@/content/pricing';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = async ({ params }: { params: Promise<{ locale: string }> }) =>
  pageMetadata((await params).locale, 'services', '/services');

const SERVICES = [
  { key: 'diagnostic', Icon: Search },
  { key: 'build', Icon: PencilRuler },
  { key: 'setup', Icon: Rocket },
  { key: 'training', Icon: GraduationCap },
  { key: 'support', Icon: LifeBuoy },
] as const;

const TRAINING = [
  { key: 'onboarding', Icon: Users },
  { key: 'videos', Icon: PlayCircle },
  { key: 'guide', Icon: FileText },
  { key: 'followup', Icon: CalendarCheck },
] as const;

const COMPARE_ROWS = ['for', 'tools', 'users', 'phone', 'price', 'training', 'hosting'] as const;

export default function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = use(params);
  setRequestLocale(l);
  const t = useTranslations('services');
  const locale = useLocale();
  const faq = t.raw('faq.items') as { q: string; a: string }[];

  const cell = (tier: 'essentiel' | 'pro', row: (typeof COMPARE_ROWS)[number]) =>
    row === 'price'
      ? t('compare.price_value', { price: formatPrice(PRICING[tier].from, locale) })
      : t(`compare.${tier}.${row}`);

  return (
    <main id="main">
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

      {/* What we do */}
      <section aria-labelledby="services-list" className="bg-nidam-surface py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="services-list" className="sr-only">{t('list_title')}</h2>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ key, Icon }, i) => (
              <Reveal as="li" key={key} delay={i * 0.06} className="rounded-[12px] border border-nidam-line bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-nidam-green-soft text-nidam-green-dark">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-nidam-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-nidam-navy">{t(`list.${key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-nidam-muted">{t(`list.${key}.desc`)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Tiers />

      {/* Side-by-side comparison */}
      <section aria-labelledby="compare-title" className="bg-white pb-20 md:pb-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 id="compare-title" className="mb-6 text-center text-2xl font-bold text-nidam-navy">{t('compare.title')}</h2>
            <table className="w-full table-fixed overflow-hidden rounded-[12px] border border-nidam-line text-sm">
              <thead className="bg-nidam-surface">
                <tr>
                  <th scope="col" className="w-[34%] p-3 text-start font-medium text-nidam-muted md:p-4"><span className="sr-only">{t('compare.criteria')}</span></th>
                  <th scope="col" className="p-3 text-start font-bold text-nidam-navy md:p-4">NIDAM Essentiel</th>
                  <th scope="col" className="p-3 text-start font-bold text-nidam-navy md:p-4">NIDAM Pro</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row} className="border-t border-nidam-line align-top">
                    <th scope="row" className="p-3 text-start font-medium text-nidam-muted md:p-4">{t(`compare.rows.${row}`)}</th>
                    <td className="break-words p-3 text-nidam-navy md:p-4">{cell('essentiel', row)}</td>
                    <td className="break-words p-3 text-nidam-navy md:p-4">{cell('pro', row)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* Training */}
      <section aria-labelledby="training-title" className="bg-nidam-surface py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="training-title" eyebrow={t('training.eyebrow')} title={t('training.title')} subtitle={t('training.subtitle')} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRAINING.map(({ key, Icon }, i) => (
              <Reveal as="li" key={key} delay={i * 0.06} className="rounded-[12px] border border-nidam-line bg-white p-6">
                <Icon size={24} className="text-nidam-green-dark" aria-hidden="true" />
                <h3 className="mt-4 font-bold text-nidam-navy">{t(`training.items.${key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-nidam-muted">{t(`training.items.${key}.desc`)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Process />

      {/* FAQ: native details/summary, keyboard accessible without JavaScript */}
      <section aria-labelledby="faq-title" className="bg-nidam-surface py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="faq-title" eyebrow={t('faq.eyebrow')} title={t('faq.title')} />
          <div className="space-y-3">
            {faq.map(({ q, a }) => (
              <details key={q} className="group rounded-[12px] border border-nidam-line bg-white open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[12px] p-5 font-semibold text-nidam-navy
                                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown size={18} aria-hidden="true" className="shrink-0 text-nidam-muted transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-nidam-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
