'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import ProjectCard from '@/components/ProjectCard';
import Reveal from '@/components/ui/Reveal';
import { PROJECTS, SECTORS, type Sector } from '@/content/projects';

type Filter = 'all' | Sector;

/** Projects page grid with sector filter chips. */
export default function ProjectsGrid() {
  const t = useTranslations('projects');
  const [filter, setFilter] = useState<Filter>('all');
  const shown = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.sector === filter);
  const filters: Filter[] = ['all', ...SECTORS];

  return (
    <>
      <div role="group" aria-label={t('filter_label')} className="mb-10 flex flex-wrap justify-center gap-2">
        {filters.map((f) => {
          const count = f === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.sector === f).length;
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-95
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green focus-visible:ring-offset-2 ${
                active ? 'border-nidam-navy bg-nidam-navy text-white' : 'border-nidam-line bg-white text-nidam-navy hover:border-nidam-navy/40'
              }`}
            >
              {t(`filter_${f}`)} <span className={`ms-1 ${active ? 'text-white/70' : 'text-nidam-muted'}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {shown.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={i * 0.06}>
            <ProjectCard project={p} headingLevel={2} priority={i === 0} />
          </Reveal>
        ))}
      </ul>
    </>
  );
}
