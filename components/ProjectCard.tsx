import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/lib/navigation';
import BrowserFrame from '@/components/ui/BrowserFrame';
import type { Project } from '@/content/projects';

/** Project card: screenshot, tier, sector, summary, features, link to the detail page. */
export default function ProjectCard({ project: p, headingLevel = 3, priority = false }: { project: Project; headingLevel?: 2 | 3; priority?: boolean }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const t = useTranslations('projects');
  const name = t(`items.${p.slug}.name`);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[12px] border border-nidam-line bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
      <div className="bg-nidam-surface p-4 pb-0">
        <BrowserFrame
          src={p.image}
          alt={t('screenshot_alt', { name })}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          priority={priority}
          className="rounded-b-none border-b-0 shadow-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-nidam-navy px-2.5 py-0.5 text-xs font-semibold text-white">{t(`tier_${p.tier}`)}</span>
          <span className="text-xs font-medium text-nidam-muted">{t(`items.${p.slug}.sector`)}</span>
        </div>
        <Heading className="mt-3 text-xl font-bold text-nidam-navy">
          {/* The whole card is clickable through this link's stretched overlay */}
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-[12px] focus-visible:after:ring-2 focus-visible:after:ring-nidam-green">
            {name}
          </Link>
        </Heading>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-nidam-muted">{t(`items.${p.slug}.summary`)}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={t('features_label')}>
          {(t.raw(`items.${p.slug}.features`) as string[]).map((f) => (
            <li key={f} className="rounded-md border border-nidam-line bg-nidam-surface px-2 py-1 text-xs font-medium text-nidam-navy">{f}</li>
          ))}
        </ul>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-nidam-green-dark">
          {t('see_project')}
          <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
        </span>
      </div>
    </article>
  );
}
