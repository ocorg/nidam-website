import Reveal from './Reveal';

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Use on dark backgrounds */
  inverted?: boolean;
}

/** Eyebrow + title + subtitle, centered. The title gets `id` for aria-labelledby. */
export default function SectionHeading({ id, eyebrow, title, subtitle, inverted }: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <p className={`mb-3 inline-flex items-center gap-2 text-sm font-semibold ${inverted ? 'text-nidam-green' : 'text-nidam-green-dark'}`}>
        <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-nidam-green" />
        {eyebrow}
      </p>
      <h2 id={id} className={`text-3xl font-bold leading-tight md:text-4xl ${inverted ? 'text-white' : 'text-nidam-navy'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg leading-relaxed ${inverted ? 'text-white/75' : 'text-nidam-muted'}`}>{subtitle}</p>
      )}
    </Reveal>
  );
}
