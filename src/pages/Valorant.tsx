import { ArrowLeft } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { ScrollReveal } from '../components/effects/ScrollReveal';

export function Valorant() {
  return (
    <PageShell
      eyebrow="Esports / Flagship Division"
      title="Valorant"
      description="Home of the primary competitive division for Requiem of Reapers. Roster records, staff profiles, and match schedules will be integrated here once verified."
      accent="red"
    >
      <section className="py-section-sm">
        <Container>
          <ScrollReveal>
            <div className="flex flex-col items-start gap-6 border-t border-white/10 pt-8 max-w-2xl">
              <p className="text-sm text-[#A5A0AB] leading-relaxed">
                No roster data has been fabricated. TypeScript interfaces (`PlayerProfile`, `TeamRoster`) are ready in <code className="text-[#D9D9E0]">src/types/organization.ts</code> for verified data integration.
              </p>
              <Button
                to="/esports"
                variant="secondary"
                icon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                iconPosition="left"
              >
                Back to Esports
              </Button>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </PageShell>
  );
}

