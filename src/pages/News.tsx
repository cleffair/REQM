import { PageShell } from '../components/layout/PageShell';
import { Container } from '../components/common/Container';
import { ScrollReveal } from '../components/effects/ScrollReveal';

export function News() {
  return (
    <PageShell
      eyebrow="Media & Dispatches"
      title="News"
      description="Official announcements, competitive updates, creator spotlights, and media releases from Requiem of Reapers."
      accent="silver"
    >
      <section className="py-section-sm">
        <Container>
          <ScrollReveal>
            <div className="border-t border-white/10 pt-8 text-sm text-[#A5A0AB] max-w-2xl leading-relaxed">
              Editorial feed shell initialized. The <code className="text-[#D9D9E0]">NewsArticle</code> TypeScript schema is defined in <code className="text-[#D9D9E0]">src/types/organization.ts</code>. No fabricated announcements are displayed.
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </PageShell>
  );
}

