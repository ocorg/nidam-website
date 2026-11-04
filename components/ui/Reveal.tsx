'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li';
}

/**
 * Fades content up when it scrolls into view.
 * Visitors who prefer reduced motion get an instant appear (no movement, no fade).
 * The starting state is the same on server and browser, so nothing can stay stuck invisible.
 */
export default function Reveal({ children, delay = 0, className, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = as === 'li' ? motion.li : motion.div;

  return (
    <Tag
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={reduce ? { duration: 0 } : { duration: 0.45, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </Tag>
  );
}
