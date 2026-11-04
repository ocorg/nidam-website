import { setRequestLocale } from 'next-intl/server';
import LegalPage from '@/components/LegalPage';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = ({ params: { locale } }: { params: { locale: string } }) =>
  pageMetadata(locale, 'legal.notice', '/legal/notice');

export default function NoticePage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  return <LegalPage doc="notice" />;
}
