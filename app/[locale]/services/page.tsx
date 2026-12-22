import { use } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Plus } from 'lucide-react';
import ScrollMotion from '@/components/motion/ScrollMotion';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ZelligePattern from '@/components/ui/ZelligePattern';
import Tiers from '@/components/sections/Tiers';
import Process from '@/components/sections/Process';
import CTASection from '@/components/sections/CTASection';
import { PRICING, formatPrice, type Tier } from '@/content/pricing';
import { getProject } from '@/content/projects';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = async ({ params }: { params: Promise<{ locale: string }> }) =>
  pageMetadata((await params).locale, 'services', '/services');

// Tile look per service: five services, five tiles, the build in the middle with a real screen
const SERVICES = [
  { key: 'diagnostic', tile: 'bg-nidam-green-dark text-white', text: 'text-white' },
  { key: 'build', tile: 'bg-nidam-navy-ink text-white md:col-span-2 lg:col-span-1 lg:row-span-2', text: 'text-white/75' },
  { key: 'setup', tile: 'bg-white text-nidam-navy ring-1 ring-inset ring-nidam-line', text: 'text-nidam-muted' },
  { key: 'training', tile: 'bg-nidam-green-soft text-nidam-navy', text: 'text-nidam-navy/80' },
  { key: 'support', tile: 'bg-white text-nidam-navy ring-1 ring-inset ring-nidam-line', text: 'text-nidam-muted' },
] as const;

const TRAINING = ['onboarding', 'videos', 'guide', 'followup'] as const;
const COMPARE_ROWS = ['for', 'tools', 'users', 'phone', 'internet', 'updates', 'price', 'training', 'hosting'] as const;
const COMPARE_TIERS = ['essentiel', 'local', 'pro'] as const;

