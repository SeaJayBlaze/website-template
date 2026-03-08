import { Container } from "@/components/layout/container";

export function Features() {
  return (
    <section className="py-24 sm:py-32 bg-secondary">
      <Container>
        <h2 className="text-3xl font-bold tracking-tight text-foreground text-center">
          Features
        </h2>
        <p className="mt-4 text-lg text-muted-foreground text-center max-w-2xl mx-auto">
          Highlight your key features or benefits here.
        </p>
      </Container>
    </section>
  );
}
