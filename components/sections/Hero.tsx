import { useTranslations } from 'next-intl';
import { MessageCircle, FileText, PackageCheck, GraduationCap } from 'lucide-react';
import { Link } from '@/lib/navigation';
import BrowserFrame from '@/components/ui/BrowserFrame';
import ZelligePattern from '@/components/ui/ZelligePattern';
import { whatsappUrl } from '@/content/site';

export default function Hero() {
  const t = useTranslations('home.hero');
  const tNav = useTranslations('nav');
  const tWa = useTranslations('whatsapp');
  const tCta = useTranslations('cta_section');

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white pt-28 md:pt-36">
      <ZelligePattern id="hero" opacity={0.05} color="rgb(0 173 60)" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-nidam-surface" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 md:pb-24 lg:grid-cols-[1fr_1.1fr] lg:px-8">
        {/* Text */}
        <div>
          <p className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-nidam-green/25 bg-nidam-green-soft px-4 py-1.5 text-sm font-medium text-nidam-green-darker">
            <span className="h-2 w-2 shrink-0 rounded-full bg-nidam-green" aria-hidden="true" />
            {t('badge')}
          </p>

          <h1 id="hero-title" className="text-4xl font-bold leading-[1.12] text-nidam-navy sm:text-5xl lg:text-[3.4rem]">
            {t('title')}
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-nidam-muted">
            {t('subtitle')}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-nidam-green-dark px-6 py-3.5 text-sm font-semibold text-white shadow-sm
                         transition-all duration-200 hover:-translate-y-0.5 hover:bg-nidam-green-darker hover:shadow-md active:translate-y-0
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green focus-visible:ring-offset-2"
            >
              <FileText size={18} aria-hidden="true" />
              {tNav('cta')}
            </Link>
            <a
              href={whatsappUrl(tWa('prefill'))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-nidam-navy/15 bg-white px-6 py-3 text-sm font-semibold text-nidam-navy
                         transition-all duration-200 hover:border-nidam-navy hover:bg-nidam-navy hover:text-white
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green focus-visible:ring-offset-2"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {tCta('whatsapp_cta')}
            </a>
          </div>
        </div>

        {/* Real system screenshot + floating glass chips */}
        <div className="relative">
          <BrowserFrame src="/projects/electro-zaki/dashboard.webp" alt={t('screenshot_alt')} priority sizes="(min-width: 1024px) 55vw, 100vw" />

          <div className="absolute -bottom-5 start-4 flex items-center gap-2.5 rounded-[10px] border border-white/60 bg-white/80 px-4 py-3 shadow-lg shadow-nidam-navy/10 backdrop-blur-md sm:start-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-nidam-green-soft text-nidam-green-dark">
              <PackageCheck size={18} aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-nidam-navy">{t('chip_stock')}</span>
          </div>
          <div className="absolute -top-5 end-4 hidden items-center gap-2.5 rounded-[10px] border border-white/60 bg-white/80 px-4 py-3 shadow-lg shadow-nidam-navy/10 backdrop-blur-md sm:flex sm:end-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-nidam-green-soft text-nidam-green-dark">
              <GraduationCap size={18} aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-nidam-navy">{t('chip_training')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
