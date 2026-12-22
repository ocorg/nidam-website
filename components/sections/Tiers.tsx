import { useLocale, useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import ActionLink from '@/components/ui/ActionLink';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import ZelligePattern from '@/components/ui/ZelligePattern';
import { PRICING, formatPrice, type Tier } from '@/content/pricing';

/** The two offers: Essentiel sits on spreadsheet cells, Pro on the zellige lattice. */
export default function Tiers() {
  const t = useTranslations('home.tiers');
  const tNav = useTranslations('nav');
  const locale = useLocale();

  return (
    <section id="solutions" aria-labelledby="tiers-title" className="scroll-mt-20 bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading id="tiers-title" title={t('title')} subtitle={t('subtitle')} />

        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          {(Object.keys(PRICING) as Tier[]).map((tier, i) => {
            const pro = tier === 'pro';
            const soft = pro ? 'text-white/75' : 'text-nidam-muted';
            return (
              <Reveal key={tier} delay={i * 0.12} className="h-full">
                <div className={`spot relative flex h-full flex-col overflow-hidden rounded-[12px] p-6 sm:p-10 ${pro ? 'bg-nidam-navy-ink text-white' : 'bg-nidam-surface text-nidam-navy ring-1 ring-inset ring-nidam-line'}`}>
                  {pro ? (
                    <>
                      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(80%_90%_at_100%_0%,rgb(24_66_100),transparent_70%)]" />
                      <ZelligePattern id="tier-pro" color="rgb(120 190 160)" opacity={0.22} className="[mask-image:radial-gradient(70%_80%_at_100%_0%,black,transparent)]" />
                    </>
                  ) : (
                    <div aria-hidden="true" className="cells absolute inset-0 [mask-image:radial-gradient(80%_80%_at_100%_0%,black,transparent)]" />
                  )}

                  <div className="relative flex flex-1 flex-col">
                    <h3 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{t(`${tier}.name`)}</h3>
                    <p className={`mt-1.5 ${soft}`}>{t(`${tier}.tagline`)}</p>

                    <p className="mt-10 lg:mt-14">
                      <span className={`block text-sm ${soft}`}>{t('from')}</span>
                      <span className="mt-1 block whitespace-nowrap text-5xl font-semibold leading-none tracking-[-0.045em] sm:text-[4.5rem]">
                        <span className="ltr-numbers">{formatPrice(PRICING[tier].from, locale)}</span>{' '}
                        <span className="text-2xl tracking-normal sm:text-3xl">{t('currency')}</span>
                      </span>
                    </p>

                    <p className="mt-8 font-medium">{t('for_label')}</p>
                    <p className={`mt-1 max-w-[52ch] leading-relaxed ${soft}`}>{t(`${tier}.for`)}</p>

                    <ul className={`mb-10 mt-7 grid gap-x-8 gap-y-3 ${pro ? 'sm:grid-cols-2' : ''}`}>
                      {(t.raw(`${tier}.features`) as string[]).map((f) => (
                        <li key={f} className="flex items-start gap-3 leading-snug">
                          <Check size={18} className={`mt-0.5 shrink-0 ${pro ? 'text-nidam-green' : 'text-nidam-green-dark'}`} aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <ActionLink href="/contact" tone={pro ? 'white' : 'green'} className="mt-auto self-start">{tNav('cta')}</ActionLink>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-8 max-w-[70ch] text-lg leading-relaxed text-nidam-navy">{t('included')}</Reveal>
      </div>
    </section>
  );
}
