import { Link } from '@/lib/navigation';

const TONES = {
  green: 'bg-nidam-green-dark text-white hover:bg-nidam-green-darker focus-visible:ring-nidam-green',
  white: 'bg-white text-nidam-navy hover:bg-nidam-green-soft focus-visible:ring-white',
  ghost: 'text-white ring-1 ring-inset ring-white/40 hover:bg-white/10 hover:ring-white/70 focus-visible:ring-white',
  line: 'text-nidam-navy ring-1 ring-inset ring-nidam-navy/25 hover:bg-nidam-navy hover:text-white focus-visible:ring-nidam-green',
} as const;

interface ActionLinkProps {
  href: string;
  tone?: keyof typeof TONES;
  className?: string;
  children: React.ReactNode;
}

/** The site's one button shape. Outside links (WhatsApp) open in a new tab. */
export default function ActionLink({ href, tone = 'green', className = '', children }: ActionLinkProps) {
  const cls = `group/btn inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 py-3 text-[0.95rem] font-medium
    transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[0.97]
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${TONES[tone]} ${className}`;
  return href.startsWith('http')
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>
    : <Link href={href} className={cls}>{children}</Link>;
}
