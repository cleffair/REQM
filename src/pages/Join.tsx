import { MessageSquare } from 'lucide-react';
import { ORGANIZATION } from '../data/organization';
import { PageShell } from '../components/layout/PageShell';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { ScrollReveal } from '../components/effects/ScrollReveal';

export function Join() {
  const discordUrl = ORGANIZATION.discordInviteUrl;

  return (
    <PageShell
      eyebrow="Community & Recruitment"
      title="Join ROR"
      description="Connect with the Requiem of Reapers community and stay informed about future competitive tryouts, creator applications, and staff roles."
      accent="red"
    >
      <section className="py-section-sm">
        <Container>
          <ScrollReveal>
            <div className="flex flex-col items-start gap-6 border-t border-white/10 pt-8 max-w-2xl">
              <p className="text-sm text-[#A5A0AB] leading-relaxed">
                {discordUrl
                  ? 'Join our official Discord server to connect directly with the organization.'
                  : 'The official Discord invitation URL is not configured yet. Once added to src/data/organization.ts, this action will activate across the entire site.'}
              </p>

              {discordUrl ? (
                <Button
                  href={discordUrl}
                  external
                  variant="neon"
                  size="lg"
                  icon={<MessageSquare className="h-4 w-4" aria-hidden="true" />}
                  iconPosition="left"
                >
                  Join Discord
                </Button>
              ) : (
                <Button
                  variant="neon"
                  size="lg"
                  disabled
                  icon={<MessageSquare className="h-4 w-4" aria-hidden="true" />}
                  iconPosition="left"
                >
                  Discord URL Pending
                </Button>
              )}
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </PageShell>
  );
}

