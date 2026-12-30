import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/**
 * Fixed hairline at the top of the viewport. It fills with the page scroll
 * progress in the ROR red → silver → neon red gradient.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-[#D71936] via-[#D9D9E0] to-[#FF2A45] shadow-[0_0_12px_rgba(255,42,69,0.4)]"
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : smooth }}
    />
  );
}
