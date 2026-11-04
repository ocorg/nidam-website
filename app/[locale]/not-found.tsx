import { useTranslations } from 'next-intl';
import { Home, LayoutGrid } from 'lucide-react';
import { Link } from '@/lib/navigation';
import PageHeader from '@/components/ui/PageHeader';

// Shown for unknown pages inside a language (/fr/xyz → see [...rest]/page.tsx).
export default function NotFound() {
  const t = useTranslations('notfound');
  return (
    <main id="main" className="min-h-[70vh] bg-nidam-surface">
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')}>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="inline-flex items-center justify-center gap-2 rounded-full bg-nidam-green-dark px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-nidam-green-darker">
            <Home size={18} aria-hidden="true" />
            {t('home')}
          </Link>
          <Link href="/projects" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-nidam-navy/15 bg-white px-6 py-3 text-sm font-semibold text-nidam-navy transition-colors hover:border-nidam-navy">
            <LayoutGrid size={18} aria-hidden="true" />
            {t('projects')}
          </Link>
        </div>
      </PageHeader>
    </main>
  );
}
