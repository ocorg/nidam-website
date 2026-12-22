import { useTranslations } from 'next-intl';
import { MessageCircle } from 'lucide-react';
import ActionLink from '@/components/ui/ActionLink';
import Reveal from '@/components/ui/Reveal';
import SplitTitle from '@/components/ui/SplitTitle';
import ZelligePattern from '@/components/ui/ZelligePattern';
import { whatsappUrl } from '@/content/site';

/** Closing invitation, in the logo's green. */
export default function CTASection() {
  const t = useTranslations('cta_section');
  const tWa = useTranslations('whatsapp');
  const tNav = useTranslations('nav');

  return (
    <section className="relative overflow-hidden bg-nidam-green-dark text-white" aria-labelledby="cta-title">
      <ZelligePattern id="cta" color="white" opacity={0.3} className="[mask-image:linear-gradient(to_left,black,transparent_60%)] rtl:-scale-x-100" />
      <Reveal className="reveal-group relative mx-auto max-w-7xl px-5 py-24 sm:px-6 md:py-36 lg:px-8">
        <h2 id="cta-title" className="max-w-[16ch] text-balance text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[3.75rem] lg:text-[4.5rem] rtl:leading-[1.25]">
          <SplitTitle text={t('title')} />
        </h2>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed">{t('subtitle')}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ActionLink href={whatsappUrl(tWa('prefill'))} tone="white">
            <MessageCircle size={18} aria-hidden="true" />
            {t('whatsapp_cta')}
          </ActionLink>
          <ActionLink href="/contact" tone="ghost" className="!ring-white/70">{tNav('cta')}</ActionLink>
        </div>
      </Reveal>
    </section>
  );
}
