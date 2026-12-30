import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { pageTransitionVariants } from '../../lib/motion';

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Wraps route content with a weighted cinematic fade/translate transition.
 * Degrades cleanly when the user prefers reduced motion.
 */
export function PageTransition({ children, className = '' }: PageTransitionProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}

