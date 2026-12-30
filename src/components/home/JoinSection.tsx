import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HOME_COPY } from '../../data/home';
import { ScrollReveal } from '../effects/ScrollReveal';
import { WordReveal } from '../effects/WordReveal';
import { PopLine } from '../effects/PopIn';
import { Button } from '../common/Button';
import { Container } from '../common/Container';
import { Eyebrow } from '../common/Eyebrow';

const JOIN = HOME_COPY.join;

export function JoinSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#080609] py-section">
      {/* Closing atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(215,25,54,0.22) 0%, transparent 68%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] bottom-[-10%] h-[480px] w-[480px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(255,42,69,0.16) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10%] top-[-8%] h-[460px] w-[460px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(215,25,54,0.18) 0%, transparent 70%)' }}
      />

      {/* Ghost word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none opacity-20 sm:opacity-40"
      >
        <span className="block whitespace-nowrap font-display text-[42vw] font-bold leading-none text-outline sm:text-[34vw]">
          ROR
        </span>
      </div>

      {/* Metallic top rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9D9E0]/30 to-transparent"
      />

      <Container className="relative z-10 flex flex-col items-center text-center">
        <Eyebrow label={JOIN.eyebrow} accent="silver" />

        <h2 className="mt-7 flex flex-col items-center font-display-tight font-bold uppercase text-[clamp(2.6rem,7.6vw,7.4rem)] leading-[0.9]">
          <span className="block">
            <WordReveal text={JOIN.titleLines[0]} wordClassName="text-chrome" />
          </span>
          <span className="mt-1 flex flex-wrap items-baseline justify-center">
            <PopLine
              text={JOIN.titleLines[1]}
              wordClassName="text-chrome"
              popClassName="text-gradient-red"
              delay={0.24}
            />
          </span>
        </h2>

        <ScrollReveal delay={0.18} className="mt-7">
          <p className="mx-auto max-w-xl text-base leading-relaxed text-[#A5A0AB] sm:text-lg">
            {JOIN.body}
          </p>
        </ScrollReveal>

        <ScrollReveal
          delay={0.26}
          className="mt-10 flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center"
        >
          <Button
            to={JOIN.primaryCta.to}
            variant="primary"
            size="lg"
            icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
          >
            {JOIN.primaryCta.label}
          </Button>
          <Button
            to={JOIN.secondaryCta.to}
            variant="secondary"
            size="lg"
            icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
          >
            {JOIN.secondaryCta.label}
          </Button>
        </ScrollReveal>

        <ScrollReveal delay={0.34} className="mt-14">
          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#D71936]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#D9D9E0]" />
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#FF2A45]" />
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
