import { PageShell } from '../components/layout/PageShell';
import { Container } from '../components/common/Container';
import { ScrollReveal } from '../components/effects/ScrollReveal';

export function About() {
  return (
    <PageShell
      eyebrow="Organization"
      title="About ROR"
      description="The vision, ethos, and long-term mission behind Requiem of Reapers — built as a competitive esports brand, gaming community, and creator collective."
      accent="silver"
    >
      <section className="py-section-sm">
        <Container>
          <ScrollReveal>
            <div className="border-t border-white/10 pt-8 text-sm text-[#A5A0AB] max-w-2xl leading-relaxed">
              This route is initialized and wired into the global layout and transition system. Full brand narrative, leadership philosophy, and visual storytelling sections will be added in a dedicated page build.
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </PageShell>
  );
}

