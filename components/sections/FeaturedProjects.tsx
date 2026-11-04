import { useTranslations } from 'next-intl';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import BrowserFrame from '@/components/ui/BrowserFrame';
import { FEATURED_PROJECTS } from '@/content/projects';

export default function FeaturedProjects() {
  const t = useTranslations('home.projects');
  const tTiers = useTranslations('home.tiers');

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 bg-nidam-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="projects-title" eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((p, i) => {
            const name = t(`items.${p.slug}.name`);
            return (
              <Reveal
                as="li"
                key={p.slug}
                delay={i * 0.08}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-nidam-line bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="bg-nidam-surface p-4 pb-0">
                  <BrowserFrame
                    src={p.image}
                    alt={t('screenshot_alt', { name })}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="rounded-b-none border-b-0 shadow-none"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-nidam-navy px-2.5 py-0.5 text-xs font-semibold text-white">{tTiers(`${p.tier}.name`)}</span>
                    <span className="text-xs font-medium text-nidam-muted">{t(`items.${p.slug}.sector`)}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-nidam-navy">{name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-nidam-muted">{t(`items.${p.slug}.summary`)}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={t('features_label')}>
                    {(t.raw(`items.${p.slug}.features`) as string[]).map((f) => (
                      <li key={f} className="rounded-md border border-nidam-line bg-nidam-surface px-2 py-1 text-xs font-medium text-nidam-navy">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
