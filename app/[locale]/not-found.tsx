import { useTranslations } from 'next-intl';
import ActionLink from '@/components/ui/ActionLink';
import PageHeader from '@/components/ui/PageHeader';

// Shown for unknown pages inside a language (/fr/xyz → see [...rest]/page.tsx).
export default function NotFound() {
  const t = useTranslations('notfound');
  return (
    <main id="main" className="[&>header]:min-h-[88svh]">
      <PageHeader
        title={t('title')}
        subtitle={t('subtitle')}
        aside={
          <p aria-hidden="true" dir="ltr" className="animate-fade-up pointer-events-none absolute -bottom-[0.14em] end-0 select-none text-[48vw] font-semibold leading-none tracking-[-0.06em] text-white/[0.07] lg:text-[34vw]">404</p>
        }
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <ActionLink href="/" tone="white">{t('home')}</ActionLink>
          <ActionLink href="/projects" tone="ghost">{t('projects')}</ActionLink>
        </div>
      </PageHeader>
    </main>
  );
}
