import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import EmblemAnatomy from '@/components/EmblemAnatomy';
import ScrollMotion from '@/components/motion/ScrollMotion';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import CTASection from '@/components/sections/CTASection';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = async ({ params }: { params: Promise<{ locale: string }> }) =>
  pageMetadata((await params).locale, 'about', '/about');

const VALUES = ['simple', 'custom', 'local', 'autonomy'] as const;

export default function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('about');
  const [opening, ...story] = t.raw('story.paragraphs') as string[];
  const symbols = t.raw('logo.symbols') as { title: string; desc: string }[];

  return (
    <main id="main">
      <PageHeader
        title={t('title')}
        subtitle={t('subtitle')}
        aside={
          <div aria-hidden="true" className="animate-fade-up pointer-events-none absolute -bottom-[0.32em] end-0 select-none text-[42vw] font-semibold leading-none text-nidam-green/15 lg:text-[22vw] lg:text-nidam-green xl:end-[2vw]">
            <span lang="ar" dir="rtl" className="whitespace-nowrap">نظام</span>
          </div>
        }
      />

      {/* Story */}
      <section aria-labelledby="story-title" className="bg-nidam-surface py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 id="story-title" className="sr-only">{t('story.title')}</h2>
          <Reveal>
            <p className="max-w-[34ch] text-balance text-2xl font-medium leading-[1.35] tracking-[-0.02em] text-nidam-navy sm:text-[2.25rem] lg:text-[2.75rem] rtl:leading-[1.55]">{opening}</p>
          </Reveal>
          <div className="mt-12 grid gap-8 md:mt-20 md:grid-cols-3 lg:gap-14">
            {[...story, t('name.meaning')].map((p, i) => (
              <Reveal key={p} delay={i * 0.1}><p className="text-lg leading-relaxed text-nidam-muted">{p}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Logo symbolism */}
      <section aria-labelledby="logo-title" className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading id="logo-title" title={t('logo.title')} subtitle={t('logo.subtitle')} />
          <EmblemAnatomy symbols={symbols} />
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="bg-nidam-surface py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading id="values-title" title={t('values.title')} />
          <ul className="space-y-10 md:space-y-14">
            {VALUES.map((key) => (
              <Reveal as="li" key={key} className="grid items-baseline gap-x-10 gap-y-2 md:grid-cols-[1.3fr_1fr]">
                <h3 className="text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-nidam-navy sm:text-[3.75rem] lg:text-[6rem] rtl:leading-[1.3]">{t(`values.items.${key}.title`)}</h3>
                <p className="max-w-[44ch] text-lg leading-relaxed text-nidam-muted">{t(`values.items.${key}.desc`)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
      <ScrollMotion />
    </main>
  );
}
