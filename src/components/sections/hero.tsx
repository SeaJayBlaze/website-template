import { Container } from "@/components/layout/container";

export function Hero() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Hero Headline
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
            Hero subtext goes here.
          </p>
        </div>
      </Container>
    </section>
  );
}
