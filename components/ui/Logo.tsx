import Image from 'next/image';

// Official logo files from /public/brand. Never redraw, stretch or recolor them.
const FILES = {
  full:   { src: '/brand/Nidam-02.png', width: 2016, height: 534 }, // emblem + "NiDam" wordmark
  emblem: { src: '/brand/Nidam-01.png', width: 690,  height: 890 }, // green emblem only
} as const;

interface LogoProps {
  variant?: keyof typeof FILES;
  /** Height utility, e.g. "h-8". Width follows the file's proportions. */
  className?: string;
  priority?: boolean;
}

export default function Logo({ variant = 'full', className = 'h-8', priority = false }: LogoProps) {
  const f = FILES[variant];
  return (
    <Image
      src={f.src}
      width={f.width}
      height={f.height}
      alt="NIDAM"
      priority={priority}
      className={`w-auto ${className}`}
    />
  );
}
