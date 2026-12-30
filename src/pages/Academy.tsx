import { PageShell } from '../components/layout/PageShell';
import { Container } from '../components/common/Container';
import { ScrollReveal } from '../components/effects/ScrollReveal';

export function Academy() {
  return (
    <PageShell
      eyebrow="Talent Development"
      title="ROR Academy"
      description="A long-term initiative focused on structured coaching, competitive discipline, and developing the next generation of esports talent."
      accent="neon"
    >
      <section className="py-section-sm">
        <Container>
          <ScrollReveal>
            <div className="border-t border-white/10 pt-8 text-sm text-[#A5A0AB] max-w-2xl leading-relaxed">
              Academy route shell initialized. Future curriculum highlights, coaching structure, and application workflows will reside here.
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </PageShell>
  );
}

