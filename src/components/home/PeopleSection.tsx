import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HOME_COPY, PLACEHOLDER_LABEL, type HomePeopleGroup } from '../../data/home';
import { ClipReveal } from '../effects/ClipReveal';
import { ScrollReveal } from '../effects/ScrollReveal';
import { WordReveal } from '../effects/WordReveal';
import { Annotation, PopLine } from '../effects/PopIn';
import { Button } from '../common/Button';
import { Container } from '../common/Container';
import { Eyebrow } from '../common/Eyebrow';

const PEOPLE = HOME_COPY.people;

// Asymmetric placement: competitors on the left, creators lower on the right.
const GROUP_LAYOUT = ['lg:col-span-6', 'lg:col-span-5 lg:col-start-8 lg:mt-28'];

function PeoplePanel({ group, className = '' }: { group: HomePeopleGroup; className?: string }) {
  const isNeon = group.accent === 'neon';
  const accentText = isNeon ? 'text-[#FF2A45]' : 'text-[#D71936]';
  const accentBar = isNeon ? 'bg-[#FF2A45]' : 'bg-[#D71936]';
  const accentGlow = isNeon ? 'rgba(255,42,69,0.36)' : 'rgba(215,25,54,0.38)';

  return (
    <ScrollReveal className={className} distance={30}>
      <article className="group relative">
        <Link
          to={group.to}
          data-cursor
          data-cursor-label="VIEW"
          className="relative block overflow-hidden bg-[#111014] focus-visible:outline-none"
          aria-label={`${group.title} \u2014 ${group.cta}`}
        >
          <ClipReveal className="aspect-[4/5] w-full sm:aspect-[3/4]">
            <img
              src={group.image}
              alt={group.imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-cinematic group-hover:scale-[1.07]"
            />
          </ClipReveal>

          {/* Image treatments */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080609] via-[#080609]/30 to-[#080609]/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            style={{
              background: `radial-gradient(ellipse 95% 60% at 50% 100%, ${accentGlow} 0%, transparent 72%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 border border-white/10 transition-colors duration-500 group-hover:border-white/25"
          />

          {/* Overlay labels */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-5 sm:p-6">
            <span className={`font-display text-[11px] font-semibold uppercase tracking-[0.28em] ${accentText}`}>
              {group.index}
            </span>
            <Annotation accent={isNeon ? 'neon' : 'red'}>{PLACEHOLDER_LABEL}</Annotation>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <span
              aria-hidden="true"
              className={`block h-[3px] w-10 ${accentBar} transition-all duration-500 ease-cinematic group-hover:w-20`}
            />
            <h3 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.5rem)] font-bold uppercase leading-none tracking-[0.02em] text-[#F2F0F5]">
              {group.title}
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#C9C5D0]">{group.description}</p>
          </div>
        </Link>

        <div className="mt-5">
          <Button
            to={group.to}
            variant="secondary"
            size="md"
            icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
          >
            {group.cta}
          </Button>
        </div>
      </article>
    </ScrollReveal>
  );
}

export function PeopleSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B0910] py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[12%] top-[18%] h-[560px] w-[560px] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(255,42,69,0.16) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <Container size="wide" className="relative z-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow label={PEOPLE.eyebrow} accent="neon" />
            <h2 className="mt-6 flex flex-col font-display-tight font-bold uppercase text-[clamp(2.5rem,6vw,5.6rem)] leading-[0.92]">
              <span className="block">
                <WordReveal text={PEOPLE.titleLines[0]} wordClassName="text-chrome" />
              </span>
              <span className="mt-1 block">
                <PopLine
                  text={PEOPLE.titleLines[1]}
                  wordClassName="text-outline-strong"
                  popClassName="text-chrome"
                  delay={0.2}
                />
              </span>
            </h2>
          </div>

          <ScrollReveal className="lg:col-span-5 lg:pb-2" delay={0.14}>
            <div className="flex flex-col gap-3 border-l border-white/10 pl-5 sm:pl-6">
              <p className="text-sm leading-relaxed text-[#A5A0AB] sm:text-base">{PEOPLE.lead}</p>
              <p className="font-display text-[10px] font-medium uppercase leading-relaxed tracking-[0.22em] text-[#6F6A77]">
                {PEOPLE.note}
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-14 sm:grid-cols-2 sm:gap-8 lg:mt-20 lg:grid-cols-12 lg:items-start">
          {PEOPLE.groups.map((group, index) => (
            <PeoplePanel key={group.title} group={group} className={GROUP_LAYOUT[index]} />
          ))}
        </div>
      </Container>
    </section>
  );
}
