import { motion, useReducedMotion } from 'framer-motion';

interface AmbientBackgroundProps {
  /** Intensity profile for the red ambient light washes. */
  variant?: 'default' | 'hero' | 'subtle';
  className?: string;
}

/**
 * Ambient red lighting layer: two slow, GPU-composited washes (primary red and
 * neon red) over matte black. No other hues.
 */
export function AmbientBackground({
  variant = 'default',
  className = '',
}: AmbientBackgroundProps) {
  const prefersReducedMotion = useReducedMotion();

  const intensity =
    variant === 'hero'
      ? { neon: 'opacity-[0.16]', red: 'opacity-[0.20]' }
      : variant === 'subtle'
        ? { neon: 'opacity-[0.08]', red: 'opacity-[0.10]' }
        : { neon: 'opacity-[0.12]', red: 'opacity-[0.14]' };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 select-none overflow-hidden ${className}`}
    >
      {/* Neon red wash — top left */}
      <motion.div
        className={`absolute -left-[12%] -top-[20%] h-[62vw] w-[62vw] max-h-[760px] max-w-[760px] rounded-full blur-[110px] will-change-transform ${intensity.neon}`}
        style={{
          background: 'radial-gradient(circle, rgba(255, 42, 69, 0.72) 0%, rgba(255, 42, 69, 0) 70%)',
        }}
        animate={prefersReducedMotion ? undefined : { x: [0, 18, 0], y: [0, 12, 0] }}
        transition={
          prefersReducedMotion ? undefined : { duration: 18, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      {/* Crimson wash — top right */}
      <motion.div
        className={`absolute -right-[12%] -top-[18%] h-[60vw] w-[60vw] max-h-[740px] max-w-[740px] rounded-full blur-[110px] will-change-transform ${intensity.red}`}
        style={{
          background: 'radial-gradient(circle, rgba(215, 25, 54, 0.74) 0%, rgba(215, 25, 54, 0) 70%)',
        }}
        animate={prefersReducedMotion ? undefined : { x: [0, -16, 0], y: [0, 16, 0] }}
        transition={
          prefersReducedMotion ? undefined : { duration: 21, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      {/* Precision grid texture at very low contrast */}
      <div className="surface-noise absolute inset-0 opacity-50" />

      {/* Bottom fade into primary background */}
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: 'linear-gradient(180deg, rgba(8,6,9,0) 0%, #080609 100%)' }}
      />
    </div>
  );
}
