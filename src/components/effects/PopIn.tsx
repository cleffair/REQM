import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { VIEWPORT_CONFIG } from '../../lib/motion';
import { WordReveal } from './WordReveal';

type Accent = 'red' | 'neon' | 'silver';

const DOT_CLASS: Record<Accent, string> = {
  red: 'bg-[#D71936] shadow-[0_0_10px_rgba(215,25,54,0.9)]',
  neon: 'bg-[#FF2A45] shadow-[0_0_10px_rgba(255,42,69,0.9)]',
  silver: 'bg-[#D9D9E0] shadow-[0_0_10px_rgba(217,217,224,0.7)]',
};

interface PopInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Scroll-triggered "pop": the text springs up from a smaller, blurred state
 * into sharp focus. Used for accent words and short callouts.
 */
export function PopIn({ children, className = '', delay = 0 }: PopInProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={`inline-block ${className}`}>{children}</span>;
  }

  return (
    <motion.span
      className={`inline-block will-change-transform ${className}`}
      initial={{ opacity: 0, scale: 0.62, y: 20, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      viewport={VIEWPORT_CONFIG}
      transition={{ type: 'spring', stiffness: 250, damping: 19, mass: 0.7, delay }}
    >
      {children}
    </motion.span>
  );
}

interface PopLineProps {
  text: string;
  /** Treatment for the leading words (masked word reveal). */
  wordClassName?: string;
  /** Treatment for the final word (pop). Falls back to `wordClassName`. */
  popClassName?: string;
  delay?: number;
}

/**
 * Headline line where the leading words rise from their masks and the final
 * word pops in. Gives each headline one clear accent moment.
 */
export function PopLine({ text, wordClassName = '', popClassName = '', delay = 0.1 }: PopLineProps) {
  const words = text.trim().split(' ');
  const last = words[words.length - 1];
  const lead = words.slice(0, -1).join(' ');

  if (!lead) {
    return (
      <PopIn delay={delay} className={popClassName || wordClassName}>
        {last}
      </PopIn>
    );
  }

  return (
    <>
      <WordReveal text={lead} wordClassName={wordClassName} delay={delay * 0.6} />
      <span className="inline-block w-[0.24em]" aria-hidden="true" />
      <PopIn delay={delay} className={popClassName || wordClassName}>
        {last}
      </PopIn>
    </>
  );
}

interface AnnotationProps {
  children: ReactNode;
  accent?: Accent;
  className?: string;
  delay?: number;
}

/**
 * Small editorial callout chip. Pops in on scroll like a label pinned to the
 * layout: chapter marker, status, or media note. Copy stays in `src/data`.
 */
export function Annotation({ children, accent = 'red', className = '', delay = 0 }: AnnotationProps) {
  const prefersReducedMotion = useReducedMotion();

  const chip = (
    <span
      className={`inline-flex max-w-full items-center gap-2 border border-white/15 bg-[#0B0910]/85 px-3 py-1.5 font-display text-[10px] font-medium uppercase leading-[1.4] tracking-[0.22em] text-[#D9D9E0]/90 backdrop-blur-sm ${className}`}
    >
      <span className={`h-1.5 w-1.5 shrink-0 ${DOT_CLASS[accent]}`} aria-hidden="true" />
      <span>{children}</span>
    </span>
  );

  if (prefersReducedMotion) return chip;

  return (
    <motion.span
      className="inline-flex max-w-full"
      initial={{ opacity: 0, scale: 0.72, y: 10 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ type: 'spring', stiffness: 320, damping: 18, mass: 0.6, delay }}
    >
      {chip}
    </motion.span>
  );
}
