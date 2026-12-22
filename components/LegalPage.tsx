import { useTranslations } from 'next-intl';
import PageHeader from '@/components/ui/PageHeader';
import { EMAIL } from '@/content/site';

interface Section { title: string; body: string[] }

/** Shared layout for the legal notice and the privacy policy (texts in messages → legal.<doc>). */
export default function LegalPage({ doc }: { doc: 'notice' | 'privacy' }) {
  const t = useTranslations('legal');
  const sections = t.raw(`${doc}.sections`) as Section[];

  return (
    <main id="main">
      <PageHeader title={t(`${doc}.title`)} subtitle={t('updated', { date: t('updated_date') })} />
      <section className="bg-nidam-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-5 sm:px-6 md:space-y-16 lg:px-8">
          {sections.map((s) => (
            <article key={s.title} className="grid gap-x-10 gap-y-3 md:grid-cols-[1fr_2fr]">
              <h2 className="text-balance text-xl font-semibold tracking-[-0.015em] text-nidam-navy">{s.title}</h2>
              <div className="max-w-[68ch] space-y-4 leading-relaxed text-nidam-muted">
                {s.body.map((p) => <p key={p}>{p.replace('{email}', EMAIL)}</p>)}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
