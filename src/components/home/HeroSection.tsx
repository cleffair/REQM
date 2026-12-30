import { useRef, type PointerEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HOME_COPY } from '../../data/home';
import { ORGANIZATION } from '../../data/organization';
import { CINEMATIC_EASE } from '../../lib/motion';
import { AmbientBackground } from '../effects/AmbientBackground';
import { WordReveal } from '../effects/WordReveal';
import { Button } from '../common/Button';
import { Container } from '../common/Container';
import { DiscordCta } from './DiscordCta';

const HERO = HOME_COPY.hero;

/**
 * Official ROR logo in a non-destructive frame: the image itself is never
 * filtered, stretched, or recolored. CSS masks feather only the outer edge of
 * the asset so its dark backdrop blends into the page atmosphere.
 */
const LOGO_EDGE_MASK =
  'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 88%, transparent 100%)';

function HeroLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={ORGANIZATION.logoPath}
        alt={`${ORGANIZATION.fullName} official logo`}
        className="block h-auto w-full object-contain select-none"
        draggable={false}
        style={{
          maskImage: LOGO_EDGE_MASK,
          WebkitMaskImage: LOGO_EDGE_MASK,
          maskComposite: 'intersect',
          WebkitMaskComposite: 'source-in',
        }}
      />
    </div>
  );
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-linked parallax + exit fade for hero layers
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const logoY = useTransform(scrollYProgress, [0, 1], ['0%', '42%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Mouse-responsive ambient light (mouse pointers only)
  const glowX = useMotionValue(64);
  const glowY = useMotionValue(40);
  const springConfig = { stiffness: 55, damping: 18, mass: 0.7 };
  const smoothX = useSpring(glowX, springConfig);
  const smoothY = useSpring(glowY, springConfig);
  const glowBackground = useMotionTemplate`radial-gradient(680px circle at ${smoothX}% ${smoothY}%, rgba(255, 42, 69, 0.18) 0%, rgba(215, 25, 54, 0.14) 36%, rgba(8, 6, 9, 0) 70%)`;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    glowX.set(((event.clientX - rect.left) / rect.width) * 100);
    glowY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  const fadeUp = (delay: number) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: CINEMATIC_EASE },
  });

  return (
    <>
      <section
        ref={ref}
        onPointerMove={handlePointerMove}
        className="relative isolate flex min-h-[100svh] overflow-hidden bg-[#080609]"
      >
        {/* Layer 1 — matte black vignette; the ambient light stays the only texture */}
        <div aria-hidden="true" className="absolute inset-0 -z-20">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 85% 75% at 60% 42%, rgba(8,6,9,0) 0%, rgba(8,6,9,0.55) 62%, #080609 100%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080609] to-transparent" />
        </div>

        {/* Layer 2 — ambient rim lighting */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.25, ease: CINEMATIC_EASE }}
        >
          <AmbientBackground variant="hero" />
        </motion.div>

        {/* Layer 3 — mouse-driven light */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{ background: glowBackground }}
          />
        )}

        {/* Editorial column rules */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
          <div className="absolute inset-y-0 left-[33.333%] w-px bg-white/[0.045]" />
          <div className="absolute inset-y-0 left-[66.666%] w-px bg-white/[0.045]" />
          <div className="absolute inset-y-0 right-[8%] w-px bg-white/[0.045]" />
        </div>

        <Container size="wide" className="relative z-10 flex min-h-[100svh] flex-col pt-24 sm:pt-28 lg:pt-32">
          <motion.div
            className="flex flex-1 items-center py-8 sm:py-10"
            style={prefersReducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
          >
            <div className="relative grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
              {/* Logo focal point — desktop */}
              <div className="pointer-events-none absolute right-[-6%] top-1/2 hidden w-[58vw] max-w-[960px] -translate-y-1/2 lg:block">
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: logoY }}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.1, delay: 0.35, ease: CINEMATIC_EASE }}
                  className="relative"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-[8%] rounded-full blur-3xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,42,69,0.26) 0%, rgba(215,25,54,0.18) 48%, transparent 70%)',
                    }}
                  />
                  <HeroLogo className="relative w-full" />
                </motion.div>
              </div>

              {/* Typographic block */}
              <div className="relative z-10 flex flex-col lg:col-span-8 xl:col-span-7">
                <motion.div {...fadeUp(0.45)} className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#D71936]" aria-hidden="true" />
                  <span className="font-display text-[11px] font-medium uppercase tracking-[0.3em] text-[#D9D9E0]/85 sm:text-eyebrow">
                    {HERO.eyebrow}
                  </span>
                </motion.div>

                {/* Logo focal point — mobile & tablet */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 0.25, ease: CINEMATIC_EASE }}
                  className="relative mt-8 w-full max-w-[520px] lg:hidden"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-[10%] rounded-full blur-2xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,42,69,0.22) 0%, rgba(215,25,54,0.16) 50%, transparent 70%)',
                    }}
                  />
                  <HeroLogo className="relative w-full" />
                </motion.div>

                <h1 className="mt-5 flex flex-col font-display-tight font-bold uppercase lg:mt-8">
                  <span className="sr-only">{ORGANIZATION.fullName}</span>
                  <span
                    aria-hidden="true"
                    className="block text-[clamp(3.5rem,15.5vw,8rem)] leading-[0.86] lg:text-[clamp(5.25rem,10.2vw,10rem)]"
                  >
                    <WordReveal text={HERO.titleLines[0]} wordClassName="text-chrome" delay={0.5} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1 block pl-[0.06em] text-[clamp(2.25rem,9.8vw,5rem)] leading-[0.9] lg:pl-[1.5em] lg:text-[clamp(3.4rem,6.6vw,6.6rem)]"
                  >
                    <WordReveal text="OF" wordClassName="text-outline-strong" delay={0.62} />
                    <span className="inline-block w-[0.3em]" />
                    <WordReveal text="REAPERS" wordClassName="text-chrome" delay={0.7} />
                  </span>
                </h1>

                <motion.div {...fadeUp(0.9)} className="mt-7 flex max-w-xl flex-col gap-3 sm:mt-8">
                  <p className="font-display text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[#A5A0AB] sm:text-xs sm:tracking-[0.28em]">
                    {HERO.statement}
                  </p>
                  <p className="font-display text-xl font-semibold uppercase tracking-[0.08em] sm:text-2xl">
                    <span className="text-gradient-red">{HERO.tagline}</span>
                  </p>
                </motion.div>

                <motion.div
                  {...fadeUp(1.05)}
                  className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4 lg:mt-10"
                >
                  <Button
                    to={HERO.primaryCta.to}
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    {HERO.primaryCta.label}
                  </Button>
                  <DiscordCta label={HERO.secondaryCta.label} size="lg" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Bottom bar — scroll cue + chapter index */}
          <motion.div
            {...fadeUp(1.2)}
            className="flex items-end justify-between gap-6 pb-7 sm:pb-9"
          >
            <a
              href="#identity"
              className="group inline-flex items-center gap-3 text-[#A5A0AB] transition-colors duration-300 hover:text-[#F2F0F5]"
            >
              <span className="relative flex h-9 w-5 items-start justify-center overflow-hidden" aria-hidden="true">
                <motion.span
                  className="block h-3.5 w-px bg-gradient-to-b from-[#D71936] to-[#FF2A45]"
                  animate={prefersReducedMotion ? undefined : { y: [-16, 38] }}
                  transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                />
              </span>
              <span className="font-display text-[10px] font-medium uppercase tracking-[0.3em]">
                {HERO.scrollCue}
              </span>
            </a>

            <div className="flex items-center gap-3 font-display text-[10px] uppercase tracking-[0.3em] text-[#6F6A77]">
              <span className="text-[#D9D9E0]">{HERO.index}</span>
              <span className="h-px w-8 bg-white/15" aria-hidden="true" />
              <span>{HERO.totalIndex}</span>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Transition band into the identity chapter */}
      <div
        aria-hidden="true"
        className="relative flex select-none overflow-hidden border-y border-white/[0.07] bg-[#080609] py-4"
      >
        <div className="flex w-max animate-marquee items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {HERO.marquee.map((word, index) => (
                <span key={`${copy}-${index}`} className="flex shrink-0 items-center">
                  <span
                    className={`whitespace-nowrap px-6 font-display text-lg font-semibold uppercase tracking-[0.18em] sm:text-2xl ${
                      index % 2 === 0 ? 'text-outline' : 'text-[#D9D9E0]/80'
                    }`}
                  >
                    {word}
                  </span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#D71936]" />
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#080609] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#080609] to-transparent" />
      </div>
    </>
  );
}