export default function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = use(params);
  setRequestLocale(l);
  const t = useTranslations('services');
  const tTiers = useTranslations('home.tiers');
  const locale = useLocale();
  const faq = t.raw('faq.items') as { q: string; a: string }[];
  const phone = getProject('electro-zaki')!.shots.mobile!;

  const cell = (tier: Tier, row: (typeof COMPARE_ROWS)[number]) =>
    row === 'price'
      ? t('compare.price_value', { price: formatPrice(PRICING[tier].from, locale) })
      : t(`compare.${tier}.${row}`);

  return (
    <main id="main">
      <PageHeader title={t('title')} subtitle={t('subtitle')} />

      {/* What we do */}
      <section aria-labelledby="services-list" className="bg-nidam-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 id="services-list" className="sr-only">{t('list_title')}</h2>
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1fr_1.25fr_1fr] lg:grid-rows-[1fr_1fr]">
            {SERVICES.map(({ key, tile, text }, i) => (
              <Reveal as="li" key={key} delay={(i % 3) * 0.08} className={`relative flex flex-col overflow-hidden rounded-[12px] p-6 sm:p-8 ${tile}`}>
                {key === 'diagnostic' && <ZelligePattern id="tile-diagnostic" color="white" opacity={0.28} className="[mask-image:radial-gradient(90%_80%_at_100%_100%,black,transparent)]" />}
                {key === 'setup' && <div aria-hidden="true" className="cells absolute inset-0 [mask-image:linear-gradient(to_top,black,transparent_60%)]" />}
                <h3 className="relative text-2xl font-semibold tracking-[-0.02em] lg:text-[1.75rem] lg:leading-tight">{t(`list.${key}.title`)}</h3>
                <p className={`relative mt-3 max-w-[48ch] leading-relaxed ${text}`}>{t(`list.${key}.desc`)}</p>
                {key === 'build' && (
                  <div aria-hidden="true" dir="ltr" className="relative -mb-8 mt-8 h-72 sm:-mb-10 lg:h-auto lg:min-h-[22rem] lg:flex-1">
                    <div className="absolute left-1/2 top-0 w-60 -translate-x-1/2 overflow-hidden rounded-[28px] bg-nidam-navy p-1.5 ring-1 ring-white/20 lg:w-[17rem]">
                      <Image src={phone} alt="" width={780} height={1688} sizes="272px" className="h-auto w-full rounded-[22px]" />
                    </div>
                  </div>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Tiers />

      {/* Side-by-side comparison */}
      <section aria-labelledby="compare-title" className="bg-white pb-20 md:pb-32">
        <Reveal className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 id="compare-title" className="mb-8 text-2xl font-semibold tracking-[-0.02em] text-nidam-navy sm:text-3xl">{t('compare.title')}</h2>
          {/* Phones: each criterion gets its own line above the three answers. The roles keep it a table for screen readers. */}
          <table role="table" className="block w-full table-fixed text-sm sm:table sm:text-base lg:text-lg">
            <thead role="rowgroup" className="block sm:table-header-group">
              <tr role="row" className="grid grid-cols-3 sm:table-row">
                <th role="columnheader" scope="col" className="sr-only text-start sm:not-sr-only sm:w-[19%] sm:pb-4"><span className="sr-only">{t('compare.criteria')}</span></th>
                {COMPARE_TIERS.map((tier) => (
                  <th key={tier} role="columnheader" scope="col" className={`px-2 pb-4 pt-4 text-start align-top font-semibold text-nidam-navy sm:px-5 ${tier === 'pro' ? 'rounded-t-[12px] bg-nidam-green-soft' : ''}`}>{tTiers(`${tier}.name`)}</th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className="block sm:table-row-group">
              {COMPARE_ROWS.map((row) => (
                <tr key={row} role="row" className="group grid grid-cols-3 align-top sm:table-row">
                  <th role="rowheader" scope="row" className="col-span-3 px-2 pb-1 pt-5 text-start font-normal text-nidam-muted sm:py-4 sm:pe-3 sm:ps-0">{t(`compare.rows.${row}`)}</th>
                  {COMPARE_TIERS.map((tier) => (
                    <td key={tier} role="cell" className={`hyphens-auto break-words px-2 py-3 text-nidam-navy max-[380px]:text-[0.8125rem] sm:px-5 sm:py-4 ${tier === 'pro' ? 'rounded-[8px] bg-nidam-green-soft sm:rounded-none sm:group-last:rounded-b-[12px] sm:group-last:pb-6' : ''}`}>{cell(tier, row)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      {/* Training */}
      <section aria-labelledby="training-title" className="bg-nidam-surface py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading id="training-title" title={t('training.title')} subtitle={t('training.subtitle')} />
          <ul className="grid gap-x-16 gap-y-12 sm:grid-cols-2 lg:ms-[16%]">
            {TRAINING.map((key, i) => (
              <Reveal as="li" key={key} delay={(i % 2) * 0.1} className={i % 2 ? 'sm:mt-16' : ''}>
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-nidam-navy sm:text-3xl">{t(`training.items.${key}.title`)}</h3>
                <p className="mt-3 max-w-[42ch] text-lg leading-relaxed text-nidam-muted">{t(`training.items.${key}.desc`)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Process />

      {/* FAQ: native details/summary, keyboard accessible without JavaScript */}
      <section aria-labelledby="faq-title" className="bg-nidam-surface py-20 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-x-16 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div className="lg:sticky lg:top-32 lg:self-start"><SectionHeading id="faq-title" title={t('faq.title')} className="mb-8 lg:mb-0" /></div>
          <div className="space-y-2">
            {faq.map(({ q, a }) => (
              <details key={q} className="group rounded-[12px] transition-colors duration-300 open:bg-white hover:bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-[12px] p-5 text-lg font-medium text-nidam-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green sm:px-7 sm:text-xl [&::-webkit-details-marker]:hidden">
                  {q}
                  <Plus size={22} aria-hidden="true" className="shrink-0 text-nidam-green-dark transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="max-w-[62ch] px-5 pb-6 leading-relaxed text-nidam-muted sm:px-7">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <ScrollMotion />
    </main>
  );
}
