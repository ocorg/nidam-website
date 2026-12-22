import { useTranslations } from 'next-intl';
import SectionHeading from '@/components/ui/SectionHeading';

interface Step { title: string; desc: string }

// Zigzag through six stops (one per column), 45-degree feel like the emblem's strokes
const ROUTE = 'M50 20 150 80 250 20 350 80 450 20 550 80';

/** The method as one line that draws itself from the first meeting to the follow-up. */
export default function Process() {
  const t = useTranslations('home.process');
  const steps = t.raw('steps') as Step[];

  return (
    <section id="process" aria-labelledby="process-title" className="scroll-mt-20 overflow-hidden bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading id="process-title" title={t('title')} subtitle={t('subtitle')} />

        <div data-scrub data-start="top 78%" data-end="bottom 62%" className="relative">
          {/* Large screens: horizontal route */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-[100px] lg:block rtl:-scale-x-100">
            <svg viewBox="0 0 600 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
              <path d={ROUTE} stroke="rgb(var(--line))" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <svg viewBox="0 0 600 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" fill="none" style={{ clipPath: 'inset(-20px calc(100% - var(--p) * 100%) -20px 0)' }}>
              <path d={ROUTE} stroke="rgb(var(--nidam-green))" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          {/* Phones: vertical route */}
          <span aria-hidden="true" className="absolute bottom-10 start-[15px] top-4 w-0.5 bg-nidam-line lg:hidden" />
          <span aria-hidden="true" className="path-draw-y absolute bottom-10 start-[15px] top-4 w-0.5 bg-nidam-green lg:hidden" />

          <ol className="grid gap-y-9 lg:grid-cols-6">
            {steps.map((s, i) => (
              <li key={s.title} className="path-stop relative flex gap-6 lg:block lg:text-center" style={{ '--at': (i + 0.35) / steps.length } as React.CSSProperties}>
                <span aria-hidden="true" className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center lg:mx-auto ${i % 2 ? 'lg:mt-16' : 'lg:mb-16 lg:mt-1'}`}>
                  <span className="absolute inset-1 rotate-45 bg-white ring-2 ring-nidam-line" />
                  <span className="stop-fill absolute inset-1 bg-nidam-green" />
                </span>
                <div className={`stop-body lg:px-3 ${i % 2 ? 'lg:mt-6' : 'lg:mt-6'}`}>
                  <h3 className="text-xl font-semibold tracking-[-0.015em] text-nidam-navy">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-nidam-muted lg:text-[0.95rem]">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
