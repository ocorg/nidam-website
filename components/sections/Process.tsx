import { useTranslations } from 'next-intl';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

interface Step { title: string; desc: string }

export default function Process() {
  const t = useTranslations('home.process');
  const steps = t.raw('steps') as Step[];

  return (
    <section id="process" aria-labelledby="process-title" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="process-title" eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <ol className="relative grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
          {/* Connecting line on large screens */}
          <span aria-hidden="true" className="absolute inset-x-[8%] top-5 hidden h-px bg-gradient-to-r from-nidam-green/0 via-nidam-green/40 to-nidam-green/0 lg:block" />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center">
              {/* Diamond marker, from the logo's motif */}
              <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center">
                <span className="absolute inset-1 rotate-45 rounded-[4px] bg-nidam-navy" aria-hidden="true" />
                <span className="relative text-sm font-bold text-white">{i + 1}</span>
              </span>
              <div>
                <h3 className="font-semibold text-nidam-navy lg:mt-3">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-nidam-muted">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
