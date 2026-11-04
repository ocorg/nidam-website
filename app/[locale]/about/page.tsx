import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Sparkles, Ruler, MapPin, KeyRound } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import Logo from '@/components/ui/Logo';
import CTASection from '@/components/sections/CTASection';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = async ({ params }: { params: Promise<{ locale: string }> }) =>
  pageMetadata((await params).locale, 'about', '/about');

const VALUES = [
  { key: 'simple', Icon: Sparkles },
  { key: 'custom', Icon: Ruler },
  { key: 'local', Icon: MapPin },
  { key: 'autonomy', Icon: KeyRound },
] as const;

export default function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('about');
  const story = t.raw('story.paragraphs') as string[];
  const symbols = t.raw('logo.symbols') as { title: string; desc: string }[];

  return (
    <main id="main">
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

      {/* Story */}
      <section aria-labelledby="story-title" className="bg-nidam-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 md:grid-cols-[1.2fr_1fr] lg:px-8">
          <Reveal>
            <h2 id="story-title" className="text-2xl font-bold text-nidam-navy md:text-3xl">{t('story.title')}</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-nidam-muted">
              {story.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Reveal>

          {/* The name */}
          <Reveal delay={0.1} className="rounded-[12px] border border-nidam-line bg-white p-7 shadow-sm">
            <p className="text-sm font-semibold text-nidam-green-dark">{t('name.eyebrow')}</p>
            <p lang="ar" dir="rtl" className="mt-3 text-5xl font-bold text-nidam-navy">نظام</p>
            <p className="mt-2 text-sm font-medium text-nidam-muted" dir="ltr">nidām</p>
            <p className="mt-4 leading-relaxed text-nidam-navy">{t('name.meaning')}</p>
          </Reveal>
        </div>
      </section>

      {/* Logo symbolism */}
      <section aria-labelledby="logo-title" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="logo-title" eyebrow={t('logo.eyebrow')} title={t('logo.title')} subtitle={t('logo.subtitle')} />
          <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
            <Reveal className="mx-auto flex h-56 w-56 items-center justify-center rounded-[12px] bg-nidam-green-soft md:h-64 md:w-64">
              <Logo variant="emblem" className="h-36 md:h-40" />
            </Reveal>
            <ul className="grid gap-5 sm:grid-cols-2">
              {symbols.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.06} className="rounded-[12px] border border-nidam-line p-5">
                  <h3 className="font-semibold text-nidam-navy">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-nidam-muted">{s.desc}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="bg-nidam-surface py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="values-title" eyebrow={t('values.eyebrow')} title={t('values.title')} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ key, Icon }, i) => (
              <Reveal as="li" key={key} delay={i * 0.06} className="rounded-[12px] border border-nidam-line bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-nidam-green-soft text-nidam-green-dark">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-bold text-nidam-navy">{t(`values.items.${key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-nidam-muted">{t(`values.items.${key}.desc`)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
