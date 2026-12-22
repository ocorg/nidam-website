import { useTranslations } from 'next-intl';
import SectionHeading from '@/components/ui/SectionHeading';
import ActionLink from '@/components/ui/ActionLink';
import ProjectPanel from '@/components/ProjectPanel';
import { FEATURED_PROJECTS } from '@/content/projects';

/** The portfolio: on large screens each project slides over the previous one. */
export default function FeaturedProjects() {
  const t = useTranslations('home.projects');
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 bg-nidam-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading id="projects-title" title={t('title')} subtitle={t('subtitle')} />
        <ul className="space-y-6 lg:space-y-10">
          {FEATURED_PROJECTS.map((p, i) => (
            <li key={p.slug} data-stack className="lg:sticky" style={{ top: `${6.25 + i * 0.75}rem` }}>
              <div className="origin-top"><ProjectPanel project={p} /></div>
            </li>
          ))}
        </ul>
        <div className="mt-12"><ActionLink href="/projects" tone="line">{t('see_all')}</ActionLink></div>
      </div>
    </section>
  );
}
