import Image from 'next/image';

interface FrameProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/** A real screen inside a thin window. Always left-to-right, like the real device. */
export default function BrowserFrame({ src, alt, priority, sizes = '(min-width: 1024px) 60vw, 100vw', className = '' }: FrameProps) {
  return (
    <div dir="ltr" className={`overflow-hidden rounded-[12px] bg-white p-1.5 shadow-[0_40px_90px_-30px_rgb(7_22_38/0.45)] ring-1 ring-black/10 ${className}`}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] bg-nidam-surface">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}

/** The same system on a phone. Corners in % so they keep their shape at every size. */
export function PhoneFrame({ src, alt, sizes = '240px', className = '' }: FrameProps) {
  return (
    <div dir="ltr" className={`overflow-hidden rounded-[13%/6.3%] bg-nidam-navy-ink p-1.5 shadow-[0_30px_70px_-20px_rgb(7_22_38/0.6)] ring-1 ring-white/15 ${className}`}>
      <div className="relative aspect-[390/800] overflow-hidden rounded-[11%/5.3%] bg-nidam-surface">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}
