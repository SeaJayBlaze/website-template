import { Container } from "@/components/layout/container";

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <h2 className="text-3xl font-bold tracking-tight text-foreground text-center">
          What Our Clients Say
        </h2>
        <p className="mt-4 text-lg text-muted-foreground text-center max-w-2xl mx-auto">
          Client testimonials go here.
        </p>
      </Container>
    </section>
  );
}
