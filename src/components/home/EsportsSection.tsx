import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HOME_ASSETS, HOME_COPY } from '../../data/home';
import { Parallax } from '../effects/Parallax';
import { ScrollReveal } from '../effects/ScrollReveal';
import { WordReveal } from '../effects/WordReveal';
import { Annotation, PopLine } from '../effects/PopIn';
import { Button } from '../common/Button';
import { Container } from '../common/Container';
import { Eyebrow } from '../common/Eyebrow';

const ESPORTS = HOME_COPY.esports;

export function EsportsSection() {
  return (
    <section className="relative isolate flex items-center overflow-hidden bg-[#080609] py-24 sm:py-28 lg:min-h-[94svh] lg:py-32">
      {/* Cinematic backdrop */}
      <div className="absolute inset-0 -z-10">
        <Parallax speed={56} className="absolute inset-x-0 -top-[14%] h-[128%]">
          <img
            src={HOME_ASSETS.valorantArena}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-full w-full object-cover object-[72%_center] opacity-80"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-[#080609] via-[#080609]/80 to-[#080609]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080609] via-transparent to-[#080609]/70" />
        <div
          className="absolute -bottom-[20%] -left-[10%] h-[520px] w-[520px] rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgba(215,25,54,0.28) 0%, transparent 70%)' }}
        />
      </div>

      <Container size="wide" className="relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Editorial copy */}
          <div className="lg:col-span-7 xl:col-span-6">
            <ScrollReveal direction="none" distance={0}>
              <Eyebrow label={ESPORTS.eyebrow} accent="red" />
            </ScrollReveal>

            <h2 className="mt-6 flex flex-col font-display-tight font-bold uppercase text-[clamp(2.7rem,6.4vw,6rem)] leading-[0.9]">
              <span className="block">
                <WordReveal text={ESPORTS.titleLines[0]} wordClassName="text-chrome" />
              </span>
              <span className="mt-1 block">
                <PopLine text={ESPORTS.titleLines[1]} wordClassName="text-chrome" delay={0.2} />
              </span>
            </h2>

            <ScrollReveal delay={0.15} className="mt-8">
              <div className="flex items-center gap-3">
                <span className="h-[3px] w-9 bg-[#D71936]" aria-hidden="true" />
                <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-[#F2F0F5] sm:text-sm">
                  {ESPORTS.kicker}
                </p>
              </div>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#C9C5D0] sm:text-lg">
                {ESPORTS.description}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.22} className="mt-8">
              <dl className="grid max-w-lg grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
                {ESPORTS.meta.map((item) => (
                  <div key={item.label} className="bg-[#080609]/80 px-4 py-4 backdrop-blur-sm">
                    <dt className="font-display text-[10px] font-medium uppercase tracking-[0.24em] text-[#6F6A77]">
                      {item.label}
                    </dt>
                    <dd className="mt-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#F2F0F5]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </ScrollReveal>

            <ScrollReveal delay={0.28} className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <Button
                to={ESPORTS.primaryCta.to}
                variant="primary"
                size="lg"
                icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              >
                {ESPORTS.primaryCta.label}
              </Button>
              <Button
                to={ESPORTS.secondaryCta.to}
                variant="secondary"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                {ESPORTS.secondaryCta.label}
              </Button>
            </ScrollReveal>
          </div>

          {/* Game title lockup */}
          <div className="relative lg:col-span-5 lg:self-end xl:col-span-6">
            <ScrollReveal delay={0.2} direction="up" distance={28} className="lg:text-right">
              <Annotation accent="red">{ESPORTS.gameLabel}</Annotation>
              <p
                aria-hidden="true"
                className="mt-1 select-none font-display-tight text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-none text-outline-strong"
              >
                {ESPORTS.game}
              </p>
              <span className="sr-only">{ESPORTS.game}</span>
            </ScrollReveal>
          </div>
        </div>

        {/* Future division slots — designed to grow */}
        <ScrollReveal delay={0.1} className="mt-16 lg:mt-20">
          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-[11px] font-medium uppercase tracking-[0.26em] text-[#6F6A77]">
              {ESPORTS.futureLabel}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {ESPORTS.futureSlots.map((slot) => (
                <span
                  key={slot}
                  className="border border-dashed border-white/15 px-4 py-2 font-display text-[11px] font-medium uppercase tracking-[0.22em] text-[#6F6A77]"
                >
                  {slot}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
