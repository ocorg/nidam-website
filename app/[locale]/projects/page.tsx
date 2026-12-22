import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import ScrollMotion from '@/components/motion/ScrollMotion';
import PageHeader from '@/components/ui/PageHeader';
import ProjectsGrid from '@/components/ProjectsGrid';
import CTASection from '@/components/sections/CTASection';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = async ({ params }: { params: Promise<{ locale: string }> }) =>
  pageMetadata((await params).locale, 'projects', '/projects');

export default function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('projects');

  return (
    <main id="main">
      <PageHeader title={t('title')} subtitle={t('subtitle')} />
      <section aria-label={t('title')} className="bg-nidam-surface pb-20 pt-10 md:pb-32 md:pt-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8"><ProjectsGrid /></div>
      </section>
      <CTASection />
      <ScrollMotion />
    </main>
  );
}
