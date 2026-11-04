import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import LegalPage from '@/components/LegalPage';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = async ({ params }: { params: Promise<{ locale: string }> }) =>
  pageMetadata((await params).locale, 'legal.notice', '/legal/notice');

export default function NoticePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return <LegalPage doc="notice" />;
}
