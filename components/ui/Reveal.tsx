'use client';

import { useEffect, useRef } from 'react';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li';
}

/**
 * Fades content up when it scrolls into view, with plain CSS (see .reveal in globals.css).
 * The class is toggled on the element directly: no re-render, no animation library.
 * Reduced-motion visitors and visitors without JavaScript see the content immediately.
 */
export default function Reveal({ children, delay = 0, className = '', as = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -60px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const props = {
    className: `reveal ${className}`,
    style: delay ? ({ '--reveal-delay': `${delay}s` } as React.CSSProperties) : undefined,
  };
  return as === 'li'
    ? <li ref={ref as React.Ref<HTMLLIElement>} {...props}>{children}</li>
    : <div ref={ref as React.Ref<HTMLDivElement>} {...props}>{children}</div>;
}
