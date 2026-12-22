import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';

/**
 * Before / after on one sheet: scrolling sweeps a green line across a notebook page and leaves
 * the same five lines clean and reliable. Without motion, both sheets are shown.
 */
export default function PainSolution() {
  const t = useTranslations('home.pain');
  const before = t.raw('before_items') as string[];
  const after = t.raw('after_items') as string[];
  const sheet = 'sheet flex flex-col rounded-[12px] p-5 sm:p-9 lg:px-12';
  const row = 'flex min-h-16 items-center gap-4';
  const TILT = ['-rotate-1', 'rotate-[0.7deg]', '-rotate-[0.6deg]', 'rotate-1', '-rotate-[0.8deg]'];

  return (
    <section id="why" aria-labelledby="pain-title" data-scrub data-start="top top" data-end="bottom bottom" className="scene-wipe bg-nidam-surface">
      <div className="stage py-16">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
          <div>
            <h2 id="pain-title" className="text-balance text-[1.8rem] font-semibold leading-[1.12] tracking-[-0.025em] text-nidam-navy sm:text-[2.25rem] lg:text-[3.25rem]">{t('title')}</h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-nidam-muted sm:text-lg lg:mt-6">{t('subtitle')}</p>
          </div>

          <div className="wipe relative">
            <div className={`${sheet} paper shadow-[0_30px_70px_-35px_rgb(7_22_38/0.45)]`}>
              <h3 className="ps-9 font-hand text-2xl text-[#b03a3a] sm:text-3xl">{t('before_title')}</h3>
              <ul className="mt-2 ps-9">
                {before.map((item, i) => (
                  <li key={item} className={`${row} ${TILT[i]} font-hand text-[1.45rem] leading-7 text-[#24406b] sm:text-[1.75rem]`}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={`${sheet} sheet-after bg-nidam-navy text-white`}>
              <h3 className="text-xl font-semibold sm:text-2xl">{t('after_title')}</h3>
              <ul className="mt-2">
                {after.map((item) => (
                  <li key={item} className={`${row} text-[0.95rem] leading-snug sm:text-lg`}>
                    <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                      <span aria-hidden="true" className="absolute inset-0.5 rotate-45 rounded-[3px] bg-nidam-green" />
                      <Check size={14} strokeWidth={3} aria-hidden="true" className="relative text-nidam-navy-ink" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <span aria-hidden="true" className="wipe-line absolute -inset-y-4 w-px bg-nidam-green">
              <span className="absolute -start-[7px] top-1/2 h-[15px] w-[15px] rotate-45 bg-nidam-green" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
