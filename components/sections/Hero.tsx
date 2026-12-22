import { useTranslations } from 'next-intl';
import { MessageCircle } from 'lucide-react';
import EmblemAssembly from '@/components/EmblemAssembly';
import ActionLink from '@/components/ui/ActionLink';
import BrowserFrame, { PhoneFrame } from '@/components/ui/BrowserFrame';
import SplitTitle from '@/components/ui/SplitTitle';
import Reveal from '@/components/ui/Reveal';
import ZelligePattern from '@/components/ui/ZelligePattern';
import { whatsappUrl } from '@/content/site';
import { getProject } from '@/content/projects';

/**
 * Opening scene, from disorder to order: loose notes, spreadsheet cells and messages float around
 * the emblem while it assembles. Scrolling pulls them in, goes through the emblem and opens onto a
 * real system in daylight. Without motion, the two states are simply stacked.
 */
export default function Hero() {
  const t = useTranslations('home.hero');
  const tNav = useTranslations('nav');
  const tWa = useTranslations('whatsapp');
  const tCta = useTranslations('cta_section');
  const tProjects = useTranslations('projects');
  const shots = getProject('electro-zaki')!.shots;

  const scrap = 'scrap absolute';
  const note = 'paper rounded-[4px] py-2.5 pe-5 ps-14 font-hand leading-8 text-[#24406b] shadow-[0_18px_40px_-12px_rgb(0_0_0/0.6)]';

  return (
    <section aria-labelledby="hero-title" className="scene-hero relative bg-nidam-navy-ink">
      <div className="stage">
        <div className="stage-dark overflow-hidden text-white">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_70%_at_72%_50%,rgb(24_66_100)_0%,transparent_72%)] rtl:-scale-x-100" />
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(28%_38%_at_74%_52%,rgb(0_173_60/0.16)_0%,transparent_100%)] rtl:-scale-x-100" />
          <ZelligePattern id="hero" color="rgb(120 190 160)" opacity={0.17} className="[mask-image:radial-gradient(60%_80%_at_75%_50%,black,transparent)] rtl:-scale-x-100" />

          <div className="mx-auto grid h-full min-h-[100svh] max-w-7xl grid-rows-[1fr_auto] items-center gap-6 px-5 pb-8 pt-24 sm:px-6 lg:grid-cols-[1.12fr_1fr] lg:grid-rows-1 lg:gap-10 lg:px-8 lg:pb-10">
            <div className="hero-text relative z-10 order-2 lg:order-1">
              <Reveal className="reveal-group">
                <h1 id="hero-title" className="text-balance text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[3.75rem] lg:text-[4.1rem] xl:text-[4.9rem] rtl:leading-[1.25]">
                  <SplitTitle text={t('title')} />
                </h1>
              </Reveal>
              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-white/75 sm:text-lg lg:mt-7">{t('subtitle')}</p>
              <div className="mt-7 flex flex-wrap gap-3 lg:mt-9">
                <ActionLink href="/contact" tone="white">{tNav('cta')}</ActionLink>
                <ActionLink href={whatsappUrl(tWa('prefill'))} tone="ghost">
                  <MessageCircle size={18} aria-hidden="true" />
                  {tCta('whatsapp_cta')}
                </ActionLink>
              </div>
            </div>

            <div className="order-1 flex h-full items-center justify-center lg:order-2" aria-hidden="true">
              <div className="hero-anchor relative">
                <div data-depth="-26">
                  <div className="hero-emblem">
                    <EmblemAssembly className="h-[min(30svh,15rem)] sm:h-[min(34svh,20rem)] lg:h-[min(56svh,30rem)]" />
                  </div>
                </div>

                <div className={`${scrap} -start-28 -top-6 sm:-start-32 lg:-start-28 lg:top-2`}>
                  <div className="drift" style={{ '--delay': '-1s' } as React.CSSProperties}>
                    <p className={`${note} -rotate-6 scale-[0.7] whitespace-nowrap text-2xl sm:scale-100`}>{t('scraps.credit')}</p>
                  </div>
                </div>
                <div className={`${scrap} -end-28 top-14 sm:-end-32 sm:top-8 lg:-end-20 lg:top-16`}>
                  <div className="drift" style={{ '--delay': '-3s' } as React.CSSProperties}>
                    <p className="rotate-3 scale-[0.78] whitespace-nowrap rounded-[14px] sm:scale-100 rounded-se-[3px] bg-[#d9fdd3] px-4 py-2.5 text-sm text-[#14301f] shadow-[0_18px_40px_-12px_rgb(0_0_0/0.6)]">{t('scraps.message')}</p>
                  </div>
                </div>
                <div className={`${scrap} -start-36 bottom-6 hidden sm:block lg:-start-24 lg:bottom-24`}>
                  <div className="drift" style={{ '--delay': '-2s' } as React.CSSProperties}>
                    <div dir="ltr" className="grid rotate-3 grid-cols-[2rem_5.5rem_5rem] overflow-hidden rounded-[4px] bg-white text-xs text-nidam-navy shadow-[0_18px_40px_-12px_rgb(0_0_0/0.6)] [&>*]:border-b [&>*]:border-e [&>*]:border-nidam-line [&>*]:px-2 [&>*]:py-1.5">
                      <span className="bg-nidam-surface text-nidam-muted">17</span><span>iPhone 13</span><span className="text-end">4 350</span>
                      <span className="bg-nidam-surface text-nidam-muted">18</span><span>Stock</span><span className="bg-red-50 text-end font-medium text-red-700">#REF!</span>
                    </div>
                  </div>
                </div>
                <div className={`${scrap} -bottom-5 -end-24 sm:-end-28 lg:-end-16 lg:bottom-6`}>
                  <div className="drift" style={{ '--delay': '-4s' } as React.CSSProperties}>
                    <p className={`${note} rotate-6 scale-[0.7] whitespace-nowrap text-2xl sm:scale-100`}>{t('scraps.till')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Daylight: the system */}
        <div className="stage-light bg-nidam-surface">
          <div className="flex h-full flex-col items-center justify-center gap-6 px-5 pt-16 lg:gap-9">
            <p className="reveal-title text-balance text-center text-3xl font-semibold tracking-[-0.025em] text-nidam-navy sm:text-5xl">{t('reveal')}</p>
            <div className="relative w-full" style={{ maxWidth: 'min(68rem, calc((100svh - 15rem) * 1.6))' }}>
              <div className="reveal-screen">
                <BrowserFrame src={shots.desktop} alt={tProjects('screenshot_alt_demo', { name: 'Electro Zaki' })} sizes="(min-width: 1024px) 1088px, 92vw" />
              </div>
              {shots.mobile && (
                <div className="reveal-phone relative z-10 -mt-12 ms-auto me-3 w-[42%] max-w-[11rem] sm:absolute sm:-bottom-8 sm:-end-6 sm:me-0 sm:mt-0 sm:w-[19%] sm:max-w-none">
                  <PhoneFrame src={shots.mobile} alt="" sizes="(min-width: 640px) 210px, 40vw" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
