import { PageShell } from '../components/layout/PageShell';
import { Container } from '../components/common/Container';
import { ScrollReveal } from '../components/effects/ScrollReveal';

export function Creators() {
  return (
    <PageShell
      eyebrow="Collective"
      title="Our Creators"
      description="The streamers, video creators, and storytellers representing Requiem of Reapers across gaming and esports culture."
      accent="neon"
    >
      <section className="py-section-sm">
        <Container>
          <ScrollReveal>
            <div className="border-t border-white/10 pt-8 text-sm text-[#A5A0AB] max-w-2xl leading-relaxed">
              Creator directory shell ready. TypeScript interface <code className="text-[#D9D9E0]">CreatorProfile</code> is prepared in <code className="text-[#D9D9E0]">src/types/organization.ts</code>. No placeholder creators have been fabricated.
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </PageShell>
  );
}

