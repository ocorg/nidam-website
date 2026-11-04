import { use } from 'react';
import { notFound } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, Check, Building2, Lightbulb, AlertCircle, Wrench } from 'lucide-react';
import { Link, locales } from '@/lib/navigation';
import BrowserFrame from '@/components/ui/BrowserFrame';
import Reveal from '@/components/ui/Reveal';
import ZelligePattern from '@/components/ui/ZelligePattern';
import CTASection from '@/components/sections/CTASection';
import { PROJECTS, getProject, type Project } from '@/content/projects';

type Params = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => PROJECTS.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Params) {
  const { locale, slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const t = await getTranslations({ locale, namespace: 'projects' });
  const title = `${t(`items.${p.slug}.name`)} | NIDAM`;
  const description = t(`items.${p.slug}.summary`);
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/projects/${slug}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/projects/${slug}`])),
    },
    openGraph: { title, description, images: [p.image] },
  };
}

export default function ProjectPage({ params }: Params) {
  const { locale, slug } = use(params);
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}

function ProjectDetail({ project: p }: { project: Project }) {
  const t = useTranslations('projects');
  const k = `items.${p.slug}`;
  const name = t(`${k}.name`);
  const highlights = t.raw(`${k}.highlights`) as { title: string; desc: string }[];

  const blocks = [
    { key: 'context', Icon: Building2 },
    { key: 'problem', Icon: AlertCircle },
    { key: 'solution', Icon: Lightbulb },
  ] as const;

  return (
    <main id="main">
      {/* Header */}
      <header className="relative overflow-hidden bg-white pb-12 pt-28 md:pt-36">
        <ZelligePattern id="project-header" opacity={0.05} color="rgb(0 173 60)" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-nidam-muted transition-colors hover:text-nidam-navy">
            <ArrowLeft size={16} aria-hidden="true" className="rtl:-scale-x-100" />
            {t('back')}
          </Link>
          <div className="mt-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-nidam-navy px-2.5 py-0.5 text-xs font-semibold text-white">{t(`tier_${p.tier}`)}</span>
              <span className="text-sm font-medium text-nidam-muted">{t(`${k}.sector`)}</span>
            </div>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-nidam-navy md:text-5xl">{name}</h1>
            <p className="mt-4 text-lg leading-relaxed text-nidam-muted">{t(`${k}.summary`)}</p>
          </div>
          <div className="mt-10">
            <BrowserFrame src={p.image} alt={t('screenshot_alt', { name })} priority sizes="(min-width: 1152px) 1100px, 100vw" />
            <p className="mt-3 text-center text-xs text-nidam-muted">{t('blur_note')}</p>
          </div>
        </div>
      </header>

      {/* Context → Problem → Solution */}
      <section aria-label={t('story_label')} className="bg-nidam-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {blocks.map(({ key, Icon }, i) => (
            <Reveal key={key} delay={i * 0.08} className={`rounded-[12px] border bg-white p-6 ${key === 'solution' ? 'border-nidam-green/40 shadow-md' : 'border-nidam-line'}`}>
              <Icon size={22} className={key === 'solution' ? 'text-nidam-green-dark' : 'text-nidam-muted'} aria-hidden="true" />
              <h2 className="mt-3 text-lg font-bold text-nidam-navy">{t(`section_${key}`)}</h2>
              <p className="mt-2 text-sm leading-relaxed text-nidam-muted">{t(`${k}.${key}`)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Key features */}
      <section aria-labelledby="features-title" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="features-title" className="text-2xl font-bold text-nidam-navy md:text-3xl">{t('section_features')}</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <Reveal as="li" key={h.title} delay={i * 0.04} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-nidam-green-soft text-nidam-green-dark">
                  <Check size={15} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-nidam-navy">{h.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-nidam-muted">{h.desc}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* How it's built (tech terms allowed here only) */}
      <section aria-labelledby="stack-title" className="bg-nidam-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="rounded-[12px] border border-nidam-line bg-white p-6 md:p-8">
            <div className="flex items-center gap-3">
              <Wrench size={20} className="text-nidam-muted" aria-hidden="true" />
              <h2 id="stack-title" className="text-lg font-bold text-nidam-navy">{t('section_stack')}</h2>
            </div>
            <p className="mt-2 text-sm text-nidam-muted">{t('stack_intro', { tier: t(`tier_${p.tier}`) })}</p>
            <ul className="mt-5 flex flex-wrap gap-2" dir="ltr">
              {p.stack.map((s) => (
                <li key={s} className="rounded-md border border-nidam-line bg-nidam-surface px-2.5 py-1 text-xs font-medium text-nidam-navy">{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
