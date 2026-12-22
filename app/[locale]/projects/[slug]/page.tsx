import { use } from 'react';
import { notFound } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft } from 'lucide-react';
import { Link, locales } from '@/lib/navigation';
import ProjectPanel from '@/components/ProjectPanel';
import ScrollMotion from '@/components/motion/ScrollMotion';
import BrowserFrame, { PhoneFrame } from '@/components/ui/BrowserFrame';
import Reveal from '@/components/ui/Reveal';
import SplitTitle from '@/components/ui/SplitTitle';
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
    openGraph: { title, description, images: [p.shots.desktop] },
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
  const alt = t(p.demo ? 'screenshot_alt_demo' : 'screenshot_alt', { name });
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];

  return (
    <main id="main">
      {/* Opening in the client's colours, the real screen stepping out of it into the light */}
      <header
        className="pt-28 text-white md:pt-36"
        style={{ backgroundColor: p.theme.bg, backgroundImage: `radial-gradient(80% 100% at 90% 0%, ${p.theme.glow}, transparent 70%)` }}
      >
        <Reveal className="reveal-group mx-auto max-w-7xl px-5 pb-12 sm:px-6 md:pb-16 lg:px-8">
          <Link href="/projects" className="-ms-1 inline-flex items-center gap-2 rounded-md px-1 py-2 text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <ArrowLeft size={18} aria-hidden="true" className="rtl:-scale-x-100" />
            {t('back')}
          </Link>
          <h1 className="mt-6 text-balance text-[2.75rem] font-semibold leading-[1.03] tracking-[-0.04em] sm:text-[4.5rem] lg:text-[6rem] rtl:leading-[1.25]">
            {/* dir=auto: a Latin name keeps its word order on the Arabic page */}
            <span dir="auto" className="inline-block"><SplitTitle text={name} /></span>
          </h1>
          <p className="mt-4 text-lg font-medium" style={{ color: p.theme.accent }}>{t(`${k}.sector`)}</p>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-white/80">{t(`${k}.summary`)}</p>
        </Reveal>
      </header>

      <div className="relative bg-nidam-surface">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2" style={{ backgroundColor: p.theme.bg }} />
        <figure className="animate-fade-up relative mx-auto max-w-7xl px-3 sm:px-6 lg:px-8" style={{ '--fade-delay': '0.2s' } as React.CSSProperties}>
          <div className="relative">
            <BrowserFrame src={p.shots.desktop} alt={alt} priority sizes="(min-width: 1280px) 1216px, 96vw" />
            {p.shots.mobile && (
              <div className="absolute -bottom-10 end-4 w-[24%] max-w-[15rem] sm:end-10 md:-bottom-16">
                <PhoneFrame src={p.shots.mobile} alt="" sizes="240px" />
              </div>
            )}
          </div>
          <figcaption className={`mt-5 px-2 text-sm text-nidam-muted ${p.shots.mobile ? 'max-w-[68%]' : ''}`}>{t(p.demo ? 'demo_note' : 'blur_note')}</figcaption>
        </figure>
      </div>

      {/* Context, problem, solution */}
      <section aria-label={t('story_label')} className="bg-nidam-surface py-20 md:py-32">
        <div className="mx-auto max-w-7xl space-y-14 px-5 sm:px-6 md:space-y-20 lg:px-8">
          {(['context', 'problem', 'solution'] as const).map((key) => {
            const main = key === 'solution';
            return (
              <Reveal key={key} className="grid gap-x-10 gap-y-3 md:grid-cols-[1fr_2.4fr]">
                <h2 className={`text-xl font-semibold tracking-[-0.015em] md:pt-1 ${main ? 'text-nidam-green-dark' : 'text-nidam-navy'}`}>{t(`section_${key}`)}</h2>
                <p className={main
                  ? 'text-2xl font-medium leading-[1.4] tracking-[-0.015em] text-nidam-navy md:text-[2.1rem] rtl:leading-[1.65]'
                  : 'max-w-[62ch] text-lg leading-relaxed text-nidam-muted md:text-[1.25rem] md:leading-relaxed'}
                >{t(`${k}.${key}`)}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Key features */}
      <section aria-labelledby="features-title" className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 id="features-title" className="text-[2rem] font-semibold tracking-[-0.025em] text-nidam-navy sm:text-4xl lg:text-[3.25rem]">{t('section_features')}</h2>
          {p.shots.extra && (
            <Reveal className="mt-10 md:mt-14">
              <BrowserFrame src={p.shots.extra} alt={alt} sizes="(min-width: 1280px) 1216px, 92vw" />
            </Reveal>
          )}
          <ul className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2 md:mt-16">
            {highlights.map((h, i) => (
              <Reveal as="li" key={h.title} delay={(i % 2) * 0.08}>
                <h3 className="text-xl font-semibold tracking-[-0.015em] text-nidam-navy sm:text-2xl">{h.title}</h3>
                <p className="mt-2 max-w-[48ch] text-lg leading-relaxed text-nidam-muted">{h.desc}</p>
              </Reveal>
            ))}
          </ul>

          {/* How it's built (tech terms allowed here only) */}
          <div className="mt-20 rounded-[12px] bg-nidam-surface p-6 sm:p-10 md:mt-28">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-nidam-navy">{t('section_stack')}</h2>
            <p className="mt-2 text-nidam-muted">{t('stack_intro', { tier: t(`tier_${p.tier}`) })}</p>
            <ul className="mt-6 flex flex-wrap gap-2" dir="ltr">
              {p.stack.map((s) => (
                <li key={s} className="rounded-lg bg-white px-3.5 py-2 font-medium text-nidam-navy ring-1 ring-inset ring-nidam-line">{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white pb-20 md:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8"><ProjectPanel project={next} headingLevel={2} /></div>
      </section>

      <CTASection />
      <ScrollMotion />
    </main>
  );
}
