import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CINEMATIC_EASE, VIEWPORT_CONFIG } from '../../lib/motion';

interface ClipRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Mask-style image reveal: the frame opens upward via clip-path while the media
 * settles from a subtle zoom. Falls back to static content for reduced motion.
 */
export function ClipReveal({ children, className = '', delay = 0 }: ClipRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 1, delay, ease: CINEMATIC_EASE }}
    >
      <motion.div
        className="relative h-full w-full will-change-transform"
        initial={{ scale: 1.09 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 1.35, delay, ease: CINEMATIC_EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
