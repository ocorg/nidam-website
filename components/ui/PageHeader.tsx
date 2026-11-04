import ZelligePattern from './ZelligePattern';
import Reveal from './Reveal';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

/** Top band of inner pages: leaves room for the fixed header, carries the zellige motif. */
export default function PageHeader({ eyebrow, title, subtitle, children }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden bg-white pb-14 pt-32 md:pb-20 md:pt-40">
      <ZelligePattern id="page-header" opacity={0.05} color="rgb(0 173 60)" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-nidam-surface" aria-hidden="true" />
      <Reveal className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-nidam-green-dark">
          <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-nidam-green" />
          {eyebrow}
        </p>
        <h1 className="text-4xl font-bold leading-tight text-nidam-navy md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-5 text-lg leading-relaxed text-nidam-muted">{subtitle}</p>}
        {children}
      </Reveal>
    </header>
  );
}
