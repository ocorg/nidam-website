import Image from 'next/image';
import Reveal from './Reveal';
import SplitTitle from './SplitTitle';
import ZelligePattern from './ZelligePattern';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** Extra room at the bottom when the next block overlaps the header */
  overlap?: boolean;
  /** Replaces the emblem on the end side */
  aside?: React.ReactNode;
  children?: React.ReactNode;
}

/** Dark opening of every inner page: the night the page then leaves for the light. */
export default function PageHeader({ title, subtitle, overlap, aside, children }: PageHeaderProps) {
  return (
    <header className={`relative overflow-hidden bg-nidam-navy-ink pt-36 text-white md:pt-44 ${overlap ? 'pb-40 md:pb-52' : 'pb-16 md:pb-24'}`}>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_85%_10%,rgb(21_54_84)_0%,transparent_70%)] rtl:-scale-x-100" />
      <ZelligePattern id="page-header" color="rgb(120 190 160)" opacity={0.16} className="[mask-image:linear-gradient(to_left,black,transparent_65%)] rtl:-scale-x-100" />
      {aside ?? (
        <Image
          src="/brand/Nidam-01.png" alt="" width={690} height={890} priority
          className="animate-fade-up absolute -bottom-24 end-[4%] hidden h-[130%] w-auto opacity-[0.16] lg:block"
        />
      )}
      <Reveal className="reveal-group relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <h1 className="max-w-[17ch] text-balance text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[3.75rem] lg:text-[4.5rem] rtl:leading-[1.25]">
          <SplitTitle text={title} />
        </h1>
        {subtitle && <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-white/75">{subtitle}</p>}
        {children}
      </Reveal>
    </header>
  );
}
