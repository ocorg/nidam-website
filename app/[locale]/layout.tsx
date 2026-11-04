import type { Metadata } from 'next';
import { Inter, Cairo } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'NiDam — Plateformes de gestion pour PMEs marocaines',
  description:
    'NiDam conçoit et déploie des plateformes de gestion sur mesure pour les PMEs, commerces et associations du Maroc en moins de 15 jours.',
  keywords: ['gestion', 'PME', 'Maroc', 'ERP', 'plateforme', 'Meknès', 'NiDam'],
  openGraph: {
    title: 'NiDam — Plateformes de gestion pour PMEs marocaines',
    description:
      'Systèmes opérationnels déployés en moins de 15 jours pour les PMEs, commerces et associations du Maroc.',
    type: 'website',
  },
};

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className={`${inter.variable} ${cairo.variable}`}
    >
      <body className={`antialiased ${locale === 'ar' ? 'font-arabic' : 'font-sans'}`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
