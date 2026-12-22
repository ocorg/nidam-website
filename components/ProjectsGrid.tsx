'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import ProjectPanel from '@/components/ProjectPanel';
import { PROJECTS, SECTORS, type Sector } from '@/content/projects';

type Filter = 'all' | Sector;

/** Projects page: sector filter, then one large panel per project. */
export default function ProjectsGrid() {
  const t = useTranslations('projects');
  const [filter, setFilter] = useState<Filter>('all');
  const filters: Filter[] = ['all', ...SECTORS];
  const matches = (f: Filter) => PROJECTS.filter((p) => f === 'all' || p.sector === f);

  return (
    <>
      <div role="group" aria-label={t('filter_label')} className="mb-8 flex flex-wrap gap-2 md:mb-10">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className="min-h-11 rounded-full px-5 font-medium text-nidam-navy ring-1 ring-inset ring-nidam-navy/25 transition-[background-color,color,transform] duration-200 hover:bg-white active:scale-[0.97]
              aria-pressed:bg-nidam-navy aria-pressed:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green"
          >
            {t(`filter_${f}`)} <span className="ms-1.5 opacity-70">{matches(f).length}</span>
          </button>
        ))}
      </div>
      <ul key={filter} className="space-y-6 lg:space-y-10">
        {matches(filter).map((p, i) => (
          <li key={p.slug} className="animate-fade-up" style={{ '--fade-delay': `${i * 0.08}s` } as React.CSSProperties}>
            <ProjectPanel project={p} headingLevel={2} priority={i === 0} />
          </li>
        ))}
      </ul>
    </>
  );
}
