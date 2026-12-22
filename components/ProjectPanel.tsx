import { useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/lib/navigation';
import BrowserFrame, { PhoneFrame } from '@/components/ui/BrowserFrame';
import type { Project } from '@/content/projects';

/** One project = one large scene in the client's own colours. The whole panel is a link. */
export default function ProjectPanel({ project: p, headingLevel = 3, priority = false }: { project: Project; headingLevel?: 2 | 3; priority?: boolean }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const t = useTranslations('projects');
  const name = t(`items.${p.slug}.name`);

  return (
    <article
      className="spot group relative grid overflow-hidden rounded-[12px] text-white shadow-[0_-20px_60px_-30px_rgb(7_22_38/0.5)] lg:h-[min(40rem,calc(100svh-8.5rem))] lg:min-h-[30rem] lg:grid-cols-[0.82fr_1.18fr]"
      style={{ backgroundColor: p.theme.bg, backgroundImage: `radial-gradient(90% 120% at 100% 0%, ${p.theme.glow}, transparent 70%)` }}
    >
      <div className="relative z-10 flex flex-col p-6 sm:p-10 lg:p-12">
        <p className="text-sm font-medium" style={{ color: p.theme.accent }}>{t(`items.${p.slug}.sector`)}</p>
        <Heading className="mt-3 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[3rem] xl:text-[3.75rem]">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:z-20 after:rounded-[12px] focus-visible:outline-none focus-visible:after:ring-4 focus-visible:after:ring-inset focus-visible:after:ring-white">
            {name}
          </Link>
        </Heading>
        <p className="mt-5 max-w-[46ch] leading-relaxed text-white/80">{t(`items.${p.slug}.summary`)}</p>
        <span className="mt-8 inline-flex items-center gap-2 pt-2 font-medium lg:mt-auto">
          {t('see_project')}
          <ArrowUpRight size={20} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
        </span>
      </div>

      <div className="relative min-h-[15rem] sm:min-h-[24rem] lg:min-h-0">
        <div className="absolute start-6 top-0 w-[150%] sm:start-10 sm:w-[115%] lg:start-0 lg:top-14 lg:w-[125%]">
          <div data-parallax>
            <div className="transition-transform duration-700 ease-out group-hover:-translate-y-2 motion-reduce:transform-none">
              <BrowserFrame src={p.shots.desktop} alt={t(p.demo ? 'screenshot_alt_demo' : 'screenshot_alt', { name })} priority={priority} sizes="(min-width: 1024px) 860px, 130vw" />
            </div>
          </div>
        </div>
        {p.shots.mobile && (
          <div className="absolute bottom-0 end-8 hidden w-[24%] max-w-[11.5rem] translate-y-[14%] transition-transform duration-700 ease-out group-hover:translate-y-[7%] motion-reduce:transition-none sm:block lg:end-10">
            <PhoneFrame src={p.shots.mobile} alt="" sizes="190px" />
          </div>
        )}
      </div>
    </article>
  );
}
