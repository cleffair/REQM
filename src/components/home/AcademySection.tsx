import { ArrowRight } from 'lucide-react';
import { HOME_ASSETS, HOME_COPY } from '../../data/home';
import { Parallax } from '../effects/Parallax';
import { ScrollReveal } from '../effects/ScrollReveal';
import { WordReveal } from '../effects/WordReveal';
import { Annotation, PopLine } from '../effects/PopIn';
import { Button } from '../common/Button';
import { Container } from '../common/Container';
import { Eyebrow } from '../common/Eyebrow';

const ACADEMY = HOME_COPY.academy;

export function AcademySection() {
  return (
    <section className="relative isolate flex items-center overflow-hidden bg-[#080609] py-24 sm:py-28 lg:min-h-[94svh] lg:py-36">
      {/* Cinematic backdrop */}
      <div className="absolute inset-0 -z-10">
        <Parallax speed={52} className="absolute inset-x-0 -top-[14%] h-[128%]">
          <img
            src={HOME_ASSETS.academyFacility}
            alt={ACADEMY.backdropAlt}
            loading="lazy"
            className="h-full w-full object-cover object-[36%_center] opacity-75"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-[#080609]/70 via-[#080609]/55 to-[#080609]/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080609] via-transparent to-[#080609]/75" />
        <div
          className="absolute -right-[12%] top-[10%] h-[560px] w-[560px] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(255,42,69,0.24) 0%, transparent 70%)' }}
        />
      </div>

      <Container size="wide" className="relative z-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left rail — chapter mark & status */}
          <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:justify-between xl:col-span-5">
            <div className="select-none" aria-hidden="true">
              <span className="block font-display text-[11px] font-medium uppercase tracking-[0.3em] text-[#D9D9E0]/60">
                05 / 07
              </span>
              <span className="mt-2 block font-display-tight text-[clamp(4rem,7vw,7rem)] font-bold uppercase leading-[0.86] text-outline opacity-70">
                NEXT
                <br />
                GEN
              </span>
            </div>
            <Annotation accent="neon">{ACADEMY.status}</Annotation>
          </div>

          {/* Copy block */}
          <div className="lg:col-span-8 xl:col-span-7">
            <ScrollReveal direction="none" distance={0}>
              <Eyebrow label={ACADEMY.eyebrow} accent="neon" />
            </ScrollReveal>

            <h2 className="mt-6 flex flex-col font-display-tight font-bold uppercase text-[clamp(2.5rem,6vw,5.6rem)] leading-[0.9]">
              <span className="block">
                <WordReveal text={ACADEMY.titleLines[0]} wordClassName="text-chrome" />
              </span>
              <span className="mt-1 block">
                <PopLine text={ACADEMY.titleLines[1]} wordClassName="text-gradient-red" delay={0.22} />
              </span>
            </h2>

            <ScrollReveal delay={0.16} className="mt-7">
              <p className="max-w-xl font-display text-lg font-medium uppercase tracking-[0.08em] text-[#F2F0F5] sm:text-xl">
                {ACADEMY.body}
              </p>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#A5A0AB] sm:text-base">
                {ACADEMY.description}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.24} className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <Button
                to={ACADEMY.cta.to}
                variant="neon"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                {ACADEMY.cta.label}
              </Button>
              <span className="lg:hidden">
                <Annotation accent="neon">{ACADEMY.status}</Annotation>
              </span>
            </ScrollReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
