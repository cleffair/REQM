import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], [data-cursor]';

const DOT_SPRING = { stiffness: 1100, damping: 60, mass: 0.25 };
const RING_SPRING = { stiffness: 260, damping: 28, mass: 0.5 };

/**
 * Aesthetic desktop cursor: a precise dot with a trailing ring.
 * The ring grows over links and buttons, and shows a short label when the
 * hovered element carries `data-cursor-label`. It never renders for touch
 * devices or when reduced motion is enabled, so the native cursor stays. If the
 * user turns reduced motion on while the page is open, the cursor unmounts and
 * the native cursor returns at once.
 */
export function CustomCursor() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const dotX = useSpring(rawX, DOT_SPRING);
  const dotY = useSpring(rawY, DOT_SPRING);
  const ringX = useSpring(rawX, RING_SPRING);
  const ringY = useSpring(rawY, RING_SPRING);

  // Enable only on fine pointers without reduced motion. This re-runs when the
  // user turns reduced motion on or off while the page is open.
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const update = () => setEnabled(!prefersReducedMotion && finePointer.matches);
    update();
    finePointer.addEventListener('change', update);
    return () => finePointer.removeEventListener('change', update);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled || prefersReducedMotion) return;
    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);
    };

    const onMouseOver = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest(INTERACTIVE_SELECTOR) : null;
      if (!target) {
        setActive(false);
        setLabel(null);
        return;
      }
      setActive(true);
      setLabel(target.getAttribute('data-cursor-label'));
    };

    const onMouseOut = (event: MouseEvent) => {
      // relatedTarget is null when the pointer leaves the window.
      if (!event.relatedTarget) {
        setVisible(false);
        setActive(false);
        setLabel(null);
      }
    };

    const onPointerDown = () => setPressed(true);
    const onPointerUp = () => setPressed(false);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      setVisible(false);
      setActive(false);
      setLabel(null);
      setPressed(false);
    };
  }, [enabled, prefersReducedMotion, rawX, rawY]);

  if (!enabled || prefersReducedMotion) return null;

  const ringSize = label ? 84 : active ? 56 : 36;

  return (
    <div
      aria-hidden="true"
      data-cursor-root
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Trailing ring */}
      <motion.div className="absolute left-0 top-0" style={{ x: ringX, y: ringY }}>
        <motion.div
          data-cursor-ring
          className={`flex items-center justify-center rounded-full border transition-colors duration-300 ${
            label
              ? 'border-[#D71936]/80 bg-[#D71936]/20'
              : active
                ? 'border-[#D71936]/80 bg-[#D71936]/10'
                : 'border-white/45 bg-white/[0.03]'
          }`}
          style={{ x: '-50%', y: '-50%' }}
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: visible ? 1 : 0,
            scale: pressed ? 0.82 : 1,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 26, mass: 0.5 }}
        >
          <motion.span
            className="whitespace-nowrap font-display text-[9px] font-semibold uppercase leading-none tracking-[0.2em] text-[#F2F0F5]"
            animate={{ opacity: label ? 1 : 0, scale: label ? 1 : 0.6 }}
            transition={{ duration: 0.2 }}
          >
            {label}
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Precise dot */}
      <motion.div className="absolute left-0 top-0" style={{ x: dotX, y: dotY }}>
        <motion.div
          data-cursor-dot
          className="rounded-full bg-[#F2F0F5] shadow-[0_0_12px_rgba(215,25,54,0.9)]"
          style={{ x: '-50%', y: '-50%' }}
          animate={{
            width: label ? 0 : active ? 4 : 6,
            height: label ? 0 : active ? 4 : 6,
            opacity: visible && !label ? 1 : 0,
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
    </div>
  );
}
