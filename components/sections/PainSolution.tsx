import { useTranslations } from 'next-intl';
import { X, Check, NotebookPen, LayoutDashboard } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

export default function PainSolution() {
  const t = useTranslations('home.pain');
  const before = t.raw('before_items') as string[];
  const after = t.raw('after_items') as string[];

  return (
    <section id="why" aria-labelledby="pain-title" className="bg-nidam-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="pain-title" eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <div className="grid gap-6 md:grid-cols-2">
          {/* Before */}
          <Reveal className="rounded-[12px] border border-nidam-line bg-white p-7 md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-nidam-surface text-nidam-muted">
                <NotebookPen size={20} aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-nidam-muted">{t('before_title')}</h3>
            </div>
            <ul className="space-y-4">
              {before.map((item) => (
                <li key={item} className="flex items-start gap-3 text-nidam-muted">
                  <X size={18} className="mt-0.5 shrink-0 text-red-500/70" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* After */}
          <Reveal delay={0.1} className="relative overflow-hidden rounded-[12px] border border-nidam-green/30 bg-white p-7 shadow-lg shadow-nidam-green/10 md:p-8">
            <span className="absolute inset-x-0 top-0 h-1 bg-nidam-green" aria-hidden="true" />
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-nidam-green-soft text-nidam-green-dark">
                <LayoutDashboard size={20} aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-nidam-navy">{t('after_title')}</h3>
            </div>
            <ul className="space-y-4">
              {after.map((item) => (
                <li key={item} className="flex items-start gap-3 font-medium text-nidam-navy">
                  <Check size={18} className="mt-0.5 shrink-0 text-nidam-green-dark" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
