import type { ReactNode, RefObject } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  scrollRootRef?: RefObject<HTMLElement | null>;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  scrollRootRef,
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion() ?? false;

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 'some',
        root: scrollRootRef,
      }}
      transition={{
        duration: 0.56,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
