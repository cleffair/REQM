import { ArrowRight } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { ScrollReveal } from '../components/effects/ScrollReveal';

export function Esports() {
  return (
    <PageShell
      eyebrow="Competitive"
      title="Esports"
      description="Overview of Requiem of Reapers competitive operations — anchored by Valorant and structured to scale into future titles and rosters."
      accent="red"
    >
      <section className="py-section-sm">
        <Container>
          <ScrollReveal>
            <div className="flex flex-col items-start gap-6 border-t border-white/10 pt-8 max-w-2xl">
              <p className="text-sm text-[#A5A0AB] leading-relaxed">
                This route is prepared for division cards, multi-game architecture, and competitive roadmaps. Visit the Valorant division route to verify nested routing.
              </p>
              <Button
                to="/esports/valorant"
                variant="primary"
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Valorant Division
              </Button>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </PageShell>
  );
}

