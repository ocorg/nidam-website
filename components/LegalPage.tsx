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
      <PageHeader eyebrow={t('eyebrow')} title={t(`${doc}.title`)} subtitle={t('updated', { date: t('updated_date') })} />
      <section className="bg-nidam-surface pb-20 pt-4 md:pb-28">
        <div className="mx-auto max-w-3xl space-y-5 px-4 sm:px-6 lg:px-8">
          {sections.map((s, i) => (
            <article key={s.title} className="rounded-[12px] border border-nidam-line bg-white p-6 md:p-8">
              <h2 className="text-lg font-bold text-nidam-navy">
                <span className="me-2 text-nidam-green-dark ltr-numbers">{i + 1}.</span>
                {s.title}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-nidam-muted">
                {s.body.map((p) => (
                  <p key={p}>{p.replace('{email}', EMAIL)}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
