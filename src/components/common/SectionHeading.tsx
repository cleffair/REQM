import { ScrollReveal, TextEntrance } from '../effects/ScrollReveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  accent?: 'red' | 'neon' | 'silver';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

const ACCENT_BAR: Record<'red' | 'neon' | 'silver', string> = {
  red: 'bg-[#D71936]',
  neon: 'bg-[#FF2A45]',
  silver: 'bg-[#D9D9E0]',
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  accent = 'red',
  as: Tag = 'h2',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const titleClass =
    Tag === 'h1'
      ? 'text-display-xl md:text-hero'
      : Tag === 'h3'
        ? 'text-display-md'
        : 'text-display-lg';

  return (
    <div
      className={`${isCenter ? 'mx-auto text-center items-center' : 'text-left items-start'} flex flex-col gap-4 ${className}`}
    >
      {eyebrow && (
        <ScrollReveal direction="none" distance={0}>
          <div className={`inline-flex items-center gap-3 ${isCenter ? 'justify-center' : ''}`}>
            <span className={`h-[2px] w-7 ${ACCENT_BAR[accent]}`} aria-hidden="true" />
            <span className="font-display text-eyebrow font-medium uppercase text-[#D9D9E0]/85">
              {eyebrow}
            </span>
          </div>
        </ScrollReveal>
      )}

      <TextEntrance delay={0.05}>
        <Tag className={`font-display font-bold uppercase text-[#F2F0F5] ${titleClass}`}>
          {title}
        </Tag>
      </TextEntrance>

      {description && (
        <ScrollReveal delay={0.12} distance={14}>
          <p
            className={`text-sm sm:text-base leading-relaxed text-[#A5A0AB] ${
              isCenter ? 'mx-auto max-w-2xl' : 'max-w-2xl'
            }`}
          >
            {description}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}

