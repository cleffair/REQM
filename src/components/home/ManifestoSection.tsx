import { HOME_COPY, type HomeAccent, type HomePillar } from '../../data/home';
import { ScrollReveal, StaggerGroup, StaggerItem } from '../effects/ScrollReveal';
import { WordReveal } from '../effects/WordReveal';
import { Annotation, PopLine } from '../effects/PopIn';
import { Eyebrow } from '../common/Eyebrow';
import { Container } from '../common/Container';

const MANIFESTO = HOME_COPY.manifesto;

const PILLAR_ACCENT: Record<HomeAccent, { text: string; line: string }> = {
  red: { text: 'text-[#D71936]', line: 'from-[#D71936] to-[#D71936]/0' },
  silver: { text: 'text-[#D9D9E0]', line: 'from-[#D9D9E0] to-[#D9D9E0]/0' },
  neon: { text: 'text-[#FF2A45]', line: 'from-[#FF2A45] to-[#FF2A45]/0' },
};

// Asymmetric editorial layout: different spans and vertical offsets per pillar.
const PILLAR_LAYOUT = ['lg:col-span-5 lg:mt-0', 'lg:col-span-4 lg:col-start-7 lg:mt-16', 'lg:col-span-3 lg:col-start-10 lg:mt-32'];

function Pillar({ pillar, layout }: { pillar: HomePillar; layout: string }) {
  const accent = PILLAR_ACCENT[pillar.accent];

  return (
    <StaggerItem className={layout}>
      <article className="group relative flex h-full flex-col border-t border-white/10 pt-6">
        <span
          aria-hidden="true"
          className={`absolute left-0 top-[-1px] h-px w-0 bg-gradient-to-r ${accent.line} transition-[width] duration-700 ease-cinematic group-hover:w-full`}
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 right-0 select-none font-display text-[5.5rem] font-bold leading-none text-outline opacity-60 transition-opacity duration-700 group-hover:opacity-100"
        >
          {pillar.index}
        </span>

        <div className="flex items-center gap-3">
          <span className={`font-display text-xs font-semibold uppercase tracking-[0.28em] ${accent.text}`}>
            {pillar.index}
          </span>
          <span className={`h-1.5 w-1.5 rotate-45 bg-current ${accent.text}`} aria-hidden="true" />
        </div>

        <h3 className="mt-8 font-display text-display-md font-bold uppercase text-[#F2F0F5]">
          {pillar.title}
        </h3>

        <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A5A0AB] sm:text-base">
          {pillar.description}
        </p>

        <ul className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
          {pillar.tags.map((tag, index) => (
            <li key={tag} className="flex items-center gap-3">
              <span className="font-display text-[10px] font-medium uppercase tracking-[0.22em] text-[#6F6A77]">
                {tag}
              </span>
              {index < pillar.tags.length - 1 && (
                <span className="h-1 w-1 rotate-45 bg-white/20" aria-hidden="true" />
              )}
            </li>
          ))}
        </ul>
      </article>
    </StaggerItem>
  );
}

export function ManifestoSection() {
  return (
    <section id="identity" className="relative scroll-mt-20 overflow-hidden bg-[#080609] py-section">
      {/* Atmospheric washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[14%] top-[6%] h-[560px] w-[560px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(255,42,69,0.16) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10%] bottom-[4%] h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(215,25,54,0.16) 0%, transparent 70%)' }}
      />
      {/* Oversized ghost word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[1%] top-10 hidden select-none opacity-25 lg:block"
      >
        <span className="block font-display text-[24vw] font-bold leading-none text-outline">ROR</span>
      </div>

      <Container size="wide" className="relative z-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <Eyebrow label={MANIFESTO.eyebrow} accent="red" />
            <h2 className="mt-6 flex flex-col font-display-tight font-bold uppercase text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.92]">
              <span className="block">
                <WordReveal text={MANIFESTO.titleLines[0]} wordClassName="text-chrome" />
              </span>
              <span className="mt-1 block">
                <PopLine
                  text={MANIFESTO.titleLines[1]}
                  wordClassName="text-outline-strong"
                  popClassName="text-gradient-red"
                  delay={0.2}
                />
              </span>
            </h2>
          </div>

          <ScrollReveal className="lg:col-span-4 lg:pb-2" delay={0.15}>
            <div className="border-l border-white/10 pl-5 sm:pl-6">
              <Annotation accent="red">{MANIFESTO.marker}</Annotation>
              <p className="mt-4 text-base leading-relaxed text-[#A5A0AB] sm:text-lg">
                {MANIFESTO.body}
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Three organizational pillars */}
        <StaggerGroup
          className="mt-20 grid grid-cols-1 gap-y-16 sm:grid-cols-2 sm:gap-x-8 lg:mt-28 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0"
          staggerDelay={0.12}
        >
          {MANIFESTO.pillars.map((pillar, index) => (
            <Pillar
              key={pillar.title}
              pillar={pillar}
              layout={`${PILLAR_LAYOUT[index]} ${index === 2 ? 'sm:col-span-2 sm:max-w-md lg:col-span-3 lg:max-w-none' : ''}`}
            />
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
