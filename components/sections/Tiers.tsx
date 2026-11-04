import { useLocale, useTranslations } from 'next-intl';
import { Check, Sheet, Globe, ArrowRight } from 'lucide-react';
import { Link } from '@/lib/navigation';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { PRICING, formatPrice, type Tier } from '@/content/pricing';

const ICONS: Record<Tier, typeof Sheet> = { essentiel: Sheet, pro: Globe };

export default function Tiers() {
  const t = useTranslations('home.tiers');
  const tNav = useTranslations('nav');
  const locale = useLocale();

  return (
    <section id="solutions" aria-labelledby="tiers-title" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="tiers-title" eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <div className="grid gap-6 md:grid-cols-2">
          {(Object.keys(PRICING) as Tier[]).map((tier, i) => {
            const Icon = ICONS[tier];
            const pro = tier === 'pro';
            return (
              <Reveal
                key={tier}
                delay={i * 0.1}
                className={`group flex flex-col rounded-[12px] border p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl md:p-8 ${
                  pro ? 'border-nidam-navy bg-nidam-navy text-white shadow-lg shadow-nidam-navy/20' : 'border-nidam-line bg-white shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className={`text-2xl font-bold ${pro ? 'text-white' : 'text-nidam-navy'}`}>{t(`${tier}.name`)}</h3>
                    <p className={`mt-1 text-sm ${pro ? 'text-white/70' : 'text-nidam-muted'}`}>{t(`${tier}.tagline`)}</p>
                  </div>
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] ${pro ? 'bg-white/10 text-nidam-green' : 'bg-nidam-green-soft text-nidam-green-dark'}`}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                </div>

                <p className="mt-6">
                  <span className={`block text-sm ${pro ? 'text-white/70' : 'text-nidam-muted'}`}>{t('from')}</span>
                  <span className={`text-3xl font-bold ${pro ? 'text-white' : 'text-nidam-navy'}`}>
                    <span className="ltr-numbers">{formatPrice(PRICING[tier].from, locale)}</span> {t('currency')}
                  </span>
                </p>

                <div className={`my-6 border-t ${pro ? 'border-white/15' : 'border-nidam-line'}`} />

                <p className={`text-sm font-semibold ${pro ? 'text-white' : 'text-nidam-navy'}`}>{t('for_label')}</p>
                <p className={`mt-1 text-sm leading-relaxed ${pro ? 'text-white/75' : 'text-nidam-muted'}`}>{t(`${tier}.for`)}</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {(t.raw(`${tier}.features`) as string[]).map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-sm ${pro ? 'text-white/90' : 'text-nidam-navy'}`}>
                      <Check size={17} className={`mt-0.5 shrink-0 ${pro ? 'text-nidam-green' : 'text-nidam-green-dark'}`} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.98]
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green focus-visible:ring-offset-2 ${
                    pro ? 'bg-white text-nidam-navy hover:bg-nidam-green-soft' : 'bg-nidam-green-dark text-white hover:bg-nidam-green-darker'
                  }`}
                >
                  {tNav('cta')}
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mx-auto mt-8 max-w-3xl rounded-[12px] bg-nidam-green-soft px-6 py-4 text-center text-sm font-medium text-nidam-green-darker">
          {t('included')}
        </Reveal>
      </div>
    </section>
  );
}
