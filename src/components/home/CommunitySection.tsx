import { ArrowRight } from 'lucide-react';
import { HOME_ASSETS, HOME_COPY, PLACEHOLDER_LABEL } from '../../data/home';
import { ORGANIZATION } from '../../data/organization';
import { ClipReveal } from '../effects/ClipReveal';
import { ScrollReveal } from '../effects/ScrollReveal';
import { WordReveal } from '../effects/WordReveal';
import { Annotation, PopLine } from '../effects/PopIn';
import { Button } from '../common/Button';
import { Container } from '../common/Container';
import { Eyebrow } from '../common/Eyebrow';
import { DiscordCta } from './DiscordCta';

const COMMUNITY = HOME_COPY.community;

export function CommunitySection() {
  const hasDiscord = Boolean(ORGANIZATION.discordInviteUrl);

  return (
    <section className="relative overflow-hidden bg-[#0B0910] py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[14%] bottom-[6%] h-[560px] w-[560px] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(255,42,69,0.16) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <Container size="wide" className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="lg:col-span-6">
            <Eyebrow label={COMMUNITY.eyebrow} accent="neon" />
            <h2 className="mt-6 flex flex-col font-display-tight font-bold uppercase text-[clamp(2.5rem,5.8vw,5.4rem)] leading-[0.92]">
              <span className="block">
                <WordReveal text={COMMUNITY.titleLines[0]} wordClassName="text-chrome" />
              </span>
              <span className="mt-1 block">
                <PopLine
                  text={COMMUNITY.titleLines[1]}
                  wordClassName="text-chrome"
                  popClassName="text-gradient-red"
                  delay={0.2}
                />
              </span>
            </h2>

            <ScrollReveal delay={0.14} className="mt-6">
              <p className="max-w-lg text-base leading-relaxed text-[#A5A0AB] sm:text-lg">
                {COMMUNITY.body}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="mt-7">
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {COMMUNITY.groups.map((group, index) => (
                  <li key={group} className="flex items-center gap-4">
                    <span className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D9D9E0]/85">
                      {group}
                    </span>
                    {index < COMMUNITY.groups.length - 1 && (
                      <span className="h-1 w-1 rotate-45 bg-[#FF2A45]" aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.26} className="mt-9">
              <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
                <DiscordCta label={COMMUNITY.discordLabel} size="lg" />
                <Button
                  to={COMMUNITY.secondaryCta.to}
                  variant="secondary"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  {COMMUNITY.secondaryCta.label}
                </Button>
              </div>
              {!hasDiscord && (
                <p className="mt-5 max-w-md font-display text-[10px] font-medium uppercase leading-relaxed tracking-[0.22em] text-[#6F6A77]">
                  {COMMUNITY.discordPending}
                </p>
              )}
            </ScrollReveal>
          </div>

          {/* Community visual */}
          <div className="group relative lg:col-span-6 lg:-mr-[5vw]">
            <div className="clip-angled relative overflow-hidden bg-[#111014]">
              <ClipReveal className="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-auto lg:h-[600px] xl:h-[660px]">
                <img
                  src={HOME_ASSETS.communityCrowd}
                  alt={COMMUNITY.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-cinematic group-hover:scale-[1.06]"
                />
              </ClipReveal>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080609] via-[#080609]/15 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(ellipse 90% 60% at 50% 100%, rgba(255,42,69,0.28) 0%, transparent 72%)',
                }}
              />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-7">
                <span className="font-display text-[11px] font-semibold uppercase tracking-[0.28em] text-[#FF2A45]">
                  06
                </span>
                <Annotation accent="neon">{PLACEHOLDER_LABEL}</Annotation>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-8">
                <p className="font-display text-xl font-bold uppercase tracking-[0.08em] text-[#F2F0F5] sm:text-3xl">
                  {COMMUNITY.imageLabel}
                </p>
                <span
                  aria-hidden="true"
                  className="hidden h-[3px] w-16 bg-gradient-to-r from-[#D71936] to-[#FF2A45] transition-all duration-500 ease-cinematic group-hover:w-24 sm:block"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
