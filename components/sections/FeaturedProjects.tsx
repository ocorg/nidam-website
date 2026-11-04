import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/lib/navigation';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/ProjectCard';
import { FEATURED_PROJECTS } from '@/content/projects';

export default function FeaturedProjects() {
  const t = useTranslations('home.projects');

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 bg-nidam-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="projects-title" eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.08}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 text-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-nidam-navy/15 bg-white px-6 py-3 text-sm font-semibold text-nidam-navy
                       transition-all duration-200 hover:border-nidam-navy hover:bg-nidam-navy hover:text-white
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green focus-visible:ring-offset-2"
          >
            {t('see_all')}
            <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
