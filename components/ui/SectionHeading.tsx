import Reveal from './Reveal';
import SplitTitle from './SplitTitle';

interface SectionHeadingProps {
  id: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/** Section title + one supporting line, aligned to the start. The title gets `id` for aria-labelledby. */
export default function SectionHeading({ id, title, subtitle, className = 'mb-12 md:mb-16' }: SectionHeadingProps) {
  return (
    <Reveal className={`reveal-group max-w-3xl ${className}`}>
      <h2 id={id} className="text-balance text-[2rem] font-semibold leading-[1.12] tracking-[-0.025em] text-nidam-navy sm:text-[2.25rem] lg:text-[3.25rem]">
        <SplitTitle text={title} />
      </h2>
      {subtitle && <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-nidam-muted">{subtitle}</p>}
    </Reveal>
  );
}
