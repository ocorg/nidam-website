import type { Metadata } from 'next';
import { Aref_Ruqaa, Caveat, Readex_Pro } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Toaster } from 'sonner';
import SkipLink from '@/components/SkipLink';
import StructuredData from '@/components/StructuredData';
import { locales } from '@/lib/navigation';
import { SITE_URL } from '@/content/site';
import '../globals.css';

// One font for Latin and Arabic, so all three languages look consistent.
const readex = Readex_Pro({
  subsets: ['latin', 'arabic'],
  variable: '--font-readex',
  display: 'swap',
});

// Handwriting, only for the notebook scenes. Not preloaded: it must never slow the page down.
const hand = Caveat({ subsets: ['latin'], variable: '--font-hand', display: 'swap', preload: false });
const handAr = Aref_Ruqaa({ subsets: ['arabic'], weight: '400', variable: '--font-hand-ar', display: 'swap', preload: false });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    metadataBase: new URL(SITE_URL),
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `/${locale}`,
      siteName: 'NIDAM',
      locale,
      type: 'website',
      images: [{ url: '/og.png', width: 1200, height: 630, alt: 'NIDAM' }],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locales, locale)) notFound();
  // Enables static rendering for every page under this layout
  setRequestLocale(locale);
  const all = await getMessages();
  // Client components only need these namespaces; the rest is rendered on the server.
  const messages = Object.fromEntries(((['nav', 'whatsapp', 'contact', 'projects'] as const)).map((k) => [k, all[k]]));

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className={`${readex.variable} ${hand.variable} ${handAr.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        {/* Without JavaScript, scroll-reveal content must still be visible */}
        <noscript><style>{'.reveal{opacity:1!important;transform:none!important}.split-word>span{transform:none!important}'}</style></noscript>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <StructuredData locale={locale} />
          <SkipLink />
          <Navbar />
          {children}
          <Footer />
          <WhatsAppButton />
          <Toaster position="top-center" richColors closeButton dir={locale === 'ar' ? 'rtl' : 'ltr'} toastOptions={{ style: { fontFamily: 'var(--font-readex)' } }} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
