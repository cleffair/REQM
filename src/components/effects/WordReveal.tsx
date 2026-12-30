import { motion, useReducedMotion } from 'framer-motion';
import { CINEMATIC_EASE, VIEWPORT_CONFIG } from '../../lib/motion';

interface WordRevealProps {
  text: string;
  /** Class applied to the outer inline wrapper. */
  className?: string;
  /** Class applied to each animated word (e.g. `text-chrome` or `text-outline`). */
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}

/**
 * Masked word-by-word entrance for display headlines.
 * Each word rises out of its own overflow-hidden mask with a controlled stagger.
 * Falls back to static text when reduced motion is enabled.
 */
export function WordReveal({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.07,
}: WordRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    return <span className={`inline-block ${className} ${wordClassName}`}>{text}</span>;
  }

  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom"
        >
          <motion.span
            className={`inline-block will-change-transform ${wordClassName}`}
            initial={{ y: '112%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{
              duration: 0.82,
              delay: delay + index * stagger,
              ease: CINEMATIC_EASE,
            }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
