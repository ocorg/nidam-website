import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Check, Info } from 'lucide-react';
import ActionLink from '@/components/ui/ActionLink';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import ZelligePattern from '@/components/ui/ZelligePattern';
import { PRICING, formatPrice, type Tier } from '@/content/pricing';
import { getProject } from '@/content/projects';

function Price({ tier }: { tier: Tier }) {
  const t = useTranslations('home.tiers');
  const locale = useLocale();
  return (
    <p>
      <span className={`block text-sm ${tier === 'pro' ? 'text-white/75' : 'text-nidam-muted'}`}>{t('from')}</span>
      <span className="mt-1 block whitespace-nowrap text-5xl font-semibold leading-none tracking-[-0.045em] sm:text-[4.5rem]">
        <span className="ltr-numbers">{formatPrice(PRICING[tier].from, locale)}</span>{' '}
        <span className="text-2xl tracking-normal sm:text-3xl">{t('currency')}</span>
      </span>
    </p>
  );
}

function Features({ tier, className = '' }: { tier: Tier; className?: string }) {
  const t = useTranslations('home.tiers');
  return (
    <ul className={`grid gap-x-8 gap-y-3 ${className}`}>
      {(t.raw(`${tier}.features`) as string[]).map((f) => (
        <li key={f} className="flex items-start gap-3 leading-snug">
          <Check size={18} className={`mt-0.5 shrink-0 ${tier === 'pro' ? 'text-nidam-green' : 'text-nidam-green-dark'}`} aria-hidden="true" />
          {f}
        </li>
      ))}
    </ul>
  );
}

/**
 * The three offers. Essentiel sits on spreadsheet cells, Pro on the zellige lattice, and Local,
 * underneath, shows the real software on the one computer it lives on.
 */
export default function Tiers() {
  const t = useTranslations('home.tiers');
  const tNav = useTranslations('nav');
  const tProjects = useTranslations('projects');

  return (
    <section id="solutions" aria-labelledby="tiers-title" className="scroll-mt-20 bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading id="tiers-title" title={t('title')} subtitle={t('subtitle')} />

        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          {(['essentiel', 'pro'] as const).map((tier, i) => {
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
                    <p className={`mb-10 mt-1.5 lg:mb-14 ${soft}`}>{t(`${tier}.tagline`)}</p>
                    <Price tier={tier} />

                    <p className="mt-8 font-medium">{t('for_label')}</p>
                    <p className={`mt-1 max-w-[52ch] leading-relaxed ${soft}`}>{t(`${tier}.for`)}</p>

                    <Features tier={tier} className={`mb-10 mt-7 ${pro ? 'sm:grid-cols-2' : ''}`} />
                    <ActionLink href="/contact" tone={pro ? 'white' : 'green'} className="mt-auto self-start">{tNav('cta')}</ActionLink>
                  </div>
                </div>
              </Reveal>
            );
          })}

          <Reveal className="lg:col-span-2">
            <div className="spot relative grid overflow-hidden rounded-[12px] bg-nidam-green-soft text-nidam-navy lg:grid-cols-[1.2fr_1fr]">
              <div className="p-6 sm:p-10">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{t('local.name')}</h3>
                <p className="mb-10 mt-1.5 text-nidam-muted">{t('local.tagline')}</p>
                <Price tier="local" />
                <p className="mt-8 font-medium">{t('for_label')}</p>
                <p className="mt-1 max-w-[52ch] leading-relaxed text-nidam-muted">{t('local.for')}</p>
                <Features tier="local" className="mt-7 sm:grid-cols-2" />
                <p className="mb-10 mt-6 flex max-w-[60ch] items-start gap-3 leading-snug">
                  <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {t('local.limit')}
                </p>
                <ActionLink href="/contact" tone="green">{tNav('cta')}</ActionLink>
              </div>

              <div className="relative min-h-[15rem] sm:min-h-[22rem] lg:min-h-0">
                {/* The frame fills the corner; the screen inside always starts from its own left side, in Arabic too */}
                <div className="absolute bottom-0 end-0 start-6 top-0 rounded-ss-[12px] bg-white ps-1.5 pt-1.5 shadow-[0_40px_90px_-30px_rgb(7_22_38/0.45)] ring-1 ring-black/10 sm:start-10 lg:start-4 lg:top-12">
                  <div dir="ltr" className="h-full overflow-hidden rounded-t-[8px]">
                    <Image
                      src={getProject('rabie-herbes')!.shots.desktop}
                      alt={tProjects('screenshot_alt_demo', { name: tProjects('items.rabie-herbes.name') })}
                      width={2160} height={1350} sizes="(min-width: 1024px) 1000px, 150vw"
                      className="h-auto w-[150%] max-w-none sm:w-[110%] lg:h-full lg:w-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-8 max-w-[70ch] text-lg leading-relaxed text-nidam-navy">{t('included')}</Reveal>
      </div>
    </section>
  );
}
