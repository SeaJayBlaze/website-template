import { Container } from "@/components/layout/container";

export function CTA() {
  return (
    <section className="py-24 sm:py-32 bg-primary text-primary-foreground">
      <Container>
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to Get Started?
          </h2>
          <p className="mt-4 text-lg opacity-90 max-w-2xl mx-auto">
            Call to action description goes here.
          </p>
        </div>
      </Container>
    </section>
  );
}
