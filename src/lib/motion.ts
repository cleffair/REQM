import type { Transition, Variants } from 'framer-motion';

/**
 * ROR Cinematic Motion System
 * Shared easing curves, durations, and Framer Motion variants.
 * Deliberate, weighted, and restrained — never bouncy or cartoonish.
 */

export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  fast: 0.22,
  base: 0.42,
  slow: 0.68,
  page: 0.38,
} as const;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 'some' as const,
};

export const cinematicTransition: Transition = {
  duration: MOTION_DURATION.slow,
  ease: CINEMATIC_EASE,
};

export const pageTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    y: 12,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.page,
      ease: CINEMATIC_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.24,
      ease: CINEMATIC_EASE,
    },
  },
};

export const revealUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.slow,
      ease: CINEMATIC_EASE,
    },
  },
};

export const revealFadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: MOTION_DURATION.slow,
      ease: CINEMATIC_EASE,
    },
  },
};

export const imageRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.04,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: CINEMATIC_EASE,
    },
  },
};

export const staggerContainerVariants = (staggerDelay = 0.08, delayChildren = 0.04): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren,
    },
  },
});

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.56,
      ease: CINEMATIC_EASE,
    },
  },
};

