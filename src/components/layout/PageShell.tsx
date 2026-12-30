import type { ReactNode } from 'react';
import { AmbientBackground } from '../effects/AmbientBackground';
import { Annotation } from '../effects/PopIn';
import { ScrollReveal } from '../effects/ScrollReveal';
import { WordReveal } from '../effects/WordReveal';
import { Container } from '../common/Container';
import { Eyebrow } from '../common/Eyebrow';

interface PageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  accent?: 'red' | 'neon' | 'silver';
  statusLabel?: string;
  children?: ReactNode;
}

/**
 * Reusable editorial hero for secondary routes.
 * Matches the homepage chapter language: oversized chrome type with a gradient
 * last word, an outlined ghost word, ambient lighting, and a popping status chip.
 */
export function PageShell({
  eyebrow,
  title,
  description,
  accent = 'red',
  statusLabel = 'Foundation Shell — Content Module Pending',
  children,
}: PageShellProps) {
  const words = title.trim().split(' ');
  const last = words[words.length - 1];
  const lead = words.slice(0, -1).join(' ');

  return (
    <div className="relative flex flex-col">
      <section className="relative isolate overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40 md:pb-24 md:pt-44">
        <AmbientBackground variant="subtle" />

        {/* Editorial column rules */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className="absolute inset-y-0 left-[33.333%] w-px bg-white/[0.045]" />
          <div className="absolute inset-y-0 left-[66.666%] w-px bg-white/[0.045]" />
        </div>

        {/* Oversized ghost word */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 right-[-2%] select-none opacity-25 lg:opacity-35"
        >
          <span className="block font-display text-[22vw] font-bold uppercase leading-none text-outline">
            {last}
          </span>
        </div>

        <Container className="relative z-10">
          <Eyebrow label={eyebrow.toUpperCase()} accent={accent} />

          <h1 className="mt-6 max-w-5xl font-display-tight text-[clamp(3rem,8.5vw,7.5rem)] font-bold uppercase leading-[0.88]">
            {lead ? (
              <>
                <span className="block">
                  <WordReveal text={lead} wordClassName="text-chrome" />
                </span>
                <span className="mt-1 block">
                  <WordReveal text={last} wordClassName="text-gradient-red" delay={0.1} />
                </span>
              </>
            ) : (
              <span className="block">
                <WordReveal text={last} wordClassName="text-gradient-red" />
              </span>
            )}
          </h1>

          <ScrollReveal delay={0.16} className="mt-7 max-w-2xl">
            <p className="text-base leading-relaxed text-[#A5A0AB] sm:text-lg">{description}</p>
          </ScrollReveal>

          <div className="mt-8">
            <Annotation accent={accent}>{statusLabel}</Annotation>
          </div>
        </Container>
      </section>

      {children && <div className="relative z-10">{children}</div>}
    </div>
  );
}
