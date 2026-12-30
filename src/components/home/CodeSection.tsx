import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import {
  HOME_COPY,
  type HomeAccent,
  type HomeCodeCard,
  type HomeCodeTreatment,
} from '../../data/home';
import { Container } from '../common/Container';
import { Eyebrow } from '../common/Eyebrow';
import { WordReveal } from '../effects/WordReveal';

const CODE = HOME_COPY.code;

const TREATMENT_CLASS: Record<HomeCodeTreatment, string> = {
  chrome: 'text-chrome',
  outline: 'text-outline-strong',
  gradient: 'text-gradient-red',
};

const ACCENT: Record<HomeAccent, { text: string; bar: string; glow: string }> = {
  red: {
    text: 'text-[#D71936]',
    bar: 'bg-[#D71936]',
    glow: 'radial-gradient(circle, rgba(215,25,54,0.36) 0%, transparent 70%)',
  },
  silver: {
    text: 'text-[#D9D9E0]',
    bar: 'bg-[#D9D9E0]',
    glow: 'radial-gradient(circle, rgba(217,217,224,0.22) 0%, transparent 70%)',
  },
  neon: {
    text: 'text-[#FF2A45]',
    bar: 'bg-[#FF2A45]',
    glow: 'radial-gradient(circle, rgba(255,42,69,0.34) 0%, transparent 70%)',
  },
};

function CodeCard({ card, className = '' }: { card: HomeCodeCard; className?: string }) {
  const accent = ACCENT[card.accent];

  return (
    <article
      className={`group relative flex shrink-0 flex-col overflow-hidden border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-6 transition-colors duration-500 ease-cinematic hover:border-white/25 sm:p-8 ${className}`}
    >
      {/* Accent top rule that draws on hover */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 h-[2px] w-0 transition-[width] duration-700 ease-cinematic group-hover:w-full ${accent.bar}`}
      />

      {/* Ghost index */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[8.5rem] font-bold leading-none text-outline opacity-40 transition-all duration-700 ease-cinematic group-hover:-translate-y-1 group-hover:opacity-80"
      >
        {card.index}
      </span>

      {/* Corner glow on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full opacity-0 blur-[100px] transition-opacity duration-700 group-hover:opacity-100"
        style={{ background: accent.glow }}
      />

      <div className="relative flex items-center gap-3">
        <span className={`font-display text-xs font-semibold uppercase tracking-[0.28em] ${accent.text}`}>
          {card.index}
        </span>
        <span className={`h-1.5 w-1.5 rotate-45 ${accent.bar}`} aria-hidden="true" />
        <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
      </div>

      <div className="relative mt-auto pt-12">
        <h3
          className={`font-display-tight text-[clamp(3rem,5.4vw,5.8rem)] font-bold uppercase leading-[0.88] transition-transform duration-500 ease-cinematic group-hover:translate-x-2 ${
            TREATMENT_CLASS[card.treatment]
          }`}
        >
          {card.title}
        </h3>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A5A0AB] sm:text-base">{card.line}</p>
        <span
          aria-hidden="true"
          className={`mt-6 block h-[3px] w-10 transition-all duration-500 ease-cinematic group-hover:w-24 ${accent.bar}`}
        />
      </div>
    </article>
  );
}

function CodeHeader({ progress, hint }: { progress?: MotionValue<number>; hint: string }) {
  const first = CODE.cards[0].index;
  const last = CODE.cards[CODE.cards.length - 1].index;

  return (
    <Container size="wide" className="flex items-end justify-between gap-8">
      <div>
        <Eyebrow label={CODE.eyebrow} accent="red" />
        <h2 className="mt-4 font-display-tight text-[clamp(2.2rem,4.6vw,4.6rem)] font-bold uppercase leading-[0.9]">
          <WordReveal text={CODE.titleLines[0]} wordClassName="text-chrome" />
        </h2>
      </div>

      <div className="hidden shrink-0 flex-col items-end gap-3 pb-1.5 sm:flex">
        <span className="font-display text-[10px] font-medium uppercase tracking-[0.28em] text-[#6F6A77]">
          {hint}
        </span>
        <span className="relative block h-px w-36 overflow-hidden bg-white/15 lg:w-48">
          {progress ? (
            <motion.span
              className="absolute inset-0 origin-left bg-gradient-to-r from-[#D71936] via-[#D9D9E0] to-[#FF2A45]"
              style={{ scaleX: progress }}
            />
          ) : (
            <span className="absolute inset-0 bg-gradient-to-r from-[#D71936] via-[#D9D9E0] to-[#FF2A45]" />
          )}
        </span>
        <span className="font-display text-[10px] uppercase tracking-[0.3em] text-[#D9D9E0]/70">
          {first} — {last}
        </span>
      </div>
    </Container>
  );
}

/** Desktop: the section pins and scroll progress moves the card track sideways. */
function PinnedCode() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <section id="code" ref={sectionRef} className="relative bg-[#080609]">
      <div className="relative h-[320vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          {/* Ambient washes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[12%] top-[18%] h-[520px] w-[520px] rounded-full blur-[150px]"
            style={{ background: 'radial-gradient(circle, rgba(255,42,69,0.16) 0%, transparent 70%)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[10%] bottom-[6%] h-[520px] w-[520px] rounded-full blur-[150px]"
            style={{ background: 'radial-gradient(circle, rgba(215,25,54,0.18) 0%, transparent 70%)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />

          <div className="relative z-10 pt-20 lg:pt-24">
            <CodeHeader progress={progress} hint={CODE.hint} />
          </div>

          <div className="relative z-10 mt-8 flex flex-1 items-center overflow-hidden lg:mt-10">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex w-max items-stretch gap-[2.5vw] pl-[6vw] pr-[8vw] will-change-transform"
            >
              {CODE.cards.map((card) => (
                <CodeCard
                  key={card.index}
                  card={card}
                  className="h-[clamp(340px,54vh,580px)] w-[44vw] max-w-[660px]"
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Mobile and reduced motion: a native, snappy horizontal swipe rail. */
function SwipeCode() {
  return (
    <section id="code" className="relative scroll-mt-20 overflow-hidden bg-[#080609] py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[12%] top-[18%] h-[420px] w-[420px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(255,42,69,0.16) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="relative z-10">
        <CodeHeader hint={CODE.swipeHint} />
      </div>

      <div
        className="no-scrollbar relative z-10 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8"
        role="region"
        aria-label={CODE.titleLines[0]}
        tabIndex={0}
      >
        {CODE.cards.map((card) => (
          <CodeCard
            key={card.index}
            card={card}
            className="h-[clamp(340px,56vh,460px)] w-[78vw] max-w-[400px] snap-center"
          />
        ))}
      </div>

      <Container size="wide" className="relative z-10 mt-3">
        <p className="flex items-center gap-3 font-display text-[10px] uppercase tracking-[0.28em] text-[#6F6A77]">
          <span className="h-px w-6 bg-[#D71936]" aria-hidden="true" />
          {CODE.swipeHint}
        </p>
      </Container>
    </section>
  );
}

/**
 * Chapter 07 — The ROR Code. A horizontal-scroll sequence of five code cards.
 * Desktop pins the track and converts vertical scroll into sideways motion;
 * smaller screens and reduced motion use a native horizontal swipe rail.
 */
export function CodeSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [canPin, setCanPin] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setCanPin(query.matches && !prefersReducedMotion);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [prefersReducedMotion]);

  return canPin ? <PinnedCode /> : <SwipeCode />;
}
