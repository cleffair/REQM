import { ArrowLeft } from 'lucide-react';
import { AmbientBackground } from '../components/effects/AmbientBackground';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';

export function NotFound() {
  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden pt-28 pb-20">
      <AmbientBackground variant="subtle" />

      <Container className="relative z-10">
        <div className="flex flex-col items-start gap-6 max-w-xl">
          <span className="font-display text-eyebrow uppercase text-[#D71936]">
            Signal Lost &middot; 404
          </span>
          <h1 className="font-display-tight text-hero font-bold uppercase text-chrome">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#A5A0AB] leading-relaxed">
            The route you requested does not exist within Requiem of Reapers. Return to the main hub to continue exploring.
          </p>
          <Button
            to="/"
            variant="primary"
            icon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
            iconPosition="left"
          >
            Return Home
          </Button>
        </div>
      </Container>
    </section>
  );
}

