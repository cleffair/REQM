import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CINEMATIC_EASE,
  VIEWPORT_CONFIG,
  imageRevealVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from '../../lib/motion';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'none';
  distance?: number;
}

/**
 * Reusable scroll-triggered reveal primitive.
 * Automatically degrades to static content when reduced motion is enabled.
 */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 22,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialY = direction === 'up' ? distance : direction === 'down' ? -distance : 0;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: initialY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: 0.65,
        delay,
        ease: CINEMATIC_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

interface TextEntranceProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Masked vertical entrance for display headlines and eyebrow labels. */
export function TextEntrance({ children, className = '', delay = 0 }: TextEntranceProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: '105%' }}
        whileInView={{ opacity: 1, y: '0%' }}
        viewport={VIEWPORT_CONFIG}
        transition={{
          duration: 0.72,
          delay,
          ease: CINEMATIC_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
}

/** Restrained zoom-and-fade reveal for photography and brand media. */
export function ImageReveal({ children, className = '' }: ImageRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      variants={imageRevealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerGroup({
  children,
  className = '',
  staggerDelay = 0.08,
}: StaggerGroupProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={staggerContainerVariants(staggerDelay)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={staggerItemVariants}>
      {children}
    </motion.div>
  );
}

