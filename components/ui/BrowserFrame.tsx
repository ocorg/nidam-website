import Image from 'next/image';

interface BrowserFrameProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/** A real screenshot inside a simple browser window. Always left-to-right, like a real screen. */
export default function BrowserFrame({ src, alt, priority, sizes = '(min-width: 1024px) 50vw, 100vw', className = '' }: BrowserFrameProps) {
  return (
    <div
      dir="ltr"
      className={`overflow-hidden rounded-[12px] border border-nidam-line bg-white shadow-xl shadow-nidam-navy/10 ${className}`}
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-nidam-line bg-nidam-surface px-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-nidam-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-nidam-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-nidam-line" />
      </div>
      <div className="relative aspect-[16/10] bg-nidam-surface">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}
